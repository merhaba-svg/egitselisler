import React, { useState } from 'react';
import { 
  Globe2, 
  MapPin, 
  CheckCircle2, 
  Save, 
  Sparkles, 
  DollarSign, 
  ShieldCheck, 
  Sliders,
  Heart
} from 'lucide-react';
import { CountryPreferenceRecord, PreferenceCriteriaScores } from '../types';
import { ExtendedCoachingStudent } from '../../ogrenciKoclugu/types';
import { saveCountryPreferences, DEFAULT_PREFERENCE_SCORES } from '../storage';

interface CountryPreferencesViewProps {
  student: ExtendedCoachingStudent;
  initialRecord?: CountryPreferenceRecord;
  onRecordUpdated: () => void;
  showToast: (msg: string, type?: 'success' | 'error') => void;
}

const CRITERIA_ITEMS: { key: keyof PreferenceCriteriaScores; label: string; desc: string }[] = [
  { key: 'departmentQuality', label: 'Bölüm Kalitesi', desc: 'Fakültenin akreditasyonu, öğretim kadrosu ve sıralaması' },
  { key: 'academicReputation', label: 'Üniversitenin Akademik Seviyesi', desc: 'Genel dünya sıralaması (QS/THE) ve tanınırlığı' },
  { key: 'cityFactor', label: 'Şehir', desc: 'Metropol, başkent veya öğrenci şehri olması' },
  { key: 'lifestyle', label: 'Yaşam Tarzı', desc: 'Sosyal yaşam, iklim, kültürel etkinlikler' },
  { key: 'instructionLanguage', label: 'Eğitim Dili', desc: '%100 İngilizce veya yerel dil hazırlık' },
  { key: 'tuitionFee', label: 'Okul Ücreti', desc: 'Yıllık eğitim harç bedeli ve ödeme planları' },
  { key: 'costOfLiving', label: 'Yaşam Maliyeti', desc: 'Yurt, konaklama, yemek ve ulaşım masrafları' },
  { key: 'scholarshipAvailability', label: 'Burs Olanakları', desc: 'Başarı bursları, ihtiyaç bursları ve indirimler' },
  { key: 'campusLife', label: 'Kampüs Hayatı', desc: 'Tesisler, kütüphaneler, spor merkezleri ve öğrenci kulüpleri' },
  { key: 'internshipOpportunities', label: 'Staj Olanakları', desc: 'Co-op programları, şirket ortaklıkları ve staj desteği' },
  { key: 'careerOpportunities', label: 'Kariyer Olanakları', desc: 'Mezuniyet sonrası global şirketlerde istihdam oranı' },
  { key: 'postGraduationWorkVisa', label: 'Mezuniyet Sonrası Çalışma İzni', desc: 'PSW (Post-Study Work) vizesi süresi ve yerleşim kolaylığı' },
  { key: 'distanceToFamily', label: 'Aileye Uzaklık / Ulaşım', desc: 'Türkiye’ye uçuş mesafesi ve doğrudan uçuş imkanları' },
  { key: 'safety', label: 'Güvenlik', desc: 'Ülke ve şehrin suç oranları, kamu güvenliği' },
  { key: 'otherFactor', label: 'Diğer Faktörler', desc: 'Toplumsal entegrasyon, vize kabul oranları vb.' }
];

