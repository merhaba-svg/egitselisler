import React, { useState } from 'react';
import { 
  Compass, 
  Sparkles, 
  Save, 
  Tag, 
  Lightbulb, 
  CheckCircle2, 
  Edit3,
  Heart,
  Target
} from 'lucide-react';
import { SelfDiscoveryRecord, CareerClusterCategory } from '../types';
import { ExtendedCoachingStudent } from '../../ogrenciKoclugu/types';
import { saveSelfDiscovery } from '../storage';

interface SelfDiscoveryViewProps {
  student: ExtendedCoachingStudent;
  initialRecord?: SelfDiscoveryRecord;
  onRecordUpdated: () => void;
  showToast: (msg: string, type?: 'success' | 'error') => void;
}

const CAREER_CLUSTERS: CareerClusterCategory[] = [
  'Sağlık',
  'Psikoloji',
  'Hukuk',
  'İletişim',
  'Medya',
  'Tasarım',
  'Mimarlık',
  'Mühendislik',
  'Bilgisayar / Teknoloji',
  'İşletme',
  'Ekonomi',
  'Sosyal Bilimler',
  'Sanat',
  'Diğer'
];

export const SelfDiscoveryView: React.FC<SelfDiscoveryViewProps> = ({
  student,
  initialRecord,
  onRecordUpdated,
  showToast
}) => {
  const [isEditing, setIsEditing] = useState(!initialRecord);

  const [formData, setFormData] = useState<SelfDiscoveryRecord>(() => {
    if (initialRecord) return initialRecord;
    return {
      id: `self-${student.id}`,
      studentId: student.id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),

      timeFliesActivities: '',
      friendsHelpTopics: '',
      workPreference: 'Fikirlerle',
      threeProudAchievements: '',
      strongestTraits: '',
      naturalSubjects: '',
      excitingResearchAreas: '',

      strengths: '',
      interests: '',
      skills: '',
      values: '',
      studentSelfDescription: '',
      coachNote: '',
      targetCareerClusters: []
    };
  });

  const toggleCluster = (cluster: CareerClusterCategory) => {
    const list = formData.targetCareerClusters || [];
    if (list.includes(cluster)) {
      setFormData({
        ...formData,
        targetCareerClusters: list.filter(c => c !== cluster)
      });
    } else {
      setFormData({
        ...formData,
        targetCareerClusters: [...list, cluster]
      });
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      saveSelfDiscovery(formData);
      showToast('Kendini Tanıma formu başarıyla kaydedildi!', 'success');
      setIsEditing(false);
      onRecordUpdated();
    } catch (err) {
      console.error(err);
      showToast('Kayıt sırasında hata oluştu.', 'error');
    }
  };

  const hasRecord = !!initialRecord && !initialRecord.deletedAt;

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">
              2. Adım: Kendini Tanıma ve Güçlü Yönler
            </h3>
            <p className="text-xs font-medium text-slate-500">
              Bilişsel akış, doğal yetenekler, değerler ve odaklanılacak meslek kümeleri.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {hasRecord && !isEditing ? (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="px-4 py-2.5 rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-100 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Edit3 className="w-4 h-4" /> Düzenle
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-xs shadow-md shadow-indigo-200 flex items-center gap-2 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4" /> Analizi Başlat
            </button>
          )}
        </div>
      </div>

      {isEditing ? (
        <form onSubmit={handleSave} className="space-y-8">
          
          {/* SORULAR */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <Lightbulb className="w-5 h-5 text-amber-500" />
              <h4 className="text-sm font-black uppercase tracking-wide text-slate-900">
                Kendini Tanıma Soruları
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Hangi işleri yaparken zamanın nasıl geçtiğini anlamıyorsun? (Akış Durumu)
                </label>
                <textarea
                  rows={2}
                  value={formData.timeFliesActivities}
                  onChange={(e) => setFormData({ ...formData, timeFliesActivities: e.target.value })}
                  placeholder="Örn: Yeni bir yazılım algoritması kurarken, 3D modelleme yaparken, tarihi bir olay üzerine araştırma yaparken..."
                  className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Hangi konularda arkadaşların senden yardım ister?
                </label>
                <textarea
                  rows={2}
                  value={formData.friendsHelpTopics}
                  onChange={(e) => setFormData({ ...formData, friendsHelpTopics: e.target.value })}
                  placeholder="Örn: Matematik problemlerini basitleştirme, sunum hazırlama, teknolojik ayarlar..."
                  className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Çalışma Tercihi (İnsanlar / Sayılar / Fikirler / Tasarım / Teknoloji)
                </label>
                <select
                  value={formData.workPreference}
                  onChange={(e) => setFormData({ ...formData, workPreference: e.target.value })}
                  className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden cursor-pointer"
                >
                  <option value="İnsanlarla">İnsanlarla (Empati, İletişim, Yönetim)</option>
                  <option value="Sayılarla">Sayılarla (Analiz, Finans, İstatistik)</option>
                  <option value="Fikirlerle">Fikirlerle (Kavramlar, Teori, Strateji)</option>
                  <option value="Tasarım / Yaratıcılık">Tasarım / Yaratıcılık (Görsel, Üretim)</option>
                  <option value="Teknolojiyle">Teknolojiyle (Kodlama, Sistemler, Donanım)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Hangi dersler sana daha doğal geliyor?
                </label>
                <input
                  type="text"
                  value={formData.naturalSubjects}
                  onChange={(e) => setFormData({ ...formData, naturalSubjects: e.target.value })}
                  placeholder="Örn: Fizik, Biyoloji, İngilizce..."
                  className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Başardığın ve gurur duyduğun üç şey nedir?
                </label>
                <textarea
                  rows={2}
                  value={formData.threeProudAchievements}
                  onChange={(e) => setFormData({ ...formData, threeProudAchievements: e.target.value })}
                  placeholder="1. Okul robotik takımında kaptanlık yapmak, 2. TÜBİTAK projesi üretmek, 3. İngilizce münazarada ödül almak..."
                  className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Hangi alanları araştırmak seni heyecanlandırıyor?
                </label>
                <input
                  type="text"
                  value={formData.excitingResearchAreas}
                  onChange={(e) => setFormData({ ...formData, excitingResearchAreas: e.target.value })}
                  placeholder="Örn: Yapay zeka etiği, yenilenebilir enerji sistemleri, uluslararası ekonomi politikası..."
                  className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
                />
              </div>
            </div>
          </div>

          {/* ANALİZ TABLOSU */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <Sparkles className="w-5 h-5 text-indigo-600" />
              <h4 className="text-sm font-black uppercase tracking-wide text-slate-900">
                Analiz Tablosu (Güçlü Yönler, İlgi, Beceriler, Değerler)
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Güçlü Yönler
                </label>
                <textarea
                  rows={2}
                  value={formData.strengths}
                  onChange={(e) => setFormData({ ...formData, strengths: e.target.value })}
                  placeholder="Örn: Analitik düşünme, hızlı öğrenme, kriz anında sakin kalabilme..."
                  className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  İlgi Alanları
                </label>
                <textarea
                  rows={2}
                  value={formData.interests}
                  onChange={(e) => setFormData({ ...formData, interests: e.target.value })}
                  placeholder="Örn: Yapay zeka, nörobilim, mimarlık, finansal piyasalar..."
                  className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Beceriler
                </label>
                <textarea
                  rows={2}
                  value={formData.skills}
                  onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                  placeholder="Örn: Python programlama, akademik İngilizce yazma, sunum yapma..."
                  className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Değerler
                </label>
                <textarea
                  rows={2}
                  value={formData.values}
                  onChange={(e) => setFormData({ ...formData, values: e.target.value })}
                  placeholder="Örn: Bağımsızlık, sürekli gelişim, adalet, toplumsal fayda, inovasyon..."
                  className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Öğrencinin Kendini Tanımlaması (Özet Profil)
                </label>
                <textarea
                  rows={2}
                  value={formData.studentSelfDescription}
                  onChange={(e) => setFormData({ ...formData, studentSelfDescription: e.target.value })}
                  placeholder="Öğrencinin kendi cümleleriyle özetlediği portresi..."
                  className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Koç Notu & Değerlendirmesi
                </label>
                <textarea
                  rows={2}
                  value={formData.coachNote}
                  onChange={(e) => setFormData({ ...formData, coachNote: e.target.value })}
                  placeholder="Öğrencinin öz farkındalık seviyesi, potansiyel kör noktaları..."
                  className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-hidden"
                />
              </div>
            </div>
          </div>

          {/* ÇIKTI: ARAŞTIRILACAK MESLEK KÜMELERİ */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <Target className="w-5 h-5 text-indigo-600" />
              <div>
                <h4 className="text-sm font-black uppercase tracking-wide text-slate-900">
                  Çıktı: Araştırılacak Meslek Kümeleri
                </h4>
                <p className="text-xs text-slate-500">
                  Öğrencinin profil ve yetenek analizine göre odaklanılacak kümeleri seçin.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {CAREER_CLUSTERS.map(cluster => {
                const isSelected = (formData.targetCareerClusters || []).includes(cluster);
                return (
                  <button
                    key={cluster}
                    type="button"
                    onClick={() => toggleCluster(cluster)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 scale-105'
                        : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                    <span>{cluster}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3">
            {hasRecord && (
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50 cursor-pointer"
              >
                Vazgeç
              </button>
            )}
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-200 flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" /> Kendini Tanıma Analizini Kaydet
            </button>
          </div>

        </form>
      ) : (
        /* READONLY DISPLAY */
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100">
              <span className="text-[10px] font-black uppercase tracking-wider text-indigo-600 block mb-1">Güçlü Yönler</span>
              <p className="text-xs font-bold text-slate-800">{formData.strengths || '—'}</p>
            </div>
            <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100">
              <span className="text-[10px] font-black uppercase tracking-wider text-blue-600 block mb-1">İlgi Alanları</span>
              <p className="text-xs font-bold text-slate-800">{formData.interests || '—'}</p>
            </div>
            <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100">
              <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 block mb-1">Beceriler</span>
              <p className="text-xs font-bold text-slate-800">{formData.skills || '—'}</p>
            </div>
            <div className="bg-purple-50/50 p-4 rounded-2xl border border-purple-100">
              <span className="text-[10px] font-black uppercase tracking-wider text-purple-600 block mb-1">Değerler</span>
              <p className="text-xs font-bold text-slate-800">{formData.values || '—'}</p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-3">
            <span className="text-xs font-black uppercase tracking-wider text-slate-700 block">
              Odaklanılan Meslek Kümeleri
            </span>
            <div className="flex flex-wrap gap-2">
              {(formData.targetCareerClusters || []).length === 0 ? (
                <span className="text-xs text-slate-400 font-medium">Henüz küme seçilmedi.</span>
              ) : (
                formData.targetCareerClusters.map(c => (
                  <span
                    key={c}
                    className="px-3 py-1 rounded-xl text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200"
                  >
                    {c}
                  </span>
                ))
              )}
            </div>
          </div>

          {formData.studentSelfDescription && (
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Öğrencinin Kendini Tanımlaması
              </span>
              <p className="text-xs text-slate-800 font-medium">{formData.studentSelfDescription}</p>
            </div>
          )}

          {formData.coachNote && (
            <div className="p-4 bg-amber-50/60 rounded-2xl border border-amber-100">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 block mb-1">
                Koç Notu
              </span>
              <p className="text-xs text-slate-800 font-medium">{formData.coachNote}</p>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
