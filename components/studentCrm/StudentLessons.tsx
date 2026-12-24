import React, { useEffect, useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, Plus, Save } from 'lucide-react';
import { studentCrmClient as db } from '../../services/studentCrmClient';
import { StudentLesson } from '../../types/studentCrm';
import { lessonTopics } from './lessonTopics';

const fieldClass = 'w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand-purple';
const statuses: StudentLesson['status'][] = ['Planlandı', 'Tamamlandı', 'Gelmedi', 'Ertelendi'];
const displayDate = (date: string) => date.split('-').reverse().join('.');
const dateKey = (year: number, month: number, day: number) =>
  `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
const weekdays = ['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pa'];

export default function StudentLessons({ studentId, onError }: { studentId: string; onError: (message: string) => void }) {
  const [lessons, setLessons] = useState<StudentLesson[]>([]);
  const [selectedTopic, setSelectedTopic] = useState('');
  const [month, setMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [selectedDates, setSelectedDates] = useState<string[]>([]);
  const [lessonTime, setLessonTime] = useState('10:00');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [status, setStatus] = useState<StudentLesson['status']>('Planlandı');
  const [postponedTo, setPostponedTo] = useState('');
  const [editingTime, setEditingTime] = useState('10:00');
  const [saving, setSaving] = useState(false);
  const firstWeekday = (month.getDay() + 6) % 7;
  const dayCount = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();

  const toggleDate = (date: string) => {
    setSelectedDates(previous => previous.includes(date)
      ? previous.filter(value => value !== date)
      : [...previous, date].sort());
  };

  useEffect(() => {
    let active = true;
    setLessons([]);
    setSelectedTopic('');
    setSelectedDates([]);
    setEditingId(null);
    void db?.from('crm_student_lessons').select('*').eq('student_id', studentId)
      .order('lesson_date', { ascending: false })
      .then(({ data, error }) => {
        if (!active) return;
        if (error) onError(error.message);
        else setLessons(data as StudentLesson[]);
      });
    return () => { active = false; };
  }, [studentId, onError]);

  const addLesson = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!db || !lessonTopics.some(topic => topic === selectedTopic) || !selectedDates.length || !lessonTime || saving) return;
    setSaving(true);
    const { data, error } = await db.from('crm_student_lessons')
      .insert(selectedDates.map(date => ({
        student_id: studentId, title: selectedTopic, lesson_date: date, lesson_time: lessonTime,
      }))).select();
    setSaving(false);
    if (error) onError(error.message);
    else {
      setLessons(previous => [...(data as StudentLesson[]), ...previous]
        .sort((a, b) => b.lesson_date.localeCompare(a.lesson_date) || b.lesson_time.localeCompare(a.lesson_time)));
      setSelectedTopic('');
      setSelectedDates([]);
    }
  };

  const saveStatus = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!db || !editingId || !editingTime || saving) return;
    if (status === 'Ertelendi' && !postponedTo) {
      onError('Ertelenen dersin yeni gününü girin.');
      return;
    }
    setSaving(true);
    const { data, error } = await db.from('crm_student_lessons')
      .update({ status, postponed_to: status === 'Ertelendi' ? postponedTo : null, lesson_time: editingTime })
      .eq('id', editingId).eq('student_id', studentId).select().single();
    setSaving(false);
    if (error) onError(error.message);
    else {
      setLessons(previous => previous.map(lesson =>
        lesson.id === editingId ? data as StudentLesson : lesson
      ));
      setEditingId(null);
    }
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
      <h2 className="mb-1 flex items-center gap-2 text-xl font-bold"><CalendarDays size={21} /> Dersler, Randevular & Yoklama</h2>
      <p className="mb-6 text-sm text-slate-500">Konuyu ve takvimden bir veya birden fazla günü seçin. Randevulara aynı saat atanır; sonradan tek tek değiştirilebilir.</p>
      <form onSubmit={addLesson} className="space-y-4 rounded-xl bg-slate-50 p-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold">Ders / Konu
            <select className={`${fieldClass} mt-2`} value={selectedTopic}
              onChange={event => setSelectedTopic(event.target.value)}
              required>
              <option value="">Konu seçin</option>
              {lessonTopics.map(topic => <option key={topic} value={topic}>{topic}</option>)}
            </select>
          </label>
          <label className="text-sm font-semibold">Hepsi İçin Ders Saati
            <input type="time" className={`${fieldClass} mt-2`} value={lessonTime}
              onChange={event => setLessonTime(event.target.value)} required />
          </label>
        </div>
        <div className="max-w-sm rounded-xl border border-slate-200 bg-white p-4">
          <div className="mb-4 flex items-center justify-between">
            <button type="button" aria-label="Önceki ay" onClick={() => setMonth(current => new Date(current.getFullYear(), current.getMonth() - 1, 1))}
              className="rounded-lg p-2 hover:bg-slate-100"><ChevronLeft size={18} /></button>
            <strong className="text-sm">{month.toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' })}</strong>
            <button type="button" aria-label="Sonraki ay" onClick={() => setMonth(current => new Date(current.getFullYear(), current.getMonth() + 1, 1))}
              className="rounded-lg p-2 hover:bg-slate-100"><ChevronRight size={18} /></button>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-xs">
            {weekdays.map(day => <span key={day} className="py-2 font-bold text-slate-500">{day}</span>)}
            {Array.from({ length: firstWeekday }, (_, index) => <span key={`empty-${index}`} />)}
            {Array.from({ length: dayCount }, (_, index) => {
              const date = dateKey(month.getFullYear(), month.getMonth(), index + 1);
              const selected = selectedDates.includes(date);
              return (
                <button key={date} type="button" aria-label={`${displayDate(date)} ders günü`}
                  aria-pressed={selected} onClick={() => toggleDate(date)}
                  className={`rounded-lg py-2 font-semibold ${selected ? 'bg-brand-purple text-white' : 'text-slate-700 hover:bg-purple-50'}`}>
                  {index + 1}
                </button>
              );
            })}
          </div>
        </div>
        <p className="text-sm text-slate-600">{selectedDates.length} gün seçildi
          {selectedDates.length > 0 && `: ${selectedDates.map(displayDate).join(', ')}`}
        </p>
        <button disabled={saving || !lessonTopics.some(topic => topic === selectedTopic) || !selectedDates.length} className="flex items-center justify-center gap-2 rounded-xl bg-brand-purple px-4 py-2.5 text-sm font-bold text-white disabled:opacity-50">
          <Plus size={17} /> {selectedDates.length} Randevu Oluştur
        </button>
      </form>
      <div className="mt-6 space-y-3">
        {lessons.map(lesson => (
          <div key={lesson.id} className="rounded-xl border border-slate-200 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-slate-900">{lesson.title}</p>
                <p className="text-sm text-slate-500">{displayDate(lesson.lesson_date)} · {lesson.lesson_time?.slice(0, 5) || '10:00'}
                  {lesson.status === 'Ertelendi' && lesson.postponed_to && ` → ${displayDate(lesson.postponed_to)}`}
                </p>
              </div>
              <button type="button" onClick={() => {
                setEditingId(lesson.id);
                setStatus(lesson.status);
                setPostponedTo(lesson.postponed_to || '');
                setEditingTime(lesson.lesson_time?.slice(0, 5) || '10:00');
              }} className="rounded-lg bg-purple-50 px-3 py-2 text-sm font-semibold text-brand-purple">
                {lesson.status} · Düzenle
              </button>
            </div>
            {editingId === lesson.id && (
              <form onSubmit={saveStatus} className="mt-4 flex flex-wrap items-end gap-3 border-t border-slate-100 pt-4">
                <label className="text-sm font-semibold">Dersin Durumu
                  <select className={`${fieldClass} mt-2`} value={status}
                    onChange={event => setStatus(event.target.value as StudentLesson['status'])}>
                    {statuses.map(option => <option key={option}>{option}</option>)}
                  </select>
                </label>
                <label className="text-sm font-semibold">Ders Saati
                  <input type="time" required className={`${fieldClass} mt-2`} value={editingTime}
                    onChange={event => setEditingTime(event.target.value)} />
                </label>
                {status === 'Ertelendi' && (
                  <label className="text-sm font-semibold">Yeni Ders Günü
                    <input type="date" required className={`${fieldClass} mt-2`} value={postponedTo}
                      onChange={event => setPostponedTo(event.target.value)} />
                  </label>
                )}
                <button disabled={saving} className="flex items-center gap-2 rounded-xl bg-brand-purple px-4 py-2.5 text-sm font-bold text-white disabled:opacity-50">
                  <Save size={16} /> Durumu Kaydet
                </button>
                <button type="button" onClick={() => setEditingId(null)} className="px-2 py-2.5 text-sm text-slate-500">Vazgeç</button>
              </form>
            )}
          </div>
        ))}
        {!lessons.length && <p className="py-6 text-center text-sm text-slate-500">Henüz ders günü eklenmedi.</p>}
      </div>
    </section>
  );
}
