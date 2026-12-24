import React, { useEffect, useState } from 'react';
import { Banknote, Plus } from 'lucide-react';
import type { PostgrestError } from '@supabase/supabase-js';
import { studentCrmClient as db } from '../../services/studentCrmClient';
import { StudentCharge, StudentPayment } from '../../types/studentCrm';
import { lessonTopics } from './lessonTopics';
import { formatMoneyCents, formatMoneyInput, parseMoneyCents } from './moneyInput';

const fieldClass = 'w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand-purple';
const money = (value: number) => new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(value);
const displayDate = (date: string) => date.split('-').reverse().join('.');
const today = () => new Date().toLocaleDateString('en-CA');
const missingFinanceTable = (error: PostgrestError) =>
  error.code === 'PGRST205' || error.code === '42P01'
  || /could not find the table .* in the schema cache/i.test(error.message);

export default function StudentFinance({ studentId, onError }: { studentId: string; onError: (message: string) => void }) {
  const [charges, setCharges] = useState<StudentCharge[]>([]);
  const [payments, setPayments] = useState<StudentPayment[]>([]);
  const [description, setDescription] = useState('');
  const [chargeAmount, setChargeAmount] = useState('');
  const [chargeDate, setChargeDate] = useState(today);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [paymentDate, setPaymentDate] = useState(today);
  const [saving, setSaving] = useState(false);
  const [loadState, setLoadState] = useState<'loading' | 'ready' | 'missing' | 'error'>('loading');
  const [financeError, setFinanceError] = useState('');

  useEffect(() => {
    if (!db) return;
    let active = true;
    setCharges([]);
    setPayments([]);
    setDescription('');
    setChargeAmount('');
    setPaymentAmount('');
    setPaymentMethod('');
    setLoadState('loading');
    setFinanceError('');
    void Promise.all([
      db.from('crm_student_charges').select('*').eq('student_id', studentId).order('charge_date', { ascending: false }),
      db.from('crm_student_payments').select('*').eq('student_id', studentId).order('payment_date', { ascending: false }),
    ]).then(([chargeResult, paymentResult]) => {
      if (!active) return;
      const loadError = chargeResult.error || paymentResult.error;
      if (loadError) {
        setLoadState(missingFinanceTable(loadError) ? 'missing' : 'error');
        setFinanceError(loadError.message);
      } else setLoadState('ready');
      if (!chargeResult.error) setCharges(chargeResult.data as StudentCharge[]);
      if (!paymentResult.error) setPayments(paymentResult.data as StudentPayment[]);
    });
    return () => { active = false; };
  }, [studentId, onError]);

  const addCharge = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!db || saving || loadState !== 'ready' || !lessonTopics.some(topic => topic === description)) return;
    const cents = parseMoneyCents(chargeAmount);
    if (cents === null || cents <= 0) {
      onError('Geçerli bir ücret tutarı girin (örn. 1.250,50).');
      return;
    }
    setSaving(true);
    const { data, error } = await db.from('crm_student_charges')
      .insert({ student_id: studentId, description, amount: cents / 100, charge_date: chargeDate })
      .select().single();
    setSaving(false);
    if (error) {
      setFinanceError(error.message);
      if (missingFinanceTable(error)) setLoadState('missing');
      else onError(error.message);
    }
    else {
      setFinanceError('');
      setCharges(previous => [data as StudentCharge, ...previous]);
      setDescription('');
      setChargeAmount('');
    }
  };

  const addPayment = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!db || saving || loadState !== 'ready' || !['Nakit', 'Havale/EFT', 'Kredi Kartı'].includes(paymentMethod)) return;
    const cents = parseMoneyCents(paymentAmount);
    if (cents === null || cents <= 0) {
      onError('Geçerli bir tahsilat tutarı girin (örn. 1.250,50).');
      return;
    }
    setSaving(true);
    const { data, error } = await db.from('crm_student_payments')
      .insert({ student_id: studentId, amount: cents / 100, payment_method: paymentMethod, payment_date: paymentDate })
      .select().single();
    setSaving(false);
    if (error) {
      setFinanceError(error.message);
      if (missingFinanceTable(error)) setLoadState('missing');
      else onError(error.message);
    }
    else {
      setFinanceError('');
      setPayments(previous => [data as StudentPayment, ...previous]);
      setPaymentMethod('');
      setPaymentAmount('');
    }
  };

  const totalCharges = charges.reduce((sum, charge) => sum + Number(charge.amount), 0);
  const totalPayments = payments.reduce((sum, payment) => sum + Number(payment.amount), 0);

  if (loadState !== 'ready') return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
      <h2 className="mb-4 flex items-center gap-2 text-xl font-bold"><Banknote size={21} /> Ücretlendirme & Tahsilat</h2>
      {loadState === 'loading' ? <p role="status">Ücret ve tahsilat kayıtları yükleniyor…</p> : (
        <div role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-800">
          {loadState === 'missing' ? (
            <p>Ücret ve tahsilat tabloları bu Supabase projesinde bulunamadı. Kayıtlar kaydedilemez.
              Supabase SQL Editor'da <code>supabase/create_crm_finance.sql</code> dosyasını çalıştırın,
              ardından bu sekmeyi yenileyin. Kurulumdan önce başarısız olan kayıtları yeniden girin.</p>
          ) : <p>Kayıtlar yüklenemedi; kaydetme kapatıldı. Hata: {financeError}</p>}
        </div>
      )}
    </section>
  );

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="mb-5 flex items-center gap-2 text-xl font-bold"><Banknote size={21} /> Ücretlendirme & Tahsilat</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            ['Toplam Ücret', totalCharges],
            ['Tahsil Edilen', totalPayments],
            ['Kalan Bakiye', totalCharges - totalPayments],
          ].map(([label, amount]) => (
            <div key={label} className="rounded-xl bg-slate-50 p-4">
              <span className="block text-sm text-slate-500">{label}</span>
              <strong className="mt-1 block text-lg text-slate-900">{money(Number(amount))}</strong>
            </div>
          ))}
        </div>
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        {financeError && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-800 xl:col-span-2">İşlem kaydedilemedi: {financeError}</p>}
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="mb-4 text-lg font-bold">Ücret Ekle</h3>
          <form onSubmit={addCharge} className="space-y-4">
             <label className="block text-sm font-semibold">Hizmet / Konu
               <select className={`${fieldClass} mt-2`} value={description} onChange={event => setDescription(event.target.value)} required>
                 <option value="">Konu seçin</option>
                 {lessonTopics.map(topic => <option key={topic} value={topic}>{topic}</option>)}
               </select>
            </label>
            <label className="block text-sm font-semibold">Ücret Tutarı (₺)
              <input className={`${fieldClass} mt-2`} type="text" inputMode="decimal" value={chargeAmount}
                onChange={event => setChargeAmount(formatMoneyInput(event.target.value))}
                onBlur={() => { const cents = parseMoneyCents(chargeAmount); if (cents !== null) setChargeAmount(formatMoneyCents(cents)); }}
                placeholder="Örn. 1.250,50" required />
            </label>
            <label className="block text-sm font-semibold">Tarih
              <input className={`${fieldClass} mt-2`} type="date" value={chargeDate}
                onChange={event => setChargeDate(event.target.value)} required />
            </label>
            <button disabled={saving} className="flex items-center gap-2 rounded-xl bg-brand-purple px-4 py-2.5 text-sm font-bold text-white disabled:opacity-50">
              <Plus size={17} /> Ücreti Kaydet
            </button>
          </form>
          <div className="mt-6 space-y-2">
            {charges.map(charge => (
              <div key={charge.id} className="flex justify-between gap-3 rounded-xl bg-slate-50 p-3 text-sm">
                <div><strong>{charge.description}</strong><p className="text-xs text-slate-500">{displayDate(charge.charge_date)}</p></div>
                <span className="whitespace-nowrap font-semibold">{money(Number(charge.amount))}</span>
              </div>
            ))}
            {!charges.length && <p className="text-sm text-slate-500">Henüz ücret girilmedi.</p>}
          </div>
        </section>
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h3 className="mb-4 text-lg font-bold">Tahsilat Ekle</h3>
          <form onSubmit={addPayment} className="space-y-4">
            <label className="block text-sm font-semibold">Tahsilat Tutarı (₺)
              <input className={`${fieldClass} mt-2`} type="text" inputMode="decimal" value={paymentAmount}
                onChange={event => setPaymentAmount(formatMoneyInput(event.target.value))}
                onBlur={() => { const cents = parseMoneyCents(paymentAmount); if (cents !== null) setPaymentAmount(formatMoneyCents(cents)); }}
                placeholder="Örn. 1.250,50" required />
            </label>
            <label className="block text-sm font-semibold">Tahsilat Şekli
              <select className={`${fieldClass} mt-2`} value={paymentMethod}
                onChange={event => setPaymentMethod(event.target.value)} required>
                <option value="">Tahsilat şeklini seçin</option>
                <option value="Nakit">Nakit</option>
                <option value="Havale/EFT">Havale/EFT</option>
                <option value="Kredi Kartı">Kredi Kartı</option>
              </select>
            </label>
            <label className="block text-sm font-semibold">Tahsilat Tarihi
              <input className={`${fieldClass} mt-2`} type="date" value={paymentDate}
                onChange={event => setPaymentDate(event.target.value)} required />
            </label>
            <button disabled={saving} className="flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white disabled:opacity-50">
              <Plus size={17} /> Tahsilatı Kaydet
            </button>
          </form>
          <div className="mt-6 space-y-2">
            {payments.map(payment => (
              <div key={payment.id} className="flex justify-between gap-3 rounded-xl bg-slate-50 p-3 text-sm">
                <div><strong>{payment.payment_method}</strong><p className="text-xs text-slate-500">{displayDate(payment.payment_date)}</p></div>
                <span className="whitespace-nowrap font-semibold text-emerald-700">{money(Number(payment.amount))}</span>
              </div>
            ))}
            {!payments.length && <p className="text-sm text-slate-500">Henüz tahsilat girilmedi.</p>}
          </div>
        </section>
      </div>
    </section>
  );
}
