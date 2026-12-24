import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import CareerOrientationTestSection, { type CareerOrientationReport } from '../components/CareerOrientationTestSection';
import { studentCrmClient as db } from '../services/studentCrmClient';
import { BNO_CAREER_SERVICE, type StudentRecord } from '../types/studentCrm';

export default function StudentOrientationTest() {
  const { studentId } = useParams<{ studentId: string }>();
  const [student, setStudent] = useState<StudentRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const load = async () => {
      setStudent(null);
      setLoading(true);
      setError('');
      if (!db || !studentId) {
        setError('CRM bağlantısı veya öğrenci kimliği bulunamadı.');
        setLoading(false);
        return;
      }
      try {
        const { data: { user }, error: authError } = await db.auth.getUser();
        if (authError || !user) throw new Error('Testi açmak için yetkili CRM hesabıyla giriş yapın.');
        const { data: owner, error: ownerError } = await db.from('crm_owners')
          .select('user_id').eq('user_id', user.id).maybeSingle();
        if (ownerError || !owner) throw new Error('Bu hesap için CRM erişim yetkisi yok.');
        const { data: record, error: studentError } = await db.from('crm_students')
          .select('*').eq('id', studentId).single();
        if (studentError) throw studentError;
        if (!(record as StudentRecord).services?.includes(BNO_CAREER_SERVICE)) {
          throw new Error('Bu öğrenciye BNO Kariyer Gelişim Programı tanımlanmamış.');
        }
        // Fail before the 60-question test if saving results is not available.
        const { error: testError } = await db.from('crm_career_tests')
          .select('id', { head: true }).eq('student_id', studentId).limit(1);
        if (testError) throw new Error(`Test kayıt tablosuna erişilemiyor: ${testError.message}`);
        if (active) setStudent(record as StudentRecord);
      } catch (cause) {
        if (active) setError(cause instanceof Error ? cause.message : 'Test sayfası yüklenemedi.');
      } finally {
        if (active) setLoading(false);
      }
    };
    void load();
    return () => { active = false; };
  }, [studentId]);

  const saveResult = async (answers: Record<number, number>, report: CareerOrientationReport) => {
    if (!db || !studentId || student?.id !== studentId) throw new Error('Öğrenci kaydı bulunamadı.');
    const { error: saveError } = await db.from('crm_career_tests')
      .insert({ student_id: studentId, answers, report });
    if (saveError) throw saveError;
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 pt-8">
        <Link to="/crm" className="text-sm font-bold text-brand-purple hover:underline">← Öğrenci CRM'e Dön</Link>
        {loading && <p role="status" className="mt-6">Test sayfası yükleniyor…</p>}
        {error && <p role="alert" className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}
      </div>
      {!loading && student && (
        <CareerOrientationTestSection key={student.id} crmStudent={student} onComplete={saveResult} completionOnly />
      )}
    </main>
  );
}
