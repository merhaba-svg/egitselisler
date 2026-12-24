import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { LogOut, Plus, Save, UserRound, Users, FileText, ArrowLeft, LayoutDashboard, CalendarDays, Banknote, Pencil, Database, ClipboardList, Trash2 } from 'lucide-react';
import { crmConfigured, studentCrmClient as db } from '../services/studentCrmClient';
import { BNO_CAREER_SERVICE, emptyStudentForm, SERVICE_OPTIONS, StudentForm, StudentNote, StudentRecord } from '../types/studentCrm';
import StudentLessons from '../components/studentCrm/StudentLessons';
import StudentFinance from '../components/studentCrm/StudentFinance';
import ServiceCatalog from '../components/studentCrm/ServiceCatalog';
import StudentCareerTests from '../components/studentCrm/StudentCareerTests';
import PublicCareerReports from '../components/studentCrm/PublicCareerReports';
import StudentInitialInterview from '../components/studentCrm/StudentInitialInterview';
import type { InterviewHandle } from '../components/studentCrm/bno-form.js';

const inputClass = 'w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/10';
const buttonClass = 'rounded-xl bg-brand-purple px-5 py-3 text-sm font-bold text-white hover:bg-purple-700 disabled:opacity-50';

const Field = ({ label, value, onChange, type = 'text', required = false }: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
}) => (
  <label className="block text-sm font-semibold text-slate-700">
    {label}
    <input
      className={`${inputClass} mt-2`}
      type={type}
      value={value}
      onChange={event => onChange(event.target.value)}
      required={required}
    />
  </label>
);

