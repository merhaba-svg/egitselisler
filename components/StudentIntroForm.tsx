
import React, { useState, useEffect, useRef } from 'react';
import { 
  ClipboardList, Target, BarChart3, FileText, Send, Plus, 
  CheckCircle2, AlertCircle, TrendingUp, Brain, MessageSquare,
  School, GraduationCap, Briefcase, Heart, Users, Star, Zap, 
  Sparkles, Save, ChevronRight, ChevronLeft, Loader2
} from 'lucide-react';
import { IntroForm, Student } from '../types';

interface StudentIntroFormProps {
  student: Student;
  onSave: (data: IntroForm, isDraft: boolean) => void;
  initialData?: Partial<IntroForm>;
}

const StudentIntroForm: React.FC<StudentIntroFormProps> = ({ student, onSave, initialData }) => {
  const [step, setStep] = useState(initialData?.status === 'draft' && initialData?.currentStep ? (initialData.currentStep as number) : 1);
  const [formData, setFormData] = useState<Partial<IntroForm>>(initialData || {});
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<string | null>(null);
  const [showSaveMessage, setShowSaveMessage] = useState(false);
  const autoSaveTimerRef = useRef<NodeJS.Timeout | null>(null);

  const totalSteps = 8;

  // Auto-save logic
  useEffect(() => {
    if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current);
    
    autoSaveTimerRef.current = setTimeout(() => {
      saveDraft(false); // Silent save
    }, 30000); // 30 seconds

    return () => {
      if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current);
    };
  }, [formData, step]);

  const saveDraft = (showMessage = true) => {
    if (showMessage) setIsSaving(true);
    
    const draftData: IntroForm = {
      ...formData,
      status: 'draft',
      currentStep: step,
      updatedAt: new Date().toISOString(),
    } as IntroForm;
    
    onSave(draftData, true);
    
    const now = new Date();
    setLastSaved(now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }));
    
    if (showMessage) {
      setTimeout(() => {
        setIsSaving(false);
        setShowSaveMessage(true);
        setTimeout(() => setShowSaveMessage(false), 3000);
      }, 600);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (factor: string, checked: boolean) => {
    const currentFactors = formData.distractionFactors || [];
    if (checked) {
      setFormData(prev => ({ ...prev, distractionFactors: [...currentFactors, factor] }));
    } else {
      setFormData(prev => ({ ...prev, distractionFactors: currentFactors.filter(f => f !== factor) }));
    }
  };

  const handleNext = () => {
    const form = document.querySelector('form');
    if (form?.checkValidity()) {
      if (step < totalSteps) {
        setStep(step + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      form?.reportValidity();
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(step - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = (e: React.FormEvent, isDraft = false) => {
    e.preventDefault();
    const finalData: IntroForm = {
      ...formData,
      status: isDraft ? 'draft' : 'completed',
      currentStep: step,
      updatedAt: new Date().toISOString(),
    } as IntroForm;
    onSave(finalData, isDraft);
  };

  const getSectionTitle = () => {
    switch(step) {
      case 1: return "Kişisel Bilgiler";
      case 2: return "Aile Bilgileri";
      case 3: return "Kendini Tanıma";
      case 4: return "Akademik Durum";
      case 5: return "Hedef ve Kariyer";
      case 6: return "Zaman Yönetimi";
      case 7: return "Motivasyon ve Duygusal Durum";
      case 8: return "Aile ve Sosyal Çevre";
      default: return "";
    }
  };

  const getSectionDescription = () => {
    switch(step) {
      case 1: return "Kişisel bilgilerinle başlayalım.";
      case 2: return "Ailen hakkında biraz bilgi alalım.";
      case 3: return "Biraz da senin bakış açınla seni tanıyalım.";
      case 4: return "Eğitim hayatına dair gözlemlerini paylaşır mısın?";
      case 5: return "Geleceğine dair hayallerini merak ediyoruz.";
      case 6: return "Bir gününü nasıl yönettiğini anlayalım.";
      case 7: return "Nasıl hissediyorsun ve seni ne heyecanlandırıyor?";
      case 8: return "Çevrenin senin üzerindeki etkilerini konuşalım.";
      default: return "";
    }
  };

  const renderStepFields = () => {
    switch(step) {
      case 1:
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-full">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Ad Soyad</label>
              <input 
                name="fullName" 
                defaultValue={formData.fullName || student.studentName} 
                onChange={handleInputChange}
                required 
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-purple transition-all" 
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Yaş</label>
              <input 
                type="number" 
                name="age" 
                defaultValue={formData.age || student.studentAge} 
                onChange={handleInputChange}
                required 
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-purple transition-all" 
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Sınıf</label>
              <select 
                name="grade" 
                defaultValue={formData.grade || student.studentGrade} 
                onChange={handleInputChange}
                required 
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-purple transition-all appearance-none"
              >
                <option value="">Seçiniz</option>
                {['5. sınıf', '6. sınıf', '7. sınıf', '8. sınıf', '9. sınıf', '10. sınıf', '11. sınıf', '12. sınıf', 'Mezun'].map(g => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Okul</label>
              <input 
                name="school" 
                defaultValue={formData.school || student.studentSchool} 
                onChange={handleInputChange}
                required 
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-purple transition-all" 
              />
            </div>
            <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Görüşme Tarihi</label>
                <input 
                  type="date" 
                  name="meetingDate" 
                  defaultValue={formData.meetingDate || new Date().toISOString().split('T')[0]} 
                  onChange={handleInputChange}
                  required 
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-purple transition-all" 
                />
              </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Telefon</label>
              <input 
                name="phone" 
                defaultValue={formData.phone || student.studentPhone} 
                onChange={handleInputChange}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-purple transition-all" 
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">E-posta</label>
              <input 
                type="email" 
                name="email" 
                defaultValue={formData.email || student.studentEmail} 
                onChange={handleInputChange}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-purple transition-all" 
              />
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <div className="bg-brand-purple/5 p-6 rounded-3xl border border-brand-purple/10 mb-6">
              <h5 className="text-xs font-black text-brand-purple uppercase tracking-widest mb-4 flex items-center gap-2">
                <Users className="w-4 h-4" /> Veli İletişim Bilgileri
              </h5>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Veli Ad Soyad</label>
                  <input 
                    name="parentName" 
                    defaultValue={formData.parentName || student.parentName} 
                    onChange={handleInputChange}
                    className="w-full bg-white border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-purple transition-all" 
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Veli Telefon</label>
                  <input 
                    name="parentPhone" 
                    defaultValue={formData.parentPhone || student.parentPhone} 
                    onChange={handleInputChange}
                    className="w-full bg-white border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-purple transition-all" 
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Veli E-posta</label>
                  <input 
                    type="email"
                    name="parentEmail" 
                    defaultValue={formData.parentEmail || student.parentEmail} 
                    onChange={handleInputChange}
                    className="w-full bg-white border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-purple transition-all" 
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Anne Mesleği</label>
                <input 
                  name="motherJob" 
                  defaultValue={formData.motherJob} 
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-purple transition-all" 
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Baba Mesleği</label>
                <input 
                  name="fatherJob" 
                  defaultValue={formData.fatherJob} 
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-purple transition-all" 
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Kardeş Sayısı</label>
                <input 
                  name="siblingCount" 
                  defaultValue={formData.siblingCount} 
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-purple transition-all" 
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Kardeş(ler) Eğitim Durumu</label>
                <input 
                  name="siblingEduStatus" 
                  defaultValue={formData.siblingEduStatus} 
                  onChange={handleInputChange}
                  placeholder="Örn: 1 Kardeş/Üniversite"
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-purple transition-all" 
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Aile içinde okulla ilgili konularda kiminle daha çok iletişim kuruyorsun?</label>
              <input 
                name="primaryCommunicationPerson" 
                defaultValue={formData.primaryCommunicationPerson} 
                onChange={handleInputChange}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-purple transition-all" 
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Ailenin senin meslek seçimindeki tutumu nasıl?</label>
              <textarea 
                name="familyProfessionAttitude" 
                defaultValue={formData.familyProfessionAttitude} 
                onChange={handleInputChange}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-purple transition-all min-h-[80px]" 
              />
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Kendini 3 kelime ile anlatır mısın?</label>
              <input 
                name="selfDescriptionThreeWords" 
                defaultValue={formData.selfDescriptionThreeWords} 
                onChange={handleInputChange}
                required 
                placeholder="Örn: Meraklı, Azimli, Sosyal"
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-orange transition-all" 
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Kendinde en sevdiğin özellik nedir?</label>
              <textarea 
                name="favoritePersonalFeature" 
                defaultValue={formData.favoritePersonalFeature} 
                onChange={handleInputChange}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-orange transition-all min-h-[100px]" 
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Kendinde geliştirmek istediğin yön nedir?</label>
              <textarea 
                name="developmentArea" 
                defaultValue={formData.developmentArea} 
                onChange={handleInputChange}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-orange transition-all min-h-[100px]" 
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Arkadaşların seni nasıl tanımlar?</label>
              <textarea 
                name="friendsDescription" 
                defaultValue={formData.friendsDescription} 
                onChange={handleInputChange}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-orange transition-all min-h-[100px]" 
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Seni mutlu eden şeyler nelerdir?</label>
              <textarea 
                name="happinessSources" 
                defaultValue={formData.happinessSources} 
                onChange={handleInputChange}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-orange transition-all min-h-[100px]" 
              />
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">En sevdiğin ders hangisi?</label>
                <input 
                  name="favoriteLesson" 
                  defaultValue={formData.favoriteLesson} 
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-purple transition-all" 
                />
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">En zorlandığın ders hangisi?</label>
                <input 
                  name="difficultLesson" 
                  defaultValue={formData.difficultLesson} 
                  onChange={handleInputChange}
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-purple transition-all" 
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">Ders çalışırken dikkatini en çok ne dağıtıyor?</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {['Telefon', 'Sosyal medya', 'Oyun', 'Motivasyon eksikliği', 'Plansızlık', 'Gürültü', 'Diğer'].map(factor => (
                  <label key={factor} className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100 cursor-pointer hover:border-brand-orange transition-all">
                    <input 
                      type="checkbox" 
                      checked={formData.distractionFactors?.includes(factor)} 
                      onChange={(e) => handleCheckboxChange(factor, e.target.checked)}
                      className="w-5 h-5 accent-brand-orange" 
                    />
                    <span className="text-[10px] font-black text-slate-700 uppercase tracking-tight">{factor}</span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">Kendini başarılı buluyor musun?</label>
              <div className="flex gap-4">
                {['Evet', 'Kısmen', 'Hayır'].map(val => (
                  <label key={val} className="flex-1 flex items-center justify-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100 cursor-pointer hover:border-brand-purple transition-all group">
                    <input 
                      type="radio" 
                      name="successSelfEvaluation" 
                      value={val} 
                      checked={formData.successSelfEvaluation === val} 
                      onChange={handleInputChange}
                      className="w-5 h-5 accent-brand-purple" 
                    />
                    <span className="text-[10px] font-black uppercase tracking-widest group-hover:text-brand-purple">{val}</span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Neden?</label>
              <textarea 
                name="successReason" 
                defaultValue={formData.successReason} 
                onChange={handleInputChange}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-purple transition-all min-h-[100px]" 
              />
            </div>
          </div>
        );
      case 5:
        return (
          <div className="space-y-6">
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Büyüyünce ne olmak istiyorsun?</label>
              <textarea 
                name="futureProfession" 
                defaultValue={formData.futureProfession} 
                onChange={handleInputChange}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-purple transition-all min-h-[100px]" 
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Hangi meslekler ilgini çekiyor?</label>
              <textarea 
                name="interestedProfessions" 
                defaultValue={formData.interestedProfessions} 
                onChange={handleInputChange}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-purple transition-all min-h-[100px]" 
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Hayalindeki yaşam nasıl?</label>
              <textarea 
                name="dreamLife" 
                defaultValue={formData.dreamLife} 
                onChange={handleInputChange}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-purple transition-all min-h-[120px]" 
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">Bu hedef gerçekten senin hedefin mi?</label>
              <div className="flex gap-4">
                {['Evet', 'Emin değilim', 'Hayır'].map(val => (
                  <label key={val} className="flex-1 flex items-center justify-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100 cursor-pointer hover:border-brand-orange transition-all group">
                    <input 
                      type="radio" 
                      name="personalGoalCheck" 
                      value={val} 
                      checked={formData.personalGoalCheck === val} 
                      onChange={handleInputChange}
                      className="w-5 h-5 accent-brand-orange" 
                    />
                    <span className="text-[10px] font-black uppercase tracking-widest group-hover:text-brand-orange">{val}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        );
      case 6:
        return (
          <div className="space-y-8">
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">Günlük telefon kullanım süren nedir?</label>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {['1–2 saat', '3–4 saat', '5–6 saat', '6+ saat'].map(val => (
                  <label key={val} className="flex flex-col items-center gap-3 p-6 bg-slate-50 rounded-3xl border border-slate-100 cursor-pointer hover:border-brand-orange transition-all group">
                    <input 
                      type="radio" 
                      name="dailyPhoneUsage" 
                      value={val} 
                      checked={formData.dailyPhoneUsage === val} 
                      onChange={handleInputChange}
                      className="w-6 h-6 accent-brand-orange" 
                    />
                    <span className="text-[10px] font-black uppercase tracking-widest text-center group-hover:text-brand-orange">{val}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">Plan yapıyor musun?</label>
                <div className="space-y-3">
                  {['Düzenli', 'Bazen', 'Hayır'].map(val => (
                    <label key={val} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 cursor-pointer hover:border-brand-purple transition-all group">
                      <input 
                        type="radio" 
                        name="planningHabit" 
                        value={val} 
                        checked={formData.planningHabit === val} 
                        onChange={handleInputChange}
                        className="w-6 h-6 accent-brand-purple" 
                      />
                      <span className="text-[10px] font-black uppercase tracking-widest group-hover:text-brand-purple">{val}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">Erteleme alışkanlığın var mı?</label>
                <div className="space-y-3">
                  {['Evet', 'Bazen', 'Hayır'].map(val => (
                    <label key={val} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 cursor-pointer hover:border-brand-orange transition-all group">
                      <input 
                        type="radio" 
                        name="procrastinationHabit" 
                        value={val} 
                        checked={formData.procrastinationHabit === val} 
                        onChange={handleInputChange}
                        className="w-6 h-6 accent-brand-orange" 
                      />
                      <span className="text-[10px] font-black uppercase tracking-widest group-hover:text-brand-orange">{val}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      case 7:
        return (
          <div className="space-y-6">
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Seni en çok motive eden şey nedir?</label>
              <textarea 
                name="motivationSource" 
                defaultValue={formData.motivationSource} 
                onChange={handleInputChange}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-purple transition-all min-h-[120px]" 
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">Başarısız olmaktan korkuyor musun?</label>
              <div className="flex gap-4">
                {['Evet', 'Bazen', 'Hayır'].map(val => (
                  <label key={val} className="flex-1 flex items-center justify-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100 cursor-pointer hover:border-brand-orange transition-all group">
                    <input 
                      type="radio" 
                      name="fearOfFailure" 
                      value={val} 
                      checked={formData.fearOfFailure === val} 
                      onChange={handleInputChange}
                      className="w-5 h-5 accent-brand-orange" 
                    />
                    <span className="text-[10px] font-black uppercase tracking-widest group-hover:text-brand-orange">{val}</span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Sınav deyince ne hissediyorsun?</label>
              <textarea 
                name="examFeeling" 
                defaultValue={formData.examFeeling} 
                onChange={handleInputChange}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-purple transition-all min-h-[100px]" 
              />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">Kendine güveniyor musun?</label>
              <div className="flex gap-4">
                {['Evet', 'Kısmen', 'Hayır'].map(val => (
                  <label key={val} className="flex-1 flex items-center justify-center gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-100 cursor-pointer hover:border-brand-purple transition-all group">
                    <input 
                      type="radio" 
                      name="selfConfidence" 
                      value={val} 
                      checked={formData.selfConfidence === val} 
                      onChange={handleInputChange}
                      className="w-5 h-5 accent-brand-purple" 
                    />
                    <span className="text-[10px] font-black uppercase tracking-widest group-hover:text-brand-purple">{val}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        );
      case 8:
        return (
          <div className="space-y-6">
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Ailen senden ne bekliyor?</label>
              <textarea 
                name="familyExpectation" 
                defaultValue={formData.familyExpectation} 
                onChange={handleInputChange}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold outline-none focus:border-brand-purple transition-all min-h-[120px]" 
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">Destek gördüğünü düşünüyor musun?</label>
                <div className="space-y-3">
                  {['Evet', 'Kısmen', 'Hayır'].map(val => (
                    <label key={val} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 cursor-pointer hover:border-brand-purple transition-all group">
                      <input 
                        type="radio" 
                        name="familySupport" 
                        value={val} 
                        checked={formData.familySupport === val} 
                        onChange={handleInputChange}
                        className="w-6 h-6 accent-brand-purple" 
                      />
                      <span className="text-[10px] font-black uppercase tracking-widest group-hover:text-brand-purple">{val}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 block">Arkadaş çevren seni olumlu etkiliyor mu?</label>
                <div className="space-y-3">
                  {['Evet', 'Kısmen', 'Hayır'].map(val => (
                    <label key={val} className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100 cursor-pointer hover:border-brand-orange transition-all group">
                      <input 
                        type="radio" 
                        name="friendEnvironmentEffect" 
                        value={val} 
                        checked={formData.friendEnvironmentEffect === val} 
                        onChange={handleInputChange}
                        className="w-6 h-6 accent-brand-orange" 
                      />
                      <span className="text-[10px] font-black uppercase tracking-widest group-hover:text-brand-orange">{val}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div key={`intro-step-${step}`} className="bg-white rounded-[3.5rem] shadow-2xl overflow-hidden border border-purple-50 animate-fade-in-up pb-12 w-full max-w-4xl mx-auto">
      {/* Header with Progress */}
      <div className="bg-slate-50 p-8 md:p-12 border-b border-slate-100">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div>
            <h3 className="text-3xl font-black text-brand-purple uppercase italic tracking-tighter">Tanışma Dosyası Formu</h3>
            <p className="text-slate-400 text-xs font-black uppercase tracking-widest mt-2 max-w-md">Seni daha iyi tanıyabilmemiz ve sana özel kariyer gelişim planını oluşturabilmemiz için bu formu doldurmanı rica ediyoruz.</p>
          </div>
          <div className="text-right bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <span className="text-4xl font-black text-brand-purple italic tracking-tighter leading-none">%{Math.round((step / totalSteps) * 100)}</span>
            <span className="text-[10px] font-black text-slate-400 block uppercase tracking-widest mt-1">TAMAMLANDI</span>
          </div>
        </div>
        
        <div className="text-xs text-slate-500 italic mb-8 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm flex items-center gap-3">
          <span className="text-xl">💡</span>
          "Doğru ya da yanlış cevap yoktur. Seni en iyi anlatan cevapları samimiyetle paylaşman yeterlidir."
        </div>

        <div className="w-full bg-slate-200 h-3 rounded-full overflow-hidden shadow-inner">
          <div 
            className="h-full bg-brand-purple transition-all duration-700 ease-out shadow-[0_0_15px_rgba(107,33,168,0.3)]"
            style={{ width: `${(step / totalSteps) * 100}%` }}
          ></div>
        </div>

        <div className="mt-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
                {lastSaved && (
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1 animate-fade-in">
                        <Save className="w-3 h-3" /> Son Kayıt: {lastSaved}
                    </span>
                )}
            </div>
            {showSaveMessage && (
                <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest animate-bounce">
                    ✓ TASLAK KAYDEDİLDİ
                </span>
            )}
        </div>
      </div>

      <div className="p-10 md:p-16">
        <div className="mb-12">
            <div className="flex items-center gap-4 mb-6">
                <span className="w-14 h-14 bg-brand-purple text-white rounded-2xl flex items-center justify-center font-black text-2xl shadow-lg rotate-3">{step}</span>
                <h4 className="text-3xl font-black text-brand-purple uppercase italic tracking-tighter">{getSectionTitle()}</h4>
            </div>
            <p className="text-slate-500 font-medium leading-relaxed italic text-lg">
                {getSectionDescription()}
            </p>
        </div>

        <form onSubmit={(e) => handleSubmit(e, false)} className="space-y-12">
          <div className="bg-slate-50/50 p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
            {renderStepFields()}
          </div>

          <div className="flex flex-col md:flex-row gap-4 pt-8">
            {step > 1 && (
              <button 
                type="button" 
                onClick={handlePrev}
                className="flex-1 py-5 bg-white text-slate-400 rounded-2xl font-black uppercase tracking-widest hover:bg-slate-50 transition-all border-2 border-slate-100 flex items-center justify-center gap-2"
              >
                <ChevronLeft className="w-5 h-5" /> GERİ
              </button>
            )}
            
            <button 
              type="button" 
              onClick={() => saveDraft(true)}
              disabled={isSaving}
              className="flex-1 py-5 bg-white text-brand-purple rounded-2xl font-black uppercase tracking-widest hover:bg-brand-purple/5 transition-all border-2 border-brand-purple/10 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSaving ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Save className="w-5 h-5" />
              )}
              {isSaving ? 'KAYDEDİLİYOR...' : 'TASLAK KAYDET'}
            </button>

            {step < totalSteps ? (
              <button 
                type="button" 
                onClick={handleNext}
                className="flex-[2] py-6 bg-brand-purple text-white rounded-2xl font-black uppercase tracking-widest shadow-xl hover:bg-brand-orange transition-all flex items-center justify-center gap-2 active:scale-95 transform"
              >
                SONRAKİ ADIM <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button 
                type="submit" 
                className="flex-[2] py-6 bg-brand-purple text-white rounded-2xl font-black uppercase tracking-widest shadow-xl hover:bg-brand-orange transition-all flex items-center justify-center gap-2 active:scale-95 transform"
              >
                <CheckCircle2 className="w-5 h-5" /> FORMU TAMAMLA
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentIntroForm;
