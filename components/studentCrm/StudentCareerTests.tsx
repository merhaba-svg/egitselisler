import React, { useEffect, useState } from 'react';
import { ClipboardList, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import CareerOrientationTestSection, { CareerOrientationReport } from '../CareerOrientationTestSection';
import { studentCrmClient as db } from '../../services/studentCrmClient';
import { BNO_CAREER_SERVICE, StudentCareerTest, StudentRecord } from '../../types/studentCrm';

export default function StudentCareerTests({ student }: { student: StudentRecord }) {
  const [tests, setTests] = useState<StudentCareerTest[]>([]);
  const [selectedReport, setSelectedReport] = useState<StudentCareerTest | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const assigned = student.services?.includes(BNO_CAREER_SERVICE);

  useEffect(() => {
    if (!db || !assigned) return;
    let active = true;
    setTests([]);
    setSelectedReport(null);
    setLoading(true);
    void db.from('crm_career_tests').select('*').eq('student_id', student.id)
      .order('created_at', { ascending: false })
      .then(({ data, error: loadError }) => {
        if (!active) return;
        if (loadError) {
          setError(loadError.code === 'PGRST205' || loadError.message.includes('crm_career_tests')
            ? 'Test kayıt tablosu henüz kurulmamış. Supabase SQL Editor’da supabase/create_crm_career_tests.sql dosyasını çalıştırın.'
            : loadError.message);
        } else {
          setError('');
          setTests(data as StudentCareerTest[]);
        }
        setLoading(false);
      });
    return () => { active = false; };
  }, [student.id, assigned]);

  if (!assigned) return (
    <p className="rounded-2xl border border-amber-200 bg-amber-50 p-6 text-sm text-amber-900">
      Meslek ve Öğrenci Yönelimleri Testi™ yalnızca BNO Kariyer Gelişim Programı seçilmiş öğrencilere açıktır.
    </p>
  );

  return (
    <section className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
          <ClipboardList size={21} /> Meslek ve Öğrenci Yönelimleri Testi™
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          {student.first_name} {student.last_name} için test ayrı bir sayfada açılır. Tamamlanan raporlar bu öğrenci dosyasında saklanır.
        </p>
        {!loading && !error && tests.length > 0 && (
          <p role="status" className="mt-4 rounded-xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">
            Test bitti · Son rapor: Tip {tests[0].report.topType} — {tests[0].report.details.name}
          </p>
        )}
        {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}
        <div className="mt-5 flex flex-wrap gap-3">
          {selectedReport && (
            <button type="button" onClick={() => setSelectedReport(null)}
              className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700">
              Kayıtlara Dön
            </button>
          )}
          {!loading && !error && (
            <Link to={`/crm/ogrenci/${student.id}/yonelim-testi`}
              className="flex items-center gap-2 rounded-xl bg-brand-purple px-5 py-2.5 text-sm font-bold text-white">
              <Plus size={17} /> Testi Başlat
            </Link>
          )}
        </div>
      </div>
      {selectedReport ? (
        <CareerOrientationTestSection
          crmStudent={student}
          initialReport={selectedReport.report as unknown as CareerOrientationReport}
        />
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h3 className="mb-4 font-bold text-slate-900">Öğrencinin Test Kayıtları ({tests.length})</h3>
          {loading ? <p className="text-sm text-slate-500">Kayıtlar yükleniyor…</p> : (
            <div className="space-y-3">
              {tests.map(test => (
                <button type="button" key={test.id} onClick={() => setSelectedReport(test)}
                  className="flex w-full flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4 text-left hover:border-brand-purple hover:bg-purple-50">
                  <span>
                    <strong className="block text-sm text-slate-900">Tip {test.report.topType} · {test.report.details.name}</strong>
                    <span className="text-xs text-slate-500">{new Date(test.created_at).toLocaleString('tr-TR')}</span>
                  </span>
                  <span className="text-sm font-semibold text-brand-purple">Raporu Aç</span>
                </button>
              ))}
              {!tests.length && <p className="text-sm text-slate-500">Bu öğrenci için henüz test sonucu yok.</p>}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