const StudentCRM: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editingStudent, setEditingStudent] = useState(false);
  const [view, setView] = useState<'dashboard' | 'student' | 'data' | 'reports'>('dashboard');
  const [studentTab, setStudentTab] = useState<'info' | 'lessons' | 'finance' | 'career' | 'interview'>('info');
  const interviewRef = useRef<InterviewHandle | null>(null);
  const mayLeaveInterview = () => !interviewRef.current?.hasUnsavedChanges()
    || window.confirm('İlk görüşme dosyasında kaydedilmemiş değişiklikler var. Çıkmak istiyor musunuz?');
  const [serviceFilter, setServiceFilter] = useState('');
  const [form, setForm] = useState<StudentForm>(emptyStudentForm);
  const [notes, setNotes] = useState<StudentNote[]>([]);
  const [newNote, setNewNote] = useState('');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [editingNoteText, setEditingNoteText] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const loadStudents = useCallback(async () => {
    if (!db) return;
    const { data, error: loadError } = await db.from('crm_students').select('*').order('created_at', { ascending: false });
    if (loadError) setError(loadError.message);
    else setStudents(data as StudentRecord[]);
  }, []);

  const checkAccess = useCallback(async () => {
    if (!db) {
      setLoading(false);
      return;
    }
    const { data: { user }, error: userError } = await db.auth.getUser();
    if (userError || !user) {
      setAuthorized(false);
      setLoading(false);
      return;
    }
    const { data, error: accessError } = await db.from('crm_owners').select('user_id').eq('user_id', user.id).maybeSingle();
    setAuthorized(Boolean(data) && !accessError);
    setError(accessError?.message || (data ? '' : 'Bu hesap için CRM erişim yetkisi yok.'));
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!db) {
      setLoading(false);
      return;
    }
    void checkAccess();
    const { data: { subscription } } = db.auth.onAuthStateChange(() => { void checkAccess(); });
    return () => subscription.unsubscribe();
  }, [checkAccess]);

  useEffect(() => {
    if (authorized) void loadStudents();
    else {
      setStudents([]);
      setNotes([]);
      setSelectedId(null);
      setView('dashboard');
    }
  }, [authorized, loadStudents]);

  useEffect(() => {
    if (!db || !authorized || !selectedId) {
      setNotes([]);
      return;
    }
    let active = true;
    db.from('crm_student_notes').select('*').eq('student_id', selectedId)
      .order('created_at', { ascending: false })
      .then(({ data, error: loadError }) => {
        if (!active) return;
        if (loadError) setError(loadError.message);
        else setNotes(data as StudentNote[]);
      });
    return () => { active = false; };
  }, [authorized, selectedId]);

  const setField = (key: keyof Omit<StudentForm, 'services'>) => (value: string) => {
    setForm(previous => ({ ...previous, [key]: value }));
  };

  const openStudent = (student: StudentRecord) => {
    if (!mayLeaveInterview()) return;
    const { id, created_at, ...fields } = student;
    setForm(fields);
    setSelectedId(id);
    setNewNote('');
    setEditingStudent(false);
    setEditingNoteId(null);
    setView('student');
    setStudentTab('info');
    setError('');
    setMessage('');
  };

  const openNew = () => {
    if (!mayLeaveInterview()) return;
    setForm(emptyStudentForm());
    setSelectedId(null);
    setNewNote('');
    setEditingStudent(true);
    setEditingNoteId(null);
    setView('student');
    setStudentTab('info');
    setError('');
    setMessage('');
  };

  const saveStudent = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!db || !authorized || saving) return;
    if (!['8', '9', '10', '11', '12'].includes(form.grade)) {
      setError('Kariyer gelişim programı için öğrencinin sınıfını seçin (8–12).');
      return;
    }
    setSaving(true);
    setError('');
    setMessage('');
    const details = Object.fromEntries(
      Object.entries(form).map(([key, value]) => [key, typeof value === 'string' ? value.trim() : value])
    ) as StudentForm;
    const result = selectedId
      ? await db.from('crm_students').update(details).eq('id', selectedId).select().single()
      : await db.from('crm_students').insert(details).select().single();
    setSaving(false);
    if (result.error) {
      setError(
        (result.error.message.includes("'grade'") && result.error.message.includes('crm_students'))
          ? 'Öğrenci kaydı için Supabase güncellemesi gerekiyor: SQL Editor’da supabase/create_crm_student_roadmaps.sql dosyasını çalıştırın ve sayfayı yenileyin.'
          : result.error.message
      );
      return;
    }
    setSelectedId((result.data as StudentRecord).id);
    setEditingStudent(false);
    setForm(details);
    if (!details.services.includes(BNO_CAREER_SERVICE) && studentTab === 'career') setStudentTab('info');
    setMessage(selectedId ? 'Öğrenci bilgileri güncellendi.' : details.services.includes(BNO_CAREER_SERVICE)
      ? 'Öğrenci kaydı oluşturuldu. Meslek ve Öğrenci Yönelimleri Testi™ öğrenciye tanımlandı; Yönelim Testi sekmesinden açabilirsiniz.'
      : 'Öğrenci kaydı oluşturuldu. Şimdi not ekleyebilirsiniz.');
    await loadStudents();
  };

  const deleteStudent = async (student: StudentRecord) => {
    if (!db || !authorized || saving || selectedId !== student.id || !mayLeaveInterview()) return;
    const fullName = `${student.first_name} ${student.last_name}`.trim();
    const typedName = window.prompt(
      `${fullName} (${student.id}) kaydı ve ona bağlı notlar, dersler, ücretler, tahsilatlar, testler ve ilk görüşme dosyası kalıcı olarak silinecek.\n\nOnaylamak için öğrencinin adını ve soyadını aynen yazın:`
    );
    if (typedName !== fullName) return;
    setSaving(true);
    setError('');
    setMessage('');
    const { data, error: deleteError } = await db.from('crm_students')
      .delete().eq('id', student.id).select('id').single();
    setSaving(false);
    if (deleteError || data?.id !== student.id) {
      setError(deleteError?.message || 'Öğrenci silinemedi; kaydı yenileyip tekrar deneyin.');
      return;
    }
    setSelectedId(null);
    setNotes([]);
    setView('dashboard');
    await loadStudents();
    setMessage(`${fullName} adlı öğrencinin kaydı silindi.`);
  };

  const saveNote = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!db || !authorized || !selectedId || !newNote.trim() || saving) return;
    setSaving(true);
    setError('');
    const { data, error: saveError } = await db.from('crm_student_notes')
      .insert({ student_id: selectedId, content: newNote.trim() }).select().single();
    setSaving(false);
    if (saveError) setError(saveError.message);
    else {
      setNotes(previous => [data as StudentNote, ...previous]);
      setNewNote('');
      setMessage('Not eklendi.');
    }
  };

  const updateNote = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!db || !authorized || !selectedId || !editingNoteId || !editingNoteText.trim() || saving) return;
    setSaving(true);
    setError('');
    const { data, error: updateError } = await db.from('crm_student_notes')
      .update({ content: editingNoteText.trim() }).eq('id', editingNoteId).eq('student_id', selectedId)
      .select().single();
    setSaving(false);
    if (updateError) setError(updateError.message);
    else {
      setNotes(previous => previous.map(note => note.id === editingNoteId ? data as StudentNote : note));
      setEditingNoteId(null);
      setEditingNoteText('');
      setMessage('Not güncellendi.');
    }
  };

  const signIn = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!db) return;
    setSaving(true);
    setError('');
    const { error: signInError } = await db.auth.signInWithPassword({ email: email.trim(), password });
    if (signInError) setError('Giriş başarısız. E-posta ve şifrenizi kontrol edin.');
    else await checkAccess();
    setSaving(false);
    setPassword('');
  };

  if (!crmConfigured) return (
    <div className="mx-auto max-w-lg px-6 py-24 text-center">
      <h1 className="text-2xl font-bold">CRM kurulumu bekleniyor</h1>
      <p className="mt-3 text-slate-600">Supabase bağlantısı kurulmadan öğrenci verilerine erişilemez. Kurulum adımları için CRM_SETUP.md dosyasına bakın.</p>
    </div>
  );

  if (loading) return <div className="p-16 text-center text-slate-600">CRM yükleniyor…</div>;

  if (!authorized) return (
    <div className="mx-auto max-w-md px-6 py-20">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">CRM Girişi</h1>
        <p className="mt-2 text-sm text-slate-500">Bu alan yalnızca yetkili hesap içindir.</p>
        {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <form onSubmit={signIn} className="mt-6 space-y-4">
          <Field label="E-posta" value={email} onChange={setEmail} type="email" required />
          <Field label="Şifre" value={password} onChange={setPassword} type="password" required />
          <button className={`${buttonClass} w-full`} disabled={saving}>Giriş Yap</button>
        </form>
        <button
          className="mt-4 text-sm text-slate-500 underline"
          onClick={() => { void db?.auth.signOut(); setError(''); }}
        >Farklı hesapla giriş yap</button>
      </div>
    </div>
  );

  const visibleStudents = students.filter(student => !serviceFilter || student.services?.includes(serviceFilter));
  const selectedStudent = students.find(student => student.id === selectedId);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Öğrenci CRM</h1>
            <p className="mt-1 text-sm text-slate-500">Öğrenci kayıtları, dersler ve tahsilat takibi</p>
          </div>
          <button className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-red-600"
            onClick={() => { if (mayLeaveInterview()) { void db?.auth.signOut(); setAuthorized(false); } }}>
            <LogOut size={17} /> Çıkış Yap
          </button>
        </div>
        <div className="grid gap-6 lg:grid-cols-[270px_1fr]">
          <aside className="self-start rounded-2xl border border-slate-200 bg-white p-4">
            <button onClick={() => { if (!mayLeaveInterview()) return; setView('dashboard'); setError(''); setMessage(''); }}
              className={`mb-3 flex w-full items-center gap-2 rounded-xl px-4 py-3 text-sm font-bold ${view === 'dashboard' ? 'bg-purple-50 text-brand-purple' : 'text-slate-700 hover:bg-slate-50'}`}>
              <LayoutDashboard size={18} /> Genel Bakış
            </button>
            <button onClick={openNew} className={`${buttonClass} flex w-full items-center justify-center gap-2`}>
              <Plus size={18} /> Yeni Öğrenci
            </button>
            <button onClick={() => { if (!mayLeaveInterview()) return; setView('reports'); setError(''); setMessage(''); }}
              className={`mt-3 flex w-full items-center gap-2 rounded-xl px-4 py-3 text-left text-sm font-bold ${view === 'reports' ? 'bg-purple-50 text-brand-purple' : 'text-slate-700 hover:bg-slate-50'}`}>
              <ClipboardList size={18} /> BNO Test Raporları
            </button>
            <div className="mt-6 border-t border-slate-100 pt-5">
              <h2 className="mb-2 px-4 text-xs font-black uppercase tracking-widest text-slate-400">DATA</h2>
              <button onClick={() => { if (!mayLeaveInterview()) return; setView('data'); setError(''); setMessage(''); }}
                className={`flex w-full items-center gap-2 rounded-xl px-4 py-3 text-left text-sm font-bold ${view === 'data' ? 'bg-purple-50 text-brand-purple' : 'text-slate-700 hover:bg-slate-50'}`}>
                <Database size={18} /> Hizmetler
              </button>
            </div>
            <h2 className="mt-7 mb-3 flex items-center gap-2 text-sm font-bold text-slate-700"><Users size={17} /> Öğrenciler ({students.length})</h2>
            <div className="space-y-1">
              {students.map(student => (
                <button key={student.id} onClick={() => openStudent(student)}
                  className={`w-full rounded-xl px-3 py-3 text-left text-sm hover:bg-purple-50 ${view === 'student' && selectedId === student.id ? 'bg-purple-50 text-brand-purple' : 'text-slate-700'}`}>
                  <span className="block font-semibold">{student.first_name} {student.last_name}</span>
                  <span className="block truncate text-xs text-slate-500">{student.phone || student.email || 'İletişim bilgisi yok'}</span>
                </button>
              ))}
              {!students.length && <p className="py-4 text-sm text-slate-500">Henüz öğrenci kaydı yok.</p>}
            </div>
          </aside>
          <div className="space-y-6">
            {error && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}
            {message && <p role="status" className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">{message}</p>}
            {view === 'dashboard' ? (
              <section className="space-y-6">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                  <h2 className="text-2xl font-bold text-slate-900">CRM Genel Bakış</h2>
                  <p className="mt-1 text-sm text-slate-500">Öğrencileri hizmetlerine göre görüntüleyin veya yeni kayıt açın.</p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl bg-purple-50 p-5">
                      <span className="text-sm font-semibold text-brand-purple">Toplam Öğrenci</span>
                      <strong className="mt-1 block text-3xl text-slate-900">{students.length}</strong>
                    </div>
                    <button onClick={openNew} className="flex items-center justify-center gap-3 rounded-xl border border-dashed border-brand-purple bg-white p-5 font-bold text-brand-purple hover:bg-purple-50">
                      <Plus size={21} /> Yeni Öğrenci Girişi
                    </button>
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900">Mevcut Öğrenciler</h2>
                      <p className="text-sm text-slate-500">{visibleStudents.length} öğrenci listeleniyor</p>
                    </div>
                    <label className="text-sm font-semibold text-slate-700">Hizmete Göre Filtrele
                      <select className={`${inputClass} mt-2`} value={serviceFilter} onChange={event => setServiceFilter(event.target.value)}>
                        <option value="">Tüm Hizmetler</option>
                        {SERVICE_OPTIONS.map(option => <option key={option} value={option}>
                          {option === BNO_CAREER_SERVICE ? 'BNO Kariyer Gelişim Programı' : option}
                        </option>)}
                      </select>
                    </label>
                  </div>
                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {visibleStudents.map(student => (
                      <button key={student.id} onClick={() => openStudent(student)}
                        className="rounded-xl border border-slate-200 p-4 text-left transition-colors hover:border-brand-purple hover:bg-purple-50">
                        <strong className="block text-slate-900">{student.first_name} {student.last_name}</strong>
                        <span className="mt-1 block text-sm text-slate-500">{student.phone || student.email || 'İletişim bilgisi yok'}</span>
                        <span className="mt-3 block text-xs text-brand-purple">{student.services?.length ? student.services.join(' · ') : 'Hizmet seçilmedi'}</span>
                      </button>
                    ))}
                    {!visibleStudents.length && <p className="py-8 text-sm text-slate-500">Bu filtreye uygun öğrenci bulunamadı.</p>}
                  </div>
                </div>
              </section>
            ) : view === 'data' ? (
              <ServiceCatalog />
            ) : view === 'reports' ? (
              <PublicCareerReports />
            ) : (
            <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button onClick={() => { if (mayLeaveInterview()) setView('dashboard'); }} className="flex items-center gap-2 text-sm font-semibold text-brand-purple">
                <ArrowLeft size={17} /> Genel Bakışa Dön
              </button>
            </div>
            {selectedId && selectedStudent && (
              <>
              <div className="sticky top-20 z-20 rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-sm backdrop-blur-md sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">{selectedStudent.first_name} {selectedStudent.last_name}</h2>
                    <p className="mt-1 text-xs text-brand-purple">{selectedStudent.grade ? `${selectedStudent.grade}. Sınıf · ` : ''}{selectedStudent.services?.join(' · ') || 'Hizmet seçilmedi'}</p>
                    <Link to={`/crm/ogrenci/${selectedStudent.id}/kariyer-gelisim`}
                      className="mt-3 inline-flex items-center gap-2 rounded-xl bg-purple-50 px-4 py-2 text-sm font-bold text-brand-purple hover:bg-purple-100">
                      <ClipboardList size={17} /> Kariyer Gelişim Takibi
                    </Link>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button type="button" aria-label="Öğrenci bilgilerini düzenle" title="Öğrenci bilgilerini düzenle"
                      onClick={() => { if (!mayLeaveInterview()) return; setEditingStudent(true); setStudentTab('info'); }}
                      className="rounded-xl bg-purple-50 p-2.5 text-brand-purple hover:bg-purple-100">
                      <Pencil size={18} />
                    </button>
                    <button type="button" disabled={saving} aria-label={`${selectedStudent.first_name} ${selectedStudent.last_name} kaydını sil`}
                      title="Öğrenciyi sil" onClick={() => { void deleteStudent(selectedStudent); }}
                      className="rounded-xl bg-red-50 p-2.5 text-red-700 hover:bg-red-100 disabled:opacity-50">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
                <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                  <div>
                    <span className="font-bold text-slate-700">Öğrenci İletişim</span>
                    <p className="text-slate-600">Telefon: {selectedStudent.phone || '—'}</p>
                    <p className="break-all text-slate-600">E-posta: {selectedStudent.email || '—'}</p>
                  </div>
                  <div>
                    <span className="font-bold text-slate-700">Veli: {[selectedStudent.parent_first_name, selectedStudent.parent_last_name].filter(Boolean).join(' ') || '—'}</span>
                    <p className="text-slate-600">Telefon: {selectedStudent.parent_phone || '—'}</p>
                    <p className="break-all text-slate-600">E-posta: {selectedStudent.parent_email || '—'}</p>
                  </div>
                </div>
              </div>
              <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <h2 className="mb-5 flex items-center gap-2 text-xl font-bold"><FileText size={20} /> Öğrenci Notları</h2>
                <form onSubmit={saveNote} className="space-y-3">
                  <label className="block text-sm font-semibold" htmlFor="student-note">Yeni not</label>
                  <textarea id="student-note" value={newNote} onChange={event => setNewNote(event.target.value)}
                    placeholder="Öğrenci hakkındaki notunuzu yazın…" rows={3} required className={inputClass} />
                  <button disabled={saving || !newNote.trim()} className={`${buttonClass} flex items-center gap-2`}><Plus size={17} /> Not Ekle</button>
                </form>
                <div className="mt-7 space-y-3">
                  {notes.map(note => (
                    <article key={note.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <div className="flex items-center justify-between gap-3">
                        <time className="text-xs text-slate-500">{new Date(note.created_at).toLocaleString('tr-TR')}</time>
                        <button type="button" title="Notu düzenle" aria-label="Notu düzenle"
                          onClick={() => { setEditingNoteId(note.id); setEditingNoteText(note.content); }}
                          className="rounded-lg p-2 text-brand-purple hover:bg-purple-100"><Pencil size={16} /></button>
                      </div>
                      {editingNoteId === note.id ? (
                        <form onSubmit={updateNote} className="mt-2 space-y-2">
                          <textarea value={editingNoteText} onChange={event => setEditingNoteText(event.target.value)}
                            className={inputClass} rows={3} required />
                          <div className="flex items-center gap-3">
                            <button disabled={saving || !editingNoteText.trim()} className={`${buttonClass} flex items-center gap-2`}>
                              <Save size={16} /> Kaydet
                            </button>
                            <button type="button" onClick={() => setEditingNoteId(null)} className="text-sm text-slate-600">Vazgeç</button>
                          </div>
                        </form>
                      ) : <p className="mt-2 whitespace-pre-wrap text-sm text-slate-800">{note.content}</p>}
                    </article>
                  ))}
                  {!notes.length && <p className="text-sm text-slate-500">Henüz not eklenmedi.</p>}
                </div>
              </section>
              <nav aria-label="Öğrenci bölümleri" className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-2">
                {([
                  ['info', 'Bilgiler', UserRound],
                  ['lessons', 'Dersler & Yoklama', CalendarDays],
                  ['finance', 'Ücret & Tahsilat', Banknote],
                  ['interview', 'İlk Görüşme Dosyası', FileText],
                  ...(selectedStudent.services?.includes(BNO_CAREER_SERVICE)
                    ? [['career', 'Yönelim Testi', ClipboardList] as const] : []),
                ] as const).map(([id, label, Icon]) => (
                  <button key={id} onClick={() => { if (!mayLeaveInterview()) return; setStudentTab(id); setError(''); setMessage(''); }}
                    className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold ${studentTab === id ? 'bg-brand-purple text-white' : 'text-slate-600 hover:bg-slate-50'}`}>
                    <Icon size={17} /> {label}
                  </button>
                ))}
              </nav>
              </>
            )}
            {studentTab === 'info' && (!selectedId || editingStudent) && (
            <form onSubmit={saveStudent} className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="mb-7 flex items-center justify-between gap-3">
                <h2 className="text-xl font-bold">{selectedId ? 'Öğrenci Bilgileri' : 'Öğrenci Bilgi Formu'}</h2>
                {selectedId && <button type="button" onClick={() => {
                  if (selectedStudent) {
                    const { id, created_at, ...fields } = selectedStudent;
                    setForm(fields);
                  }
                  setEditingStudent(false);
                }} className="text-sm text-slate-500">Vazgeç</button>}
              </div>
              <h3 className="mb-4 flex items-center gap-2 font-bold text-slate-800"><UserRound size={18} /> Öğrenci</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Adı" value={form.first_name} onChange={setField('first_name')} required />
                <Field label="Soyadı" value={form.last_name} onChange={setField('last_name')} required />
                <label className="block text-sm font-semibold text-slate-700">
                  Sınıfı
                  <select className={`${inputClass} mt-2`} value={form.grade || ''} onChange={event => setField('grade')(event.target.value)} required>
                    <option value="">Sınıf seçin</option>
                    {['8', '9', '10', '11', '12'].map(grade => <option key={grade} value={grade}>{grade}. Sınıf</option>)}
                  </select>
                </label>
                <Field label="Telefon" value={form.phone} onChange={setField('phone')} type="tel" />
                <Field label="E-posta" value={form.email} onChange={setField('email')} type="email" />
              </div>
              <h3 className="mb-4 mt-8 flex items-center gap-2 font-bold text-slate-800"><Users size={18} /> Veli Bilgileri</h3>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Adı" value={form.parent_first_name} onChange={setField('parent_first_name')} />
                <Field label="Soyadı" value={form.parent_last_name} onChange={setField('parent_last_name')} />
                <Field label="Telefon Numarası" value={form.parent_phone} onChange={setField('parent_phone')} type="tel" />
                <Field label="E-posta Adresi" value={form.parent_email} onChange={setField('parent_email')} type="email" />
              </div>
              <fieldset className="mt-8">
                <legend className="mb-3 font-bold text-slate-800">Alınan Hizmetler <span className="text-xs font-normal text-slate-500">(Birden fazla seçebilirsiniz)</span></legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {SERVICE_OPTIONS.map(option => (
                    <label key={option} className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-3 text-sm hover:bg-slate-50">
                      <input type="checkbox" checked={form.services.includes(option)}
                        onChange={event => setForm(previous => ({
                          ...previous,
                          services: event.target.checked
                            ? [...previous.services, option]
                            : previous.services.filter(value => value !== option),
                        }))}
                        className="h-4 w-4 accent-purple-700" />
                        {option === BNO_CAREER_SERVICE ? 'BNO Kariyer Gelişim Programı' : option}
                    </label>
                  ))}
                </div>
              </fieldset>
              <button disabled={saving} className={`${buttonClass} mt-8 flex items-center gap-2`}><Save size={17} /> {selectedId ? 'Bilgileri Kaydet' : 'Öğrenci Kaydı Oluştur'}</button>
            </form>
            )}
            {selectedId && studentTab === 'lessons' && <StudentLessons studentId={selectedId} onError={setError} />}
            {selectedId && studentTab === 'finance' && <StudentFinance studentId={selectedId} onError={setError} />}
            {selectedStudent && selectedStudent.services?.includes(BNO_CAREER_SERVICE) && studentTab === 'career'
              && <StudentCareerTests student={selectedStudent} />}
            {selectedStudent && studentTab === 'interview' && (
              <div key={selectedStudent.id}>
                <StudentInitialInterview studentId={selectedStudent.id}
                  studentName={`${selectedStudent.first_name} ${selectedStudent.last_name}`} instanceRef={interviewRef} />
              </div>
            )}
            </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentCRM;
