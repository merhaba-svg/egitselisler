import React, { useState } from 'react';
import { 
  FileText, 
  User, 
  Globe2, 
  Sparkles, 
  Save, 
  Calendar, 
  Award, 
  Compass, 
  CheckCircle, 
  Trash2,
  Edit3
} from 'lucide-react';
import { InternationalStudentProfile } from '../types';
import { ExtendedCoachingStudent } from '../../ogrenciKoclugu/types';
import { saveInitialProfile } from '../storage';

interface InitialProfileViewProps {
  student: ExtendedCoachingStudent;
  initialProfile?: InternationalStudentProfile;
  onProfileUpdated: () => void;
  showToast: (msg: string, type?: 'success' | 'error') => void;
  onRequestDeleteConfirm: (title: string, itemName: string, onConfirm: () => void) => void;
}

export const InitialProfileView: React.FC<InitialProfileViewProps> = ({
  student,
  initialProfile,
  onProfileUpdated,
  showToast,
  onRequestDeleteConfirm
}) => {
  const [isEditing, setIsEditing] = useState(!initialProfile);

  // Form State initialized from existing or default values
  const [formData, setFormData] = useState<InternationalStudentProfile>(() => {
    if (initialProfile) return initialProfile;
    return {
      id: `prof-${student.id}`,
      studentId: student.id,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),

      studentName: student.studentName,
      date: new Date().toISOString().split('T')[0],
      grade: student.studentGrade || '10. Sınıf',
      school: student.studentSchool || '',
      coach: student.assignedCoach || 'Eğitsel İşler Koçu',
      applicationYear: '2027',

      threeWordsDescription: '',
      favoriteSubjects: '',
      challengingSubjects: '',
      outsideInterests: '',
      strongTraits: '',
      coachingExpectations: '',

      abroadStudyReason: '',
      targetCountriesAndCities: '',
      targetCareerOrMajor: '',
      decisionOwnershipScore: 8,
      parentExpectations: '',

      ratingGoalClarity: 7,
      ratingAcademicAwareness: 7,
      ratingSelfDiscipline: 6,
      ratingTimeManagement: 6,
      ratingMotivation: 8,
      ratingSelfAwareness: 7,
      ratingAbroadAwareness: 6,

      priorityGrowthArea: '',
      firstAcademicGoal: '',
      firstAbroadGoal: '',
      nextMeetingDate: '',
      coachNote: ''
    };
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.abroadStudyReason && !formData.threeWordsDescription) {
      showToast('Lütfen formdaki temel alanları doldurun.', 'error');
      return;
    }

    try {
      saveInitialProfile(formData);
      showToast('Başlangıç Profili başarıyla kaydedildi!', 'success');
      setIsEditing(false);
      onProfileUpdated();
    } catch (err) {
      console.error(err);
      showToast('Profil kaydedilirken hata oluştu.', 'error');
    }
  };

  const handleDelete = () => {
    onRequestDeleteConfirm(
      'Başlangıç Profilini Sil',
      `${student.studentName} - Başlangıç Profili`,
      () => {
        try {
          const cleared: InternationalStudentProfile = {
            ...formData,
            deletedAt: new Date().toISOString()
          };
          saveInitialProfile(cleared);
          showToast('Başlangıç profili silindi.', 'success');
          onProfileUpdated();
        } catch (err) {
          showToast('Silme işlemi başarısız.', 'error');
        }
      }
    );
  };

  const hasActiveProfile = initialProfile && !initialProfile.deletedAt;

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header bar with actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">
              1. Adım: İlk Görüşme ve Başlangıç Profili
            </h3>
            <p className="text-xs font-medium text-slate-500">
              Öğrencinin beklentileri, kişisel farkındalığı, yurt dışı hedefi ve koç değerlendirmesi.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {hasActiveProfile && !isEditing ? (
            <>
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="px-4 py-2.5 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Edit3 className="w-4 h-4" /> Profili Düzenle
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="p-2.5 rounded-xl text-rose-600 hover:bg-rose-50 font-bold text-xs transition-colors cursor-pointer"
                title="Profili Sil"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs shadow-md shadow-blue-200 flex items-center gap-2 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4" /> Başlangıç Profili Oluştur
            </button>
          )}
        </div>
      </div>

      {/* Form or Display View */}
      {isEditing ? (
        <form onSubmit={handleSave} className="space-y-8">
          
          {/* SECTION 1: TEMEL BİLGİLER */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <User className="w-5 h-5 text-blue-600" />
              <h4 className="text-sm font-black uppercase tracking-wide text-slate-900">
                Temel Öğrenci & Görüşme Bilgileri
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Öğrenci Adı</label>
                <input
                  type="text"
                  value={formData.studentName}
                  onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                  className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Tarih</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Sınıf</label>
                <select
                  value={formData.grade}
                  onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                  className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden cursor-pointer"
                >
                  <option value="10. Sınıf">10. Sınıf</option>
                  <option value="11. Sınıf">11. Sınıf</option>
                  <option value="12. Sınıf">12. Sınıf</option>
                  <option value="Mezun">Mezun</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Okul</label>
                <input
                  type="text"
                  value={formData.school}
                  onChange={(e) => setFormData({ ...formData, school: e.target.value })}
                  placeholder="Örn: Kadıköy Anadolu Lisesi"
                  className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Koç / Danışman</label>
                <input
                  type="text"
                  value={formData.coach}
                  onChange={(e) => setFormData({ ...formData, coach: e.target.value })}
                  className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Hedef Başvuru Yılı</label>
                <input
                  type="text"
                  value={formData.applicationYear}
                  onChange={(e) => setFormData({ ...formData, applicationYear: e.target.value })}
                  placeholder="Örn: 2027"
                  className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
                />
              </div>
            </div>
          </div>

          {/* SECTION 2: ÖĞRENCİYİ TANIMA */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <Sparkles className="w-5 h-5 text-indigo-600" />
              <h4 className="text-sm font-black uppercase tracking-wide text-slate-900">
                Öğrenciyi Tanıma
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Kendini üç kelimeyle nasıl anlatırsın?
                </label>
                <input
                  type="text"
                  value={formData.threeWordsDescription}
                  onChange={(e) => setFormData({ ...formData, threeWordsDescription: e.target.value })}
                  placeholder="Örn: Meraklı, disiplinli, çözüm odaklı"
                  className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Okulda en sevdiğin dersler hangileri?
                </label>
                <input
                  type="text"
                  value={formData.favoriteSubjects}
                  onChange={(e) => setFormData({ ...formData, favoriteSubjects: e.target.value })}
                  placeholder="Örn: Matematik, Fizik, Felsefe"
                  className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  En çok zorlandığın dersler hangileri?
                </label>
                <input
                  type="text"
                  value={formData.challengingSubjects}
                  onChange={(e) => setFormData({ ...formData, challengingSubjects: e.target.value })}
                  placeholder="Örn: Kimya, Tarih ezber konuları"
                  className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Okul dışında neler yapmayı seviyorsun?
                </label>
                <input
                  type="text"
                  value={formData.outsideInterests}
                  onChange={(e) => setFormData({ ...formData, outsideInterests: e.target.value })}
                  placeholder="Örn: Kodlama, basketbol, piyano, münazara"
                  className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Kendinde güçlü bulduğun özellikler neler?
                </label>
                <textarea
                  rows={2}
                  value={formData.strongTraits}
                  onChange={(e) => setFormData({ ...formData, strongTraits: e.target.value })}
                  placeholder="Örn: Hızlı öğrenme, problem çözme yeteneği, takım çalışması..."
                  className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Bu koçluk sürecinden ne bekliyorsun?
                </label>
                <textarea
                  rows={2}
                  value={formData.coachingExpectations}
                  onChange={(e) => setFormData({ ...formData, coachingExpectations: e.target.value })}
                  placeholder="Örn: Doğru ülke ve bölümü seçmek, başvurularımı stressiz ve vaktinde tamamlamak..."
                  className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
                />
              </div>
            </div>
          </div>

          {/* SECTION 3: YURT DIŞI HEDEFİ */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <Globe2 className="w-5 h-5 text-blue-600" />
              <h4 className="text-sm font-black uppercase tracking-wide text-slate-900">
                Yurt Dışı Hedefi
              </h4>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Yurt dışında okumak istemenin en önemli nedeni nedir?
                </label>
                <textarea
                  rows={2}
                  value={formData.abroadStudyReason}
                  onChange={(e) => setFormData({ ...formData, abroadStudyReason: e.target.value })}
                  placeholder="Örn: Küresel vizyon kazanmak, araştırma odaklı laboratuvarlarda çalışmak, bağımsız yaşam becerisi..."
                  className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Aklında ülke veya şehir var mı?
                  </label>
                  <input
                    type="text"
                    value={formData.targetCountriesAndCities}
                    onChange={(e) => setFormData({ ...formData, targetCountriesAndCities: e.target.value })}
                    placeholder="Örn: Hollanda, Almanya (Münih), İngiltere, İtalya"
                    className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Şu anda düşündüğün bölüm veya meslek alanı var mı?
                  </label>
                  <input
                    type="text"
                    value={formData.targetCareerOrMajor}
                    onChange={(e) => setFormData({ ...formData, targetCareerOrMajor: e.target.value })}
                    placeholder="Örn: Bilgisayar Mühendisliği, İşletme / Ekonomi, Biyomedikal"
                    className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-slate-700">
                    Bu karar ne kadar öğrenciye ait?
                  </label>
                  <span className="text-xs font-black text-blue-600">
                    {formData.decisionOwnershipScore} / 10
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={formData.decisionOwnershipScore}
                  onChange={(e) => setFormData({ ...formData, decisionOwnershipScore: Number(e.target.value) })}
                  className="w-full accent-blue-600 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-bold mt-1">
                  <span>1: Tamamen ailenin isteği</span>
                  <span>10: Tamamen öğrencinin kendi arzusu ve kararı</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Ailenin beklentisi nedir?
                </label>
                <textarea
                  rows={2}
                  value={formData.parentExpectations}
                  onChange={(e) => setFormData({ ...formData, parentExpectations: e.target.value })}
                  placeholder="Örn: Güvenli bir ülke olması, bütçe sınırları ($30.000), mezuniyet sonrası kariyer imkanları..."
                  className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
                />
              </div>
            </div>
          </div>

          {/* SECTION 4: KOÇ DEĞERLENDİRMESİ (1-10) */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <Award className="w-5 h-5 text-amber-500" />
              <h4 className="text-sm font-black uppercase tracking-wide text-slate-900">
                Koç Değerlendirmesi (1 - 10 Ölçeği)
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { key: 'ratingGoalClarity', label: 'Hedef Netliği' },
                { key: 'ratingAcademicAwareness', label: 'Akademik Farkındalık' },
                { key: 'ratingSelfDiscipline', label: 'Öz Disiplin' },
                { key: 'ratingTimeManagement', label: 'Zaman Yönetimi' },
                { key: 'ratingMotivation', label: 'Motivasyon' },
                { key: 'ratingSelfAwareness', label: 'Kendini Tanıma' },
                { key: 'ratingAbroadAwareness', label: 'Yurt Dışı Hazırlık Farkındalığı' }
              ].map(item => {
                const val = (formData as any)[item.key] || 5;
                return (
                  <div key={item.key} className="bg-slate-50/70 p-4 rounded-2xl border border-slate-100">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-bold text-slate-700">{item.label}</span>
                      <span className="text-xs font-black px-2 py-0.5 rounded-lg bg-blue-100 text-blue-800">
                        {val} / 10
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={10}
                      value={val}
                      onChange={(e) => setFormData({ ...formData, [item.key]: Number(e.target.value) })}
                      className="w-full accent-blue-600 cursor-pointer"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* SECTION 5: SONUÇ ALANLARI */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <FileText className="w-5 h-5 text-emerald-600" />
              <h4 className="text-sm font-black uppercase tracking-wide text-slate-900">
                Sonuç ve İlk Aksiyonlar
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Öncelikli Gelişim Alanı
                </label>
                <input
                  type="text"
                  value={formData.priorityGrowthArea}
                  onChange={(e) => setFormData({ ...formData, priorityGrowthArea: e.target.value })}
                  placeholder="Örn: İngilizce konuşma özgüveni ve haftalık çalışma rutini"
                  className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  İlk Akademik Hedef
                </label>
                <input
                  type="text"
                  value={formData.firstAcademicGoal}
                  onChange={(e) => setFormData({ ...formData, firstAcademicGoal: e.target.value })}
                  placeholder="Örn: 1. Dönem GPA'i 90 üzerine çıkarmak"
                  className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  İlk Yurt Dışı Hedefi
                </label>
                <input
                  type="text"
                  value={formData.firstAbroadGoal}
                  onChange={(e) => setFormData({ ...formData, firstAbroadGoal: e.target.value })}
                  placeholder="Örn: IELTS deneme sınavına girmek ve 3 ülke kriter listesi çıkarmak"
                  className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Bir Sonraki Görüşme Tarihi
                </label>
                <input
                  type="date"
                  value={formData.nextMeetingDate}
                  onChange={(e) => setFormData({ ...formData, nextMeetingDate: e.target.value })}
                  className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Koç Notu
                </label>
                <textarea
                  rows={3}
                  value={formData.coachNote}
                  onChange={(e) => setFormData({ ...formData, coachNote: e.target.value })}
                  placeholder="Görüşmeyle ilgili koçun genel gözlemleri, öğrencinin tutumu ve ailesel dinamikler..."
                  className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
              {hasActiveProfile && (
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-50 cursor-pointer"
                >
                  İptal
                </button>
              )}
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-200 flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" /> Başlangıç Profilini Kaydet
              </button>
            </div>

          </div>

        </form>
      ) : (
        /* READONLY DISPLAY CARD */
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Görüşme Tarihi: {formData.date}
                </span>
                <h4 className="text-lg font-black text-slate-900 mt-0.5">
                  Öğrenci Tanıma & Hedef Çerçevesi
                </h4>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-black bg-emerald-50 text-emerald-700 border border-emerald-200">
                Profil Tamamlandı
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="space-y-4">
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Kendini 3 Kelimeyle:</span>
                  <p className="text-sm font-bold text-slate-800">{formData.threeWordsDescription || '—'}</p>
                </div>

                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Sevilen Dersler:</span>
                  <p className="text-sm font-bold text-blue-900">{formData.favoriteSubjects || '—'}</p>
                </div>

                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Zorlanılan Dersler:</span>
                  <p className="text-sm font-medium text-slate-700">{formData.challengingSubjects || '—'}</p>
                </div>

                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Okul Dışı İlgi & Hobiler:</span>
                  <p className="text-sm font-medium text-slate-700">{formData.outsideInterests || '—'}</p>
                </div>

                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Güçlü Bulunan Özellikler:</span>
                  <p className="text-sm font-medium text-slate-700">{formData.strongTraits || '—'}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Yurt Dışında Okuma Nedeni:</span>
                  <p className="text-sm font-medium text-slate-800 bg-slate-50 p-3 rounded-xl border border-slate-100">
                    {formData.abroadStudyReason || '—'}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Hedef Ülke / Şehir:</span>
                    <p className="text-sm font-bold text-slate-900">{formData.targetCountriesAndCities || '—'}</p>
                  </div>
                  <div>
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Hedef Bölüm / Alan:</span>
                    <p className="text-sm font-bold text-indigo-700">{formData.targetCareerOrMajor || '—'}</p>
                  </div>
                </div>

                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Karar Öğrenciye Aitlik Oranı:</span>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600 rounded-full" style={{ width: `${formData.decisionOwnershipScore * 10}%` }} />
                    </div>
                    <span className="text-xs font-black text-blue-700">{formData.decisionOwnershipScore} / 10</span>
                  </div>
                </div>

                <div>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Ailenin Beklentisi:</span>
                  <p className="text-sm font-medium text-slate-700">{formData.parentExpectations || '—'}</p>
                </div>
              </div>

            </div>

            {/* Coach 7 Scales Radar / Bar representation */}
            <div className="pt-6 border-t border-slate-100">
              <h5 className="text-xs font-black uppercase tracking-wider text-slate-700 mb-4">
                Koç Değerlendirme Puanları
              </h5>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                {[
                  { label: 'Hedef Netliği', val: formData.ratingGoalClarity },
                  { label: 'Akademik Farkındalık', val: formData.ratingAcademicAwareness },
                  { label: 'Öz Disiplin', val: formData.ratingSelfDiscipline },
                  { label: 'Zaman Yönetimi', val: formData.ratingTimeManagement },
                  { label: 'Motivasyon', val: formData.ratingMotivation },
                  { label: 'Kendini Tanıma', val: formData.ratingSelfAwareness },
                  { label: 'Yurt Dışı Bilinci', val: formData.ratingAbroadAwareness }
                ].map(item => (
                  <div key={item.label} className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-center">
                    <div className="text-lg font-black text-blue-600">{item.val}</div>
                    <span className="text-[10px] font-bold text-slate-500 leading-tight block mt-0.5">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Targets */}
            <div className="pt-6 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-blue-50/60 p-4 rounded-2xl border border-blue-100">
                <span className="text-[10px] font-black uppercase tracking-wider text-blue-600 block mb-1">
                  Öncelikli Gelişim Alanı
                </span>
                <p className="text-xs font-bold text-slate-800">{formData.priorityGrowthArea || '—'}</p>
              </div>

              <div className="bg-indigo-50/60 p-4 rounded-2xl border border-indigo-100">
                <span className="text-[10px] font-black uppercase tracking-wider text-indigo-600 block mb-1">
                  İlk Akademik Hedef
                </span>
                <p className="text-xs font-bold text-slate-800">{formData.firstAcademicGoal || '—'}</p>
              </div>

              <div className="bg-purple-50/60 p-4 rounded-2xl border border-purple-100">
                <span className="text-[10px] font-black uppercase tracking-wider text-purple-600 block mb-1">
                  İlk Yurt Dışı Hedefi
                </span>
                <p className="text-xs font-bold text-slate-800">{formData.firstAbroadGoal || '—'}</p>
              </div>
            </div>

            {formData.coachNote && (
              <div className="p-4 bg-amber-50/60 rounded-2xl border border-amber-100">
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 block mb-1">
                  Koç Notu
                </span>
                <p className="text-xs text-slate-700 leading-relaxed font-medium">{formData.coachNote}</p>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
