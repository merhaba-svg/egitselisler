import React, { useState } from 'react';
import { 
  X, 
  UserPlus, 
  Check, 
  GraduationCap, 
  Sliders, 
  Sparkles, 
  HelpCircle,
  FileCheck2
} from 'lucide-react';
import { ExtendedCoachingStudent } from './types';
import { DEFAULT_12_WEEK_PROGRAM, DEFAULT_TIMELINE_STEPS } from './constants';

interface NewStudentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (newStudent: ExtendedCoachingStudent) => void;
}

export const NewStudentModal: React.FC<NewStudentModalProps> = ({
  isOpen,
  onClose,
  onSave
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // General fields
  const [studentName, setStudentName] = useState('');
  const [studentGrade, setStudentGrade] = useState('8. Sınıf (LGS)');
  const [studentSchool, setStudentSchool] = useState('');
  const [studentPhone, setStudentPhone] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [parentName, setParentName] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [interestedProgram, setInterestedProgram] = useState<'Öğrenci Koçluğu' | 'Hızlı Okuma' | 'Kariyer / Bölüm Seçimi' | 'Yurtdışı Eğitim' | 'Diğer'>('Öğrenci Koçluğu');
  const [assignedCoach, setAssignedCoach] = useState('Erdem Yuca (Akademi Koordinatörü)');

  // 12 Student Self-Assessment Questions
  const [q1, setQ1] = useState('');
  const [q2, setQ2] = useState('');
  const [q3, setQ3] = useState('');
  const [q4, setQ4] = useState('');
  const [q5, setQ5] = useState('');
  const [q6, setQ6] = useState('');
  const [q7, setQ7] = useState('');
  const [q8, setQ8] = useState('');
  const [q9, setQ9] = useState('');
  const [q10, setQ10] = useState('');
  const [q11, setQ11] = useState('');
  const [q12, setQ12] = useState('');

  // Coach 12 Area Evaluation Scores (1-10)
  const [coachScores, setCoachScores] = useState({
    ozDisiplin: 6,
    calismayaBaslama: 5,
    devamlilik: 5,
    planlama: 6,
    zamanYonetimi: 5,
    hedefNetligi: 7,
    motivasyon: 7,
    dikkat: 6,
    akademikFarkindalik: 7,
    sinavKaygisi: 5,
    ozguven: 6,
    sorumlulukAlma: 7
  });

  const [priorityArea, setPriorityArea] = useState('Öz Disiplin');
  const [coachInitialNote, setCoachInitialNote] = useState('');

  if (!isOpen) return null;

  const handleScoreChange = (field: keyof typeof coachScores, val: number) => {
    setCoachScores(prev => ({ ...prev, [field]: val }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim()) {
      alert('Lütfen öğrenci adını giriniz.');
      return;
    }

    const newStudent: ExtendedCoachingStudent = {
      id: `std-${Date.now()}`,
      studentName: studentName.trim(),
      studentGrade,
      studentSchool: studentSchool.trim(),
      studentPhone: studentPhone.trim(),
      studentEmail: studentEmail.trim(),
      parentName: parentName.trim(),
      parentPhone: parentPhone.trim(),
      coachingStartDate: new Date().toISOString().split('T')[0],
      programStatus: 'Aktif',
      interestedProgram,
      assignedCoach,
      thisWeekPriority: priorityArea,
      thisWeekFocus: `${priorityArea} ve Başlangıç Koçluk Adımı`,

      selfAssessment: {
        q1_changeWish: q1,
        q2_strongSubjects: q2,
        q3_hardSubjects: q3,
        q4_startStudyEase: q4,
        q5_doPlanning: q5,
        q6_planAdherence: q6,
        q7_attentionTrouble: q7,
        q8_procrastination: q8,
        q9_examAnxiety: q9,
        q10_topGoal: q10,
        q11_threeStrengths: q11,
        q12_coachingExpectation: q12
      },

      coachInitialEvaluation: {
        scores: coachScores,
        priorityDevelopmentArea: priorityArea,
        coachSummaryNote: coachInitialNote
      },

      developmentScores: [
        {
          id: `dev-${Date.now()}`,
          date: new Date().toISOString().split('T')[0],
          periodLabel: 'Başlangıç',
          scores: {
            ozDisiplin: coachScores.ozDisiplin,
            hedefBelirleme: coachScores.hedefNetligi,
            zamanYonetimi: coachScores.zamanYonetimi,
            motivasyon: coachScores.motivasyon,
            dikkat: coachScores.dikkat,
            ertelemeYonetimi: coachScores.calismayaBaslama,
            planlama: coachScores.planlama,
            sorumluluk: coachScores.sorumlulukAlma,
            ozguven: coachScores.ozguven,
            sinavYonetimi: coachScores.sinavKaygisi,
            akademikFarkindalik: coachScores.akademikFarkindalik,
            kendiniTanima: 6
          },
          note: 'Sisteme kayıt esnasında oluşturulan ilk başlangıç yetkinlik matrisi.'
        }
      ],

      twelveWeekProgram: DEFAULT_12_WEEK_PROGRAM,
      timelineSteps: DEFAULT_TIMELINE_STEPS,
      detailedSessions: [],
      detailedGoals: [],
      detailedTasks: [],
      weeklyPlanSlots: [],
      academicRecords: [],
      detailedExams: [],
      potentialDiscoveries: [],
      parentMeetings: [],
      parentReports: [],
      documents: [],
      privateCoachNotes: coachInitialNote ? [{
        id: `cn-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        title: 'İlk Koçluk Değerlendirmesi',
        content: coachInitialNote,
        importance: 'Yüksek'
      }] : [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    onSave(newStudent);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full border border-slate-200 shadow-2xl overflow-hidden my-8 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-200 bg-slate-900 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-600 flex items-center justify-center text-white font-black">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black tracking-tight">
                Yeni Öğrenci Kaydı & Başlangıç Değerlendirmesi
              </h3>
              <p className="text-xs text-slate-400 font-medium">
                Adım {step} / 3: {step === 1 ? 'Temel Bilgiler' : step === 2 ? 'Öğrenci 12 Soruluk Testi' : 'Koç 12 Yetkinlik Puanlaması'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Step Indicator */}
        <div className="bg-slate-100 px-6 py-2.5 flex items-center justify-between border-b border-slate-200 text-xs font-bold shrink-0">
          <button
            type="button"
            onClick={() => setStep(1)}
            className={`flex items-center gap-2 cursor-pointer ${step === 1 ? 'text-orange-600' : 'text-slate-500'}`}
          >
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 1 ? 'bg-orange-600 text-white' : 'bg-slate-300 text-slate-700'}`}>1</span>
            <span>Genel Bilgiler</span>
          </button>
          <span className="text-slate-300">➔</span>
          <button
            type="button"
            onClick={() => setStep(2)}
            className={`flex items-center gap-2 cursor-pointer ${step === 2 ? 'text-orange-600' : 'text-slate-500'}`}
          >
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 2 ? 'bg-orange-600 text-white' : 'bg-slate-300 text-slate-700'}`}>2</span>
            <span>12 Öğrenci Sorusu</span>
          </button>
          <span className="text-slate-300">➔</span>
          <button
            type="button"
            onClick={() => setStep(3)}
            className={`flex items-center gap-2 cursor-pointer ${step === 3 ? 'text-orange-600' : 'text-slate-500'}`}
          >
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 3 ? 'bg-orange-600 text-white' : 'bg-slate-300 text-slate-700'}`}>3</span>
            <span>Koç Değerlendirmesi</span>
          </button>
        </div>

        {/* Scrollable Form Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* STEP 1: General Info */}
          {step === 1 && (
            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Öğrenci Adı Soyadı *</label>
                  <input
                    type="text"
                    required
                    placeholder="Örn: Defne Yılmaz"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Sınıf / Hedef Seviye *</label>
                  <select
                    value={studentGrade}
                    onChange={(e) => setStudentGrade(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:border-orange-500 focus:outline-none font-semibold text-slate-800"
                  >
                    <option value="5. Sınıf">5. Sınıf</option>
                    <option value="6. Sınıf">6. Sınıf</option>
                    <option value="7. Sınıf">7. Sınıf</option>
                    <option value="8. Sınıf (LGS)">8. Sınıf (LGS)</option>
                    <option value="9. Sınıf">9. Sınıf</option>
                    <option value="10. Sınıf">10. Sınıf</option>
                    <option value="11. Sınıf (YKS Hazırlık)">11. Sınıf (YKS Hazırlık)</option>
                    <option value="12. Sınıf (YKS)">12. Sınıf (YKS)</option>
                    <option value="Mezun (YKS)">Mezun (YKS)</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Okulu</label>
                  <input
                    type="text"
                    placeholder="Örn: Kadıköy Anadolu Lisesi"
                    value={studentSchool}
                    onChange={(e) => setStudentSchool(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Öğrenci Telefonu</label>
                  <input
                    type="text"
                    placeholder="05XX XXX XX XX"
                    value={studentPhone}
                    onChange={(e) => setStudentPhone(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Veli Adı Soyadı</label>
                  <input
                    type="text"
                    placeholder="Örn: Ayşe Yılmaz"
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Veli Telefonu</label>
                  <input
                    type="text"
                    placeholder="05XX XXX XX XX"
                    value={parentPhone}
                    onChange={(e) => setParentPhone(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:border-orange-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">İlgilendiği Program</label>
                  <select
                    value={interestedProgram}
                    onChange={(e) => setInterestedProgram(e.target.value as any)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:border-orange-500 focus:outline-none font-semibold"
                  >
                    <option value="Öğrenci Koçluğu">Öğrenci Koçluğu (Bireysel Takip)</option>
                    <option value="Hızlı Okuma">Hızlı Okuma & Anlama (Fixoku)</option>
                    <option value="Kariyer / Bölüm Seçimi">BNO Kariyer & Meslek Keşfi</option>
                    <option value="Yurtdışı Eğitim">Yurtdışı Portfolyo & Başvuru</option>
                    <option value="Diğer">Diğer</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Atanan Öğrenci Koçu</label>
                  <input
                    type="text"
                    value={assignedCoach}
                    onChange={(e) => setAssignedCoach(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:border-orange-500 focus:outline-none font-medium"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: 12 Student Assessment Questions */}
          {step === 2 && (
            <div className="space-y-4 text-xs">
              <div className="bg-orange-50 p-3.5 rounded-2xl border border-orange-200 text-orange-900 leading-relaxed font-medium">
                Bu 12 soru, öğrencinin ders çalışma alışkanlıklarını, kaygı düzeyini ve beklentilerini objektif olarak haritalandırmak için ilk tanışma oturumunda sorulur.
              </div>

              <div className="space-y-3.5">
                <div>
                  <label className="font-bold text-slate-800 block mb-1">1. Bu yıl okul açısından en çok neyi değiştirmek istiyorsun?</label>
                  <textarea rows={2} value={q1} onChange={(e) => setQ1(e.target.value)} placeholder="Öğrencinin ifadesi..." className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-800 block mb-1">2. En güçlü olduğun dersler hangileri?</label>
                    <input type="text" value={q2} onChange={(e) => setQ2(e.target.value)} placeholder="Örn: Türkçe, Fen" className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl" />
                  </div>
                  <div>
                    <label className="font-bold text-slate-800 block mb-1">3. En çok zorlandığın dersler hangileri?</label>
                    <input type="text" value={q3} onChange={(e) => setQ3(e.target.value)} placeholder="Örn: Matematik (Yeni Nesil)" className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-800 block mb-1">4. Ders çalışmaya başlamak senin için ne kadar kolay?</label>
                    <input type="text" value={q4} onChange={(e) => setQ4(e.target.value)} placeholder="Örn: Masaya geçmekte çok zorlanıyorum" className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl" />
                  </div>
                  <div>
                    <label className="font-bold text-slate-800 block mb-1">5. Plan yapıyor musun?</label>
                    <input type="text" value={q5} onChange={(e) => setQ5(e.target.value)} placeholder="Örn: Yapıyorum ama 2 gün sonra bırakıyorum" className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-800 block mb-1">6. Yaptığın plana ne kadar uyuyorsun?</label>
                    <input type="text" value={q6} onChange={(e) => setQ6(e.target.value)} placeholder="Örn: %40-50 civarı" className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl" />
                  </div>
                  <div>
                    <label className="font-bold text-slate-800 block mb-1">7. Dikkatini toplamakta zorlanıyor musun?</label>
                    <input type="text" value={q7} onChange={(e) => setQ7(e.target.value)} placeholder="Örn: Telefon bildirimleri odağımı bozuyor" className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-800 block mb-1">8. Çalışmayı ertelediğin oluyor mu?</label>
                    <input type="text" value={q8} onChange={(e) => setQ8(e.target.value)} placeholder="Örn: Zorlandığım konularda çok erteliyorum" className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl" />
                  </div>
                  <div>
                    <label className="font-bold text-slate-800 block mb-1">9. Sınavlarda heyecan veya kaygı yaşıyor musun?</label>
                    <input type="text" value={q9} onChange={(e) => setQ9(e.target.value)} placeholder="Örn: İlk 10 dakika süre yetmeyecek korkusu" className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl" />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-800 block mb-1">10. Bu yıl ulaşmak istediğin en önemli hedef nedir?</label>
                  <input type="text" value={q10} onChange={(e) => setQ10(e.target.value)} placeholder="Örn: LGS'de Kabataş Erkek Lisesi kazanmak" className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-800 block mb-1">11. Kendinde güçlü gördüğün üç özellik nedir?</label>
                    <input type="text" value={q11} onChange={(e) => setQ11(e.target.value)} placeholder="Örn: Okuduğumu hızlı anlama, merak, dürüstlük" className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl" />
                  </div>
                  <div>
                    <label className="font-bold text-slate-800 block mb-1">12. Koçluk sürecinden ne bekliyorsun?</label>
                    <input type="text" value={q12} onChange={(e) => setQ12(e.target.value)} placeholder="Örn: Kendi sistemimi kurup ertelemeyi bırakmak" className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Coach 12 Area Evaluation Scores */}
          {step === 3 && (
            <div className="space-y-6 text-xs">
              <div className="bg-slate-900 text-white p-4 rounded-2xl">
                <h4 className="font-black text-sm mb-1 text-orange-400">
                  Koç Başlangıç Puanlaması (1 - 10 Arası)
                </h4>
                <p className="text-slate-300 text-xs">
                  İlk görüşme ve öğrenci beyanlarına dayanarak her yetkinliği 1 (en düşük) ile 10 (mükemmel) arasında puanlayın.
                </p>
              </div>

              {/* Sliders Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { key: 'ozDisiplin', label: 'Öz Disiplin' },
                  { key: 'calismayaBaslama', label: 'Çalışmaya Başlama' },
                  { key: 'devamlilik', label: 'Devamlılık' },
                  { key: 'planlama', label: 'Planlama' },
                  { key: 'zamanYonetimi', label: 'Zaman Yönetimi' },
                  { key: 'hedefNetligi', label: 'Hedef Netliği' },
                  { key: 'motivasyon', label: 'Motivasyon' },
                  { key: 'dikkat', label: 'Dikkat / Odaklanma' },
                  { key: 'akademikFarkindalik', label: 'Akademik Farkındalık' },
                  { key: 'sinavKaygisi', label: 'Sınav Yönetimi / Kaygı' },
                  { key: 'ozguven', label: 'Özgüven' },
                  { key: 'sorumlulukAlma', label: 'Sorumluluk Alma' },
                ].map(({ key, label }) => {
                  const val = coachScores[key as keyof typeof coachScores];
                  return (
                    <div key={key} className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-bold text-slate-800">{label}</span>
                        <span className="font-black text-orange-600 bg-orange-100 px-2 py-0.5 rounded-md text-xs">
                          {val} / 10
                        </span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={10}
                        value={val}
                        onChange={(e) => handleScoreChange(key as keyof typeof coachScores, parseInt(e.target.value))}
                        className="w-full accent-orange-600 cursor-pointer"
                      />
                    </div>
                  );
                })}
              </div>

              {/* Priority Area Selection & Summary Note */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="font-black text-slate-800 block mb-1.5 text-xs">
                    Öncelikli Gelişim Alanı (Odak Seçimi) *
                  </label>
                  <select
                    value={priorityArea}
                    onChange={(e) => setPriorityArea(e.target.value)}
                    className="w-full p-2.5 bg-orange-50 border border-orange-300 rounded-xl font-bold text-orange-900 focus:outline-none"
                  >
                    <option value="Öz Disiplin">Öz Disiplin</option>
                    <option value="Hedef Belirleme">Hedef Belirleme</option>
                    <option value="Zaman Yönetimi">Zaman Yönetimi</option>
                    <option value="Motivasyon">Motivasyon</option>
                    <option value="Dikkat / Odaklanma">Dikkat / Odaklanma</option>
                    <option value="Erteleme">Erteleme</option>
                    <option value="Sınav Kaygısı">Sınav Kaygısı</option>
                    <option value="Özgüven">Özgüven</option>
                    <option value="Akademik Takip">Akademik Takip</option>
                    <option value="Kendini Tanıma">Kendini Tanıma</option>
                    <option value="Diğer">Diğer</option>
                  </select>
                </div>

                <div>
                  <label className="font-black text-slate-800 block mb-1.5 text-xs">
                    Koçun İlk Değerlendirme Özeti
                  </label>
                  <textarea
                    rows={2}
                    value={coachInitialNote}
                    onChange={(e) => setCoachInitialNote(e.target.value)}
                    placeholder="Öğrenci hakkındaki ilk klinik koçluk gözlemleri..."
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer Navigation Controls */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between shrink-0">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((step - 1) as any)}
              className="px-4 py-2 bg-white border border-slate-300 hover:bg-slate-100 rounded-xl text-xs font-bold text-slate-700 cursor-pointer"
            >
              ← Geri
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-white border border-slate-300 hover:bg-slate-100 rounded-xl text-xs font-bold text-slate-700 cursor-pointer"
            >
              İptal
            </button>
          )}

          {step < 3 ? (
            <button
              type="button"
              onClick={() => {
                if (step === 1 && !studentName.trim()) {
                  alert('Lütfen öğrenci adını giriniz.');
                  return;
                }
                setStep((step + 1) as any);
              }}
              className="px-5 py-2 bg-slate-900 hover:bg-orange-600 text-white rounded-xl text-xs font-black shadow-xs cursor-pointer"
            >
              Devam Et →
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              className="px-6 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-black shadow-md shadow-orange-600/20 cursor-pointer flex items-center gap-1.5"
            >
              <Check className="w-4 h-4" />
              <span>Kaydı ve Başlangıç Değerlendirmesini Tamamla</span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