export const CountryPreferencesView: React.FC<CountryPreferencesViewProps> = ({
  student,
  initialRecord,
  onRecordUpdated,
  showToast
}) => {
  const [formData, setFormData] = useState<CountryPreferenceRecord>(() => {
    if (initialRecord) return initialRecord;
    return {
      id: `country-${student.id}`,
      studentId: student.id,
      criteriaScores: { ...DEFAULT_PREFERENCE_SCORES },
      priorityCountries: ['Hollanda', 'Almanya'],
      alternativeCountries: ['İtalya', 'İngiltere'],
      studentNonNegotiables: '',
      parentNonNegotiables: '',
      budgetRange: '€15.000 - €25.000 / yıl',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  });

  const [priorityInput, setPriorityInput] = useState(
    (formData.priorityCountries || []).join(', ')
  );
  const [altInput, setAltInput] = useState(
    (formData.alternativeCountries || []).join(', ')
  );

  const handleScoreChange = (key: keyof PreferenceCriteriaScores, val: number) => {
    setFormData({
      ...formData,
      criteriaScores: {
        ...formData.criteriaScores,
        [key]: val
      }
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    const priorityList = priorityInput
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);
    const altList = altInput
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    const toSave: CountryPreferenceRecord = {
      ...formData,
      priorityCountries: priorityList,
      alternativeCountries: altList
    };

    try {
      saveCountryPreferences(toSave);
      showToast('Ülke ve üniversite tercih kriterleri kaydedildi!', 'success');
      onRecordUpdated();
    } catch (err) {
      console.error(err);
      showToast('Kaydetme hatası.', 'error');
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <Globe2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">
              5. Adım: Ülke ve Üniversite Tercih Kriterleri
            </h3>
            <p className="text-xs font-medium text-slate-500">
              15 temel kriter üzerinden öğrenci ve aile önceliklerinin derecelendirilmesi (1-5).
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-200 flex items-center gap-2 cursor-pointer transition-all shrink-0"
        >
          <Save className="w-4 h-4" /> Kriterleri Kaydet
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        
        {/* CRITERIA RATING 1-5 GRID */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Sliders className="w-5 h-5 text-blue-600" />
              <h4 className="text-sm font-black uppercase tracking-wide text-slate-900">
                Kriter Değerlendirme Tablosu (1 = Önemsiz, 5 = Vazgeçilmez)
              </h4>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CRITERIA_ITEMS.map(item => {
              const currentVal = formData.criteriaScores[item.key] || 3;
              return (
                <div
                  key={item.key}
                  className="bg-slate-50/70 p-4 rounded-2xl border border-slate-100 hover:border-slate-200 transition-colors flex flex-col justify-between"
                >
                  <div className="mb-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-slate-900">{item.label}</span>
                      <span className={`text-xs font-black px-2 py-0.5 rounded-md ${
                        currentVal >= 4 ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-700'
                      }`}>
                        {currentVal} / 5
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-1 line-clamp-2">{item.desc}</p>
                  </div>

                  <div className="flex items-center gap-1.5 justify-between pt-2 border-t border-slate-200/50">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => handleScoreChange(item.key, star)}
                        className={`flex-1 py-1.5 rounded-lg text-xs font-black transition-all cursor-pointer ${
                          star <= currentVal
                            ? 'bg-blue-600 text-white shadow-xs'
                            : 'bg-white text-slate-400 hover:bg-slate-100'
                        }`}
                      >
                        {star}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* OUTPUT: COUNTRIES & NON-NEGOTIABLES */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <Sparkles className="w-5 h-5 text-indigo-600" />
            <h4 className="text-sm font-black uppercase tracking-wide text-slate-900">
              Çıktı: Ülke Havuzu ve Kırmızı Çizgiler
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Öncelikli Ülkeler (Virgülle ayırarak yazın)
              </label>
              <input
                type="text"
                value={priorityInput}
                onChange={(e) => setPriorityInput(e.target.value)}
                placeholder="Örn: Hollanda, Almanya, İngiltere"
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Alternatif Ülkeler (Virgülle ayırarak yazın)
              </label>
              <input
                type="text"
                value={altInput}
                onChange={(e) => setAltInput(e.target.value)}
                placeholder="Örn: İtalya, Macaristan, Polonya, İrlanda"
                className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Öğrencinin Vazgeçilmez Kriterleri
              </label>
              <textarea
                rows={2}
                value={formData.studentNonNegotiables}
                onChange={(e) => setFormData({ ...formData, studentNonNegotiables: e.target.value })}
                placeholder="Örn: Eğitimin kesinlikle İngilizce olması, büyük şehirde staj imkanları, sosyal kampüs..."
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Ailenin Vazgeçilmez Kriterleri
              </label>
              <textarea
                rows={2}
                value={formData.parentNonNegotiables}
                onChange={(e) => setFormData({ ...formData, parentNonNegotiables: e.target.value })}
                placeholder="Örn: Yüksek güvenlik, doğrudan uçuş imkanı, yıllık bütçe sınırının aşılmaması..."
                className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Yıllık Bütçe Aralığı (Eğitim + Yaşam)
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={formData.budgetRange}
                  onChange={(e) => setFormData({ ...formData, budgetRange: e.target.value })}
                  placeholder="Örn: $25.000 - $35.000 / yıl veya €18.000 - €25.000 / yıl"
                  className="w-full text-xs font-bold p-3 pl-10 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
                />
                <DollarSign className="w-4 h-4 text-emerald-600 absolute left-3 top-3.5" />
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-3 border-t border-slate-100">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-200 flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" /> Kriterleri & Ülke Havuzunu Kaydet
            </button>
          </div>
        </div>

      </form>

    </div>
  );
};
