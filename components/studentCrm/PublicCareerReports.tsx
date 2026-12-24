import React, { useEffect, useState } from 'react';
import { ArrowLeft, ClipboardList, Mail, Printer } from 'lucide-react';
import CareerOrientationTestSection, { CareerOrientationReport } from '../CareerOrientationTestSection';
import { studentCrmClient as db } from '../../services/studentCrmClient';
import { PublicCareerTest } from '../../types/studentCrm';

export default function PublicCareerReports() {
  const [tests, setTests] = useState<PublicCareerTest[]>([]);
  const [selected, setSelected] = useState<PublicCareerTest | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadTests = async () => {
    if (!db) return;
    setLoading(true);
    const { data, error: loadError } = await db.from('crm_public_career_tests')
      .select('*').order('created_at', { ascending: false });
    setLoading(false);
    if (loadError) {
      setError(loadError.code === 'PGRST205' || loadError.message.includes('crm_public_career_tests')
        ? 'Rapor tablosu henüz kurulmamış. Supabase SQL Editor’da supabase/create_crm_public_career_tests.sql dosyasını çalıştırın.'
        : loadError.message);
    } else {
      setError('');
      setTests(data as PublicCareerTest[]);
    }
  };

  useEffect(() => { void loadTests(); }, []);

  return (
    <section className="space-y-5">
      <header className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <span className="text-xs font-black uppercase tracking-widest text-brand-purple">BNO</span>
        <h2 className="mt-2 flex items-center gap-2 text-2xl font-bold"><ClipboardList size={23} /> Öğrenci Yönelim Testi Raporları</h2>
        <p className="mt-2 text-sm text-slate-600">BNO sayfasında tamamlanan testleri yalnızca CRM yetkilisi görüntüleyebilir. Raporu açıp yazdırabilir veya e-posta uygulamanızla paylaşabilirsiniz.</p>
        <button type="button" onClick={() => { void loadTests(); }}
          className="mt-4 rounded-xl border border-slate-200 px-4 py-2 text-sm font-bold text-brand-purple hover:bg-purple-50">
          Listeyi Yenile
        </button>
      </header>
      {error && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}
      {selected ? (
        <>
          <button type="button" onClick={() => setSelected(null)}
            className="flex items-center gap-2 text-sm font-bold text-brand-purple">
            <ArrowLeft size={17} /> Rapor Listesine Dön
          </button>
          <div className="rounded-xl bg-white p-4 text-sm text-slate-700">
            <strong>{selected.student_name}</strong>
            <span className="ml-3">{selected.parent_phone}</span>
            {selected.student_email && <span className="ml-3">{selected.student_email}</span>}
            <span className="ml-3 text-slate-500">{new Date(selected.created_at).toLocaleString('tr-TR')}</span>
          </div>
          <CareerOrientationTestSection
            initialReport={selected.report as unknown as CareerOrientationReport}
            initialContact={{
              studentName: selected.student_name,
              parentPhone: selected.parent_phone,
              studentEmail: selected.student_email,
              classLevel: selected.class_level,
              schoolName: selected.school_name,
            }}
          />
        </>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h3 className="mb-5 font-bold">Gelen Raporlar ({tests.length})</h3>
          {loading ? <p className="text-sm text-slate-500">Raporlar yükleniyor…</p> : (
            <div className="space-y-3">
              {tests.map(test => (
                <button type="button" key={test.id} onClick={() => setSelected(test)}
                  className="flex w-full flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4 text-left hover:border-brand-purple hover:bg-purple-50">
                  <div>
                    <strong className="block text-sm text-slate-900">{test.student_name} · Tip {test.report.topType}</strong>
                    <span className="text-xs text-slate-500">{test.parent_phone} · {new Date(test.created_at).toLocaleString('tr-TR')}</span>
                  </div>
                  <span className="flex items-center gap-2 text-xs font-bold text-brand-purple"><Printer size={15} /><Mail size={15} /> Raporu Aç</span>
                </button>
              ))}
              {!tests.length && <p className="text-sm text-slate-500">Henüz tamamlanan test yok.</p>}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
