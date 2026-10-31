import React, { useState } from 'react';
import { 
  Sparkles, 
  Lightbulb, 
  Compass, 
  Heart, 
  Zap, 
  Brain, 
  Save, 
  Check, 
  Target
} from 'lucide-react';
import { ExtendedCoachingStudent } from './types';

interface PotentialDiscoveryViewProps {
  students?: ExtendedCoachingStudent[];
  selectedStudentId: string | null;
  onSelectStudent: (id: string) => void;
  onUpdateStudent: (updatedStudent: ExtendedCoachingStudent) => void;
}

export const PotentialDiscoveryView: React.FC<PotentialDiscoveryViewProps> = ({
  students = [],
  selectedStudentId,
  onSelectStudent,
  onUpdateStudent
}) => {
  const safeStudents = students || [];
  const activeStudents = safeStudents.filter(s => !s.isArchived);
  const currentStudent = selectedStudentId 
    ? safeStudents.find(s => s.id === selectedStudentId) 
    : activeStudents[0];

  const [savedSuccess, setSavedSuccess] = useState(false);

  // Editable Form states
  const [learningStyle, setLearningStyle] = useState(currentStudent?.learningStyle || 'Görsel');
  const [motivationSource, setMotivationSource] = useState(currentStudent?.motivationSource || 'İçsel Motivasyon');
  const [strengths, setStrengths] = useState(currentStudent?.strengths || '');
  const [growthAreas, setGrowthAreas] = useState(currentStudent?.growthAreas || '');
  const [interestsAndHobbies, setInterestsAndHobbies] = useState(currentStudent?.interestsAndHobbies || '');
  const [attentionDistractors, setAttentionDistractors] = useState(currentStudent?.attentionDistractors || '');
  const [targetSchoolOrDepartment, setTargetSchoolOrDepartment] = useState(currentStudent?.targetSchoolOrDepartment || '');

  // Keep synced when student changes
  React.useEffect(() => {
    if (currentStudent) {
      setLearningStyle(currentStudent.learningStyle || 'Görsel');
      setMotivationSource(currentStudent.motivationSource || 'İçsel Motivasyon');
      setStrengths(currentStudent.strengths || '');
      setGrowthAreas(currentStudent.growthAreas || '');
      setInterestsAndHobbies(currentStudent.interestsAndHobbies || '');
      setAttentionDistractors(currentStudent.attentionDistractors || '');
      setTargetSchoolOrDepartment(currentStudent.targetSchoolOrDepartment || '');
    }
  }, [currentStudent?.id]);

  if (!currentStudent) {
    return (
      <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-500">
        Henüz aktif öğrenci bulunmuyor.
      </div>
    );
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    const updated: ExtendedCoachingStudent = {
      ...currentStudent,
      learningStyle,
      motivationSource,
      strengths,
      growthAreas,
      interestsAndHobbies,
      attentionDistractors,
      targetSchoolOrDepartment,
      updatedAt: new Date().toISOString()
    };

    onUpdateStudent(updated);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div id="potential-discovery-view" className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Compass className="w-5 h-5 text-orange-600" />
            <h2 className="text-lg font-black text-slate-900 tracking-tight">
              Potansiyel & Güçlü Yönler Keşif Haritası
            </h2>
          </div>
          <p className="text-xs text-slate-500 font-medium">
            Öğrencinin mizacını, öğrenme stilini, içsel motivasyon kaynaklarını ve dikkat dinamiklerini analiz edin.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <select
            value={currentStudent.id}
            onChange={(e) => onSelectStudent(e.target.value)}
            className="p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
          >
            {activeStudents.map(s => (
              <option key={s.id} value={s.id}>
                {s.studentName} ({s.studentGrade})
              </option>
            ))}
          </select>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* Core Discovery Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          
          {/* Card 1: Öğrenme Stili & Mizaç */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-6 space-y-4">
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
              <div className="w-8 h-8 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center">
                <Brain className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-black text-slate-900">
                Öğrenme Stili & Bilişsel Tercihler
              </h3>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Baskın Öğrenme Stili</label>
                <div className="grid grid-cols-2 gap-2">
                  {['Görsel', 'İşitsel', 'Kinestetik / Yaparak', 'Hibrit'].map((style) => (
                    <button
                      key={style}
                      type="button"
                      onClick={() => setLearningStyle(style)}
                      className={`p-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                        learningStyle === style 
                          ? 'bg-orange-600 text-white border-orange-600 shadow-xs' 
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Birincil Motivasyon Kaynağı</label>
                <select
                  value={motivationSource}
                  onChange={(e) => setMotivationSource(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-800"
                >
                  <option value="İçsel Motivasyon (Merak & Bilme İsteği)">İçsel Motivasyon (Merak & Bilme İsteği)</option>
                  <option value="Başarma & Yetkinlik Hissi">Başarma & Yetkinlik Hissi</option>
                  <option value="Hedef Odaklılık (Lise / Üniversite Hayali)">Hedef Odaklılık (Lise / Üniversite Hayali)</option>
                  <option value="Rekabet & Sıralama Hırsı">Rekabet & Sıralama Hırsı</option>
                  <option value="Takdir Edilme & Sosyal Onay">Takdir Edilme & Sosyal Onay</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Hedef Okul / Bölüm / Meslek Vizyonu</label>
                <input
                  type="text"
                  placeholder="Örn: Galatasaray Lisesi / Bilgisayar Mühendisliği"
                  value={targetSchoolOrDepartment}
                  onChange={(e) => setTargetSchoolOrDepartment(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold text-slate-900"
                />
              </div>
            </div>
          </div>

          {/* Card 2: Güçlü Yönler & Gelişim Alanları */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-6 space-y-4">
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
              <div className="w-8 h-8 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center">
                <Lightbulb className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-black text-slate-900">
                Güçlü Yönler & Gelişim Alanları
              </h3>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Öğrencinin En Güçlü Yönleri (Karakter & Akademik)
                </label>
                <textarea
                  rows={3}
                  placeholder="Örn: Hızlı kavrama, yüksek merak, analitik soru çözümü, baskı altında sakin kalabilme..."
                  value={strengths}
                  onChange={(e) => setStrengths(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Gelişime Açık Alanlar & Zorlandığı Noktalar
                </label>
                <textarea
                  rows={3}
                  placeholder="Örn: Derse başlamayı erteleme, süre yönetimi, dikkatin çabuk dağılması..."
                  value={growthAreas}
                  onChange={(e) => setGrowthAreas(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
            </div>
          </div>

          {/* Card 3: İlgi Alanları & Hobiler */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-6 space-y-4">
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
              <div className="w-8 h-8 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center">
                <Heart className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-black text-slate-900">
                İlgi Alanları & Enerji Kaynakları
              </h3>
            </div>

            <div className="space-y-2 text-xs">
              <label className="font-bold text-slate-700 block">
                Öğrenciyi Ders Dışında Heyecanlandıran Şeyler
              </label>
              <textarea
                rows={3}
                placeholder="Örn: Basketbol, satranç, yazılım kodlama, piyano çalmak, astronomi belgeselleri..."
                value={interestsAndHobbies}
                onChange={(e) => setInterestsAndHobbies(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
              />
              <p className="text-[11px] text-slate-400 font-medium">
                Koçluk görüşmelerinde analoji kurmak ve motivasyon düşüşlerinde köprü oluşturmak için kullanılır.
              </p>
            </div>
          </div>

          {/* Card 4: Dikkat Dağıtıcılar & Engeller */}
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-6 space-y-4">
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
              <div className="w-8 h-8 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center">
                <Zap className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-black text-slate-900">
                Dikkat Dağıtıcılar & Çeldiriciler
              </h3>
            </div>

            <div className="space-y-2 text-xs">
              <label className="font-bold text-slate-700 block">
                Odaklanmayı Bozan ve Ertelemeye Yol Açan Tetikleyiciler
              </label>
              <textarea
                rows={3}
                placeholder="Örn: Telefon bildirimleri, çalışma masasının dağınıklığı, aynı anda birden fazla derse başlamak..."
                value={attentionDistractors}
                onChange={(e) => setAttentionDistractors(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl"
              />
              <p className="text-[11px] text-slate-400 font-medium">
                Bu faktörleri bilerek "Çalışma Alanı Hijyeni" ve "Dikkati Koruma Protokolü" oluşturulur.
              </p>
            </div>
          </div>

        </div>

        {/* Action Save Bar */}
        <div className="flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-xs text-slate-500 font-medium">
            Öğrenci profili güncellendiğinde tüm raporlar ve koçluk notları otomatik olarak bu verilerle uyumlanır.
          </span>

          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-2.5 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-black shadow-xs cursor-pointer transition-all"
          >
            {savedSuccess ? <Check className="w-4 h-4 text-white" /> : <Save className="w-4 h-4" />}
            <span>{savedSuccess ? 'Başarıyla Kaydedildi!' : 'Potansiyel Profilini Kaydet'}</span>
          </button>
        </div>

      </form>

    </div>
  );
};
