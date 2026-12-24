import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, ChevronLeft, Target } from 'lucide-react';
import { ROADMAP_DATA } from '../components/bno/PersonalRoadmapSection';
import { studentCrmClient as db } from '../services/studentCrmClient';
import { StudentRecord } from '../types/studentCrm';

const withTimeout = <T,>(request: PromiseLike<T>): Promise<T> => new Promise((resolve, reject) => {
  const timer = window.setTimeout(() => reject(new Error('Bağlantı zaman aşımına uğradı. CRM oturumunuzu ve Supabase bağlantısını kontrol edip sayfayı yenileyin.')), 12000);
  Promise.resolve(request).then(
    value => { window.clearTimeout(timer); resolve(value); },
    error => { window.clearTimeout(timer); reject(error); }
  );
});

const roadmapErrorMessage = (cause: unknown) => {
  const error = cause as { message?: unknown; code?: unknown } | null;
  const message = typeof error?.message === 'string' ? error.message : '';
  const code = typeof error?.code === 'string' ? error.code : '';
  if (message.includes('crm_students.grade') || (message.includes('grade') && message.includes('crm_students'))) {
    return 'Öğrenci sınıfı veritabanında yok. Uygulamanın bağlı olduğu Supabase projesinin SQL Editor’ında supabase/create_crm_student_roadmaps.sql dosyasının içeriğini çalıştırın.';
  }
  if (code === 'PGRST205' || message.includes('crm_student_roadmap_steps')) {
    return 'Takip tablosu bu Supabase projesinde yok. SQL Editor’da supabase/create_crm_student_roadmaps.sql dosyasının tamamını çalıştırın.';
  }
  return message || (code ? `Takip sayfası yüklenemedi (${code}).` : 'Takip sayfası yüklenemedi.');
};

const StudentCareerRoadmap: React.FC = () => {
  const { studentId } = useParams<{ studentId: string }>();
  const [student, setStudent] = useState<StudentRecord | null>(null);
  const [completed, setCompleted] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [savingStep, setSavingStep] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      setLoading(true);
      setStudent(null);
      setCompleted([]);
      setError('');
      if (!db || !studentId) {
        setError('CRM bağlantısı veya öğrenci kimliği bulunamadı.');
        setLoading(false);
        return;
      }
      try {
        const { data: { user }, error: authError } = await withTimeout(db.auth.getUser());
        if (authError || !user) throw new Error('Bu sayfayı görmek için CRM hesabınızla giriş yapın.');
        const { data: owner, error: ownerError } = await withTimeout(db.from('crm_owners')
          .select('user_id').eq('user_id', user.id).maybeSingle());
        if (ownerError || !owner) throw new Error('Bu hesap için CRM erişim yetkisi yok.');
        const { data: record, error: studentError } = await withTimeout(db.from('crm_students')
          .select('*').eq('id', studentId).single());
        if (studentError) throw studentError;
        const { data: steps, error: stepsError } = await withTimeout(db.from('crm_student_roadmap_steps')
          .select('step_id').eq('student_id', studentId));
        if (stepsError) throw stepsError;
        if (active) {
          setStudent(record as StudentRecord);
          setCompleted((steps || []).map(step => step.step_id));
        }
      } catch (cause) {
        if (active) setError(roadmapErrorMessage(cause));
      } finally {
        if (active) setLoading(false);
      }
    };
    void load();
    return () => { active = false; };
  }, [studentId]);

  const toggleStep = async (stepId: string) => {
    if (!db || !studentId || savingStep) return;
    setSavingStep(stepId);
    setError('');
    const isCompleted = completed.includes(stepId);
    try {
      const { error: saveError } = isCompleted
        ? await db.from('crm_student_roadmap_steps').delete()
          .eq('student_id', studentId).eq('step_id', stepId)
        : await db.from('crm_student_roadmap_steps').insert({ student_id: studentId, step_id: stepId });
      if (saveError) throw saveError;
      setCompleted(previous => isCompleted
        ? previous.filter(id => id !== stepId)
        : [...previous, stepId]);
    } catch (cause) {
      setError(roadmapErrorMessage(cause));
    } finally {
      setSavingStep(null);
    }
  };

  const grade = ROADMAP_DATA.find(item => item.gradeKey === student?.grade);
  const completedCount = grade?.items.filter(item => completed.includes(item.id)).length || 0;

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12 sm:px-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <Link to="/crm" className="inline-flex items-center gap-2 text-sm font-bold text-brand-purple hover:underline">
          <ChevronLeft size={17} /> Öğrenci CRM'e Dön
        </Link>
        {loading && <p role="status" className="rounded-2xl bg-white p-8 text-slate-600">Takip sayfası yükleniyor…</p>}
        {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</p>}
        {!loading && student && (
          <>
            <header className="rounded-3xl border border-purple-100 bg-white p-6 shadow-sm sm:p-9">
              <div className="flex items-center gap-2 text-sm font-bold text-brand-purple">
                <Target size={18} /> BNO Kişisel Takip Sayfası
              </div>
              <h1 className="mt-3 text-3xl font-black text-slate-900 sm:text-4xl">
                {student.first_name} {student.last_name} - Kariyer Gelişim Programı
              </h1>
              {grade ? (
                <>
                  <p className="mt-3 text-sm text-slate-600">{grade.badge} · {grade.title} · {grade.subtitle}</p>
                  <div className="mt-6 flex items-center justify-between text-sm font-bold text-slate-700">
                    <span>İlerleme Durumu</span>
                    <span>{completedCount}/{grade.items.length} adım · %{Math.round(completedCount / grade.items.length * 100)}</span>
                  </div>
                  <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-100" role="progressbar"
                    aria-valuenow={completedCount} aria-valuemin={0} aria-valuemax={grade.items.length}
                    aria-label="Tamamlanan kariyer gelişim adımları">
                    <div className="h-full rounded-full bg-brand-purple transition-all"
                      style={{ width: `${completedCount / grade.items.length * 100}%` }} />
                  </div>
                </>
              ) : (
                <p className="mt-4 text-sm text-amber-800">
                  Bu öğrenci için 8–12. sınıf arasından sınıf seçilmemiş. CRM'de öğrenci bilgilerini düzenleyip sınıfını kaydedin.
                </p>
              )}
            </header>
            {grade && (
              <section className="space-y-3" aria-label={`${grade.badge} kariyer gelişim adımları`}>
                {grade.items.map((item, index) => {
                  const checked = completed.includes(item.id);
                  return (
                    <button key={item.id} type="button" disabled={savingStep !== null}
                      onClick={() => { void toggleStep(item.id); }}
                      aria-pressed={checked}
                      className={`flex w-full items-start gap-4 rounded-2xl border p-5 text-left shadow-sm transition disabled:cursor-wait disabled:opacity-70 ${
                        checked ? 'border-purple-200 bg-purple-50' : 'border-slate-200 bg-white hover:border-brand-purple'
                      }`}>
                      <span className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 ${
                        checked ? 'border-brand-purple bg-brand-purple text-white' : 'border-slate-300'
                      }`}>{checked && <Check size={18} />}</span>
                      <span>
                        <span className="block text-xs font-bold text-brand-purple">Adım {index + 1}</span>
                        <strong className="mt-1 block text-base text-slate-900">{item.title}</strong>
                        <span className="mt-1 block text-sm leading-relaxed text-slate-600">{item.desc}</span>
                      </span>
                    </button>
                  );
                })}
              </section>
            )}
          </>
        )}
      </div>
    </main>
  );
};

export default StudentCareerRoadmap;
