import React, { useEffect, useState } from 'react';
import { Pencil, Plus, Save } from 'lucide-react';
import { studentCrmClient as db } from '../../services/studentCrmClient';
import { CrmService } from '../../types/studentCrm';

const fieldClass = 'mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/10';
const money = (value: number) => new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(value);
const serviceError = (error: { code?: string; message: string }) =>
  error.code === 'PGRST205' || error.code === '42P01' || error.message.includes("public.crm_services")
    ? 'Hizmetler tablosu henüz kurulmamış. Supabase SQL Editor’da güncel supabase/student_crm.sql dosyasını çalıştırın.'
    : error.message;

export default function ServiceCatalog() {
  const [services, setServices] = useState<CrmService[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    let active = true;
    void db?.from('crm_services').select('*').order('name', { ascending: true })
      .then(({ data, error: loadError }) => {
        if (!active) return;
        if (loadError) setError(serviceError(loadError));
        else setServices(data as CrmService[]);
        setLoading(false);
      });
    return () => { active = false; };
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setDescription('');
    setPrice('');
  };

  const editService = (service: CrmService) => {
    setEditingId(service.id);
    setName(service.name);
    setDescription(service.description);
    setPrice(String(service.price));
    setError('');
    setMessage('');
  };

  const saveService = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!db || saving || !name.trim() || price === '' || !Number.isFinite(Number(price)) || Number(price) < 0) return;
    setSaving(true);
    setError('');
    setMessage('');
    const values = { name: name.trim(), description: description.trim(), price: Number(price) };
    const result = editingId
      ? await db.from('crm_services').update(values).eq('id', editingId).select().single()
      : await db.from('crm_services').insert(values).select().single();
    setSaving(false);
    if (result.error) {
      setError(result.error.code === '23505' ? 'Bu isimle bir hizmet zaten kayıtlı.' : serviceError(result.error));
      return;
    }
    const saved = result.data as CrmService;
    setServices(previous => [...previous.filter(service => service.id !== saved.id), saved]
      .sort((a, b) => a.name.localeCompare(b.name, 'tr')));
    setMessage(editingId ? 'Hizmet güncellendi.' : 'Hizmet eklendi.');
    resetForm();
  };

  return (
    <div className="space-y-6">
      <header className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <span className="text-xs font-bold uppercase tracking-widest text-brand-purple">DATA</span>
        <h2 className="mt-2 text-2xl font-bold text-slate-900">Hizmetler</h2>
        <p className="mt-2 text-sm text-slate-500">CRM hizmetlerinin adını, tanımını ve ücretini burada yönetin.</p>
      </header>
      {error && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}
      {message && <p role="status" className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700">{message}</p>}
      <form onSubmit={saveService} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h3 className="text-lg font-bold">{editingId ? 'Hizmeti Düzenle' : 'Yeni Hizmet Ekle'}</h3>
        <label className="block text-sm font-semibold text-slate-700">Hizmet Adı
          <input className={fieldClass} value={name} onChange={event => setName(event.target.value)}
            maxLength={150} required placeholder="Örn. FIXOKU İlkokul" />
        </label>
        <label className="block text-sm font-semibold text-slate-700">Hizmet Tanımı
          <textarea className={fieldClass} value={description} onChange={event => setDescription(event.target.value)}
            rows={4} placeholder="Hizmetin kapsamını yazın…" />
        </label>
        <label className="block max-w-xs text-sm font-semibold text-slate-700">Ücret (₺)
          <input className={fieldClass} type="number" min="0" step="0.01" value={price}
            onChange={event => setPrice(event.target.value)} required />
        </label>
        <div className="flex items-center gap-4">
          <button disabled={saving} className="flex items-center gap-2 rounded-xl bg-brand-purple px-5 py-3 text-sm font-bold text-white hover:bg-purple-700 disabled:opacity-50">
            {editingId ? <Save size={17} /> : <Plus size={17} />}
            {editingId ? 'Değişiklikleri Kaydet' : 'Hizmet Ekle'}
          </button>
          {editingId && <button type="button" onClick={resetForm} className="text-sm text-slate-500">Vazgeç</button>}
        </div>
      </form>
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h3 className="mb-5 text-lg font-bold">Kayıtlı Hizmetler ({services.length})</h3>
        {loading ? <p className="text-sm text-slate-500">Hizmetler yükleniyor…</p> : (
          <div className="space-y-3">
            {services.map(service => (
              <article key={service.id} className="flex flex-wrap items-start justify-between gap-3 rounded-xl border border-slate-200 p-4">
                <div className="min-w-0 flex-1">
                  <h4 className="font-bold text-slate-900">{service.name}</h4>
                  <p className="mt-1 whitespace-pre-wrap text-sm text-slate-600">{service.description || 'Tanım eklenmedi.'}</p>
                  <strong className="mt-2 block text-sm text-brand-purple">{money(Number(service.price))}</strong>
                </div>
                <button type="button" onClick={() => editService(service)} aria-label={`${service.name} hizmetini düzenle`}
                  className="flex items-center gap-1 rounded-lg bg-purple-50 px-3 py-2 text-sm font-semibold text-brand-purple hover:bg-purple-100">
                  <Pencil size={15} /> Düzenle
                </button>
              </article>
            ))}
            {!services.length && <p className="text-sm text-slate-500">Henüz hizmet eklenmedi.</p>}
          </div>
        )}
      </section>
    </div>
  );
}
