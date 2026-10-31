import React, { useState } from 'react';
import { 
  Sparkles, Send, CheckCircle2, Phone, ShieldAlert, 
  ArrowRight, Award, Info, ChevronDown 
} from 'lucide-react';
import { saveProgramApplication } from './bnoKoclukGelisim/storage';
import { LeadCrmService } from '../services/leadCrmService';

export interface InternationalExamApplicationProps {
  programName: 'AP – Advanced Placement' | 'IB – International Baccalaureate' | 'A Level' | 'SAT' | 'IELTS' | 'TOEFL iBT';
  programKey: 'ap' | 'ib' | 'alevel' | 'sat' | 'ielts' | 'toefl';
  officialAgency: string; // e.g. "College Board", "International Baccalaureate Organization (IBO)", "Cambridge & Pearson Edexcel", "British Council & IDP", "Educational Testing Service (ETS)"
}

export const InternationalExamApplicationSection: React.FC<InternationalExamApplicationProps> = ({
  programName,
  programKey,
  officialAgency
}) => {
  const [formData, setFormData] = useState({
    selectedProgram: programName,
    studentName: '',
    studentGrade: '10. Sınıf',
    studentSchool: '',
    targetMajor: 'Mühendislik',
    englishLevel: 'B2 (Upper-Intermediate)',
    targetCountry: 'İngiltere / Avrupa',
    parentName: '',
    parentPhone: '',
    studentEmail: '',
    notes: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const scrollToForm = () => {
    const el = document.getElementById('akademik-hazirlik-formu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!formData.studentName.trim()) {
      setErrorMessage('Lütfen öğrencinin adını ve soyadını giriniz.');
      return;
    }

    if (!formData.parentPhone.trim() || formData.parentPhone.trim().length < 10) {
      setErrorMessage('Lütfen geçerli bir veli iletişim telefon numarası giriniz.');
      return;
    }

    setIsSubmitting(true);

    // 1. Save to local BNO storage
    try {
      saveProgramApplication({
        id: `app-${programKey}-${Date.now()}`,
        programId: 'bno-global' as any,
        programTitle: `${formData.selectedProgram} Akademik Hazırlık Planı`,
        studentName: formData.studentName.trim(),
        studentGrade: formData.studentGrade,
        studentSchool: formData.studentSchool.trim(),
        parentName: formData.parentName.trim() || 'Veli',
        parentPhone: formData.parentPhone.trim(),
        studentEmail: formData.studentEmail.trim(),
        type: 'program_application',
        currentChallenges: `Program: ${formData.selectedProgram} | Hedef Bölüm: ${formData.targetMajor} | İngilizce Seviyesi: ${formData.englishLevel} | Hedef Ülke: ${formData.targetCountry} | Notlar: ${formData.notes || 'Yok'}`,
        status: 'Yeni',
        createdAt: new Date().toISOString()
      });
    } catch (err) {
      console.warn('Storage sync error:', err);
    }

    // 2. Save to Lead CRM
    try {
      LeadCrmService.createLead({
        studentFirstName: formData.studentName.trim().split(' ')[0] || formData.studentName.trim(),
        studentLastName: formData.studentName.trim().split(' ').slice(1).join(' ') || '',
        classLevel: (formData.studentGrade.includes('9') ? '9. Sınıf' : formData.studentGrade.includes('10') ? '10. Sınıf' : formData.studentGrade.includes('11') ? '11. Sınıf' : formData.studentGrade.includes('12') ? '12. Sınıf' : 'Diğer') as any,
        school: formData.studentSchool.trim(),
        city: 'İstanbul',
        district: '',
        parentName: formData.parentName.trim() || 'Veli',
        parentRelation: 'Diğer',
        parentPhone: formData.parentPhone.trim(),
        whatsappPhone: formData.parentPhone.trim(),
        parentEmail: formData.studentEmail.trim(),
        preferredContactChannel: 'Telefon',
        interestedPrograms: ['Yurtdışı Eğitim Danışmanlığı', 'Öğrenci Koçluğu'],
        studentNeeds: ['Yurtdışında eğitim araştırıyor', 'Akademik başarı desteği'],
        leadSource: 'Web Sitesi',
        initialContactDate: new Date().toISOString().split('T')[0],
        initialContactChannel: 'Web Sitesi Formu',
        initialContactInitiator: 'Web Formu Geldi',
        leadStatus: 'Yeni Aday',
        leadTemperature: 'Sıcak'
      });
    } catch (err) {
      console.warn('CRM sync error:', err);
    }

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <div className="space-y-12">
      
      {/* 5. BNO YÖNLENDİRME ALANI (Birebir Talimat Metni) */}
      <section className="bg-gradient-to-br from-purple-950 via-slate-900 to-purple-900 text-white rounded-3xl p-8 sm:p-12 md:p-14 border border-purple-800/40 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
        <div className="relative z-10 max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[11px] font-black uppercase tracking-wider text-yellow-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>BNO KARİYER GELİŞİM SİSTEMİ</span>
          </div>

          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
            Hangi program senin için doğru?
          </h2>

          <p className="text-base sm:text-lg text-purple-100/90 leading-relaxed font-normal max-w-3xl">
            BNO – Büyüyünce Ne Olacaksın? Kariyer Gelişim Programı kapsamında öğrencinin akademik durumunu, ilgi alanlarını, İngilizce seviyesini ve üniversite hedeflerini değerlendirerek kişisel hazırlık yol haritası oluşturmasına yardımcı oluyoruz.
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={scrollToForm}
              className="px-8 py-4 rounded-2xl bg-brand-orange hover:bg-orange-600 text-white font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-orange-500/25 flex items-center gap-3 cursor-pointer group active:scale-95"
            >
              <span>Akademik Hazırlık Planımı Oluştur</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. KURUMSAL SINIRLAR BİLGİLENDİRMESİ */}
      <div className="p-5 rounded-2xl bg-amber-50/80 border border-amber-200/90 flex items-start gap-3.5 text-left">
        <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="space-y-1 text-xs text-amber-950 font-medium leading-relaxed">
          <p className="font-bold">Kurumsal Bilgilendirme ve Hizmet Kapsamı:</p>
          <p>
            Eğitsel İşler Akademisi; IB (International Baccalaureate), Cambridge Assessment, Pearson Edexcel, College Board, British Council, IDP veya ETS'nin resmî sınav merkezi ya da doğrudan temsilcisi değildir. BNO programımızın rolü; öğrencinin akademik gelişimi, üniversite ve kariyer hedeflerinin belirlenmesi, doğru sınav ve derslerin seçilmesi ve kişisel çalışma hazırlık sürecinde stratejik rehberlik sağlamaktır. Sınav kayıtları ve resmi sınav uygulamaları ilgili yetkili kurumlarca yürütülmektedir.
          </p>
        </div>
      </div>

      {/* BAŞVURU FORMU */}
      <section id="akademik-hazirlik-formu" className="bg-white rounded-3xl border border-slate-200 shadow-xl p-8 sm:p-12 relative scroll-mt-24">
        <div className="max-w-3xl mx-auto space-y-8">
          
          <div className="text-center space-y-2">
            <span className="text-[11px] font-black uppercase tracking-widest text-brand-purple block">
              BNO Bireysel Ön Görüşme & Değerlendirme
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              {formData.selectedProgram} Hazırlık Planı Başvurusu
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 font-medium max-w-xl mx-auto">
              Öğrencinizin akademik profiline göre en doğru çalışma temposu ve sınav takvimini birlikte belirleyelim.
            </p>
          </div>

          {isSubmitted ? (
            <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-black text-emerald-950">
                Başvurunuz Başarıyla Alındı!
              </h4>
              <p className="text-sm text-emerald-800 max-w-md mx-auto font-medium">
                <strong>{formData.studentName}</strong> adına iletilen <strong>{formData.selectedProgram}</strong> hazırlık planı talebiniz BNO uzman danışmanlarımıza ulaştı. En kısa sürede sizinle iletişime geçilecektir.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <a
                  href={`https://wa.me/905309151524?text=${encodeURIComponent(`Merhaba, ${formData.studentName} için ${formData.selectedProgram} hazırlık planı başvurusu yapmıştım.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs uppercase tracking-wider transition-all inline-flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>WhatsApp ile Hızlı Bilgi Al</span>
                </a>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-3 rounded-xl bg-white border border-emerald-300 text-emerald-900 font-bold text-xs uppercase tracking-wider hover:bg-emerald-50 transition-colors"
                >
                  Yeni Form Doldur
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 text-left">
              
              {errorMessage && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
                  {errorMessage}
                </div>
              )}

              {/* Program Seçimi (Otomatik Seçili) */}
              <div>
                <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1.5">
                  İlgilenilen Uluslararası Program / Sınav *
                </label>
                <select
                  value={formData.selectedProgram}
                  onChange={(e) => setFormData(prev => ({ ...prev, selectedProgram: e.target.value as any }))}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-xs font-black text-slate-900 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                >
                  <option value="AP – Advanced Placement">AP – Advanced Placement (College Board)</option>
                  <option value="IB – International Baccalaureate">IB – International Baccalaureate (IB DP)</option>
                  <option value="A Level">A Level (Cambridge / Pearson Edexcel)</option>
                  <option value="SAT">SAT (Digital SAT – College Board)</option>
                  <option value="IELTS">IELTS (International English Language Testing System)</option>
                  <option value="TOEFL iBT">TOEFL iBT (ETS Test of English as a Foreign Language)</option>
                </select>
                <p className="text-[10px] text-slate-500 font-medium mt-1">
                  * Seçtiğiniz sayfa üzerinden bu program otomatik olarak atanmıştır; dilerseniz değiştirebilirsiniz.
                </p>
              </div>

              {/* Öğrenci Temel Bilgileri */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                    Öğrenci Adı Soyadı *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.studentName}
                    onChange={(e) => setFormData(prev => ({ ...prev, studentName: e.target.value }))}
                    placeholder="Örn: Can Demir"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                    Sınıf Düzeyi
                  </label>
                  <select
                    value={formData.studentGrade}
                    onChange={(e) => setFormData(prev => ({ ...prev, studentGrade: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 bg-white focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                  >
                    <option value="9. Sınıf">9. Sınıf (Lise 1)</option>
                    <option value="10. Sınıf">10. Sınıf (Lise 2)</option>
                    <option value="11. Sınıf">11. Sınıf (Lise 3)</option>
                    <option value="12. Sınıf">12. Sınıf (Lise Son / Mezun)</option>
                    <option value="Diğer">Diğer / Hazırlık</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                    Okulu (Opsiyonel)
                  </label>
                  <input
                    type="text"
                    value={formData.studentSchool}
                    onChange={(e) => setFormData(prev => ({ ...prev, studentSchool: e.target.value }))}
                    placeholder="Örn: Kadıköy Anadolu Lisesi"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                  />
                </div>
              </div>

              {/* Hedef ve Seviye */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                    Hedef Bölüm / Alan
                  </label>
                  <select
                    value={formData.targetMajor}
                    onChange={(e) => setFormData(prev => ({ ...prev, targetMajor: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 bg-white focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                  >
                    <option value="Mühendislik">Mühendislik & Doğa Bilimleri</option>
                    <option value="Tıp ve Sağlık Bilimleri">Tıp, Biyomedikal & Sağlık</option>
                    <option value="Bilgisayar Bilimleri & AI">Bilgisayar & Yapay Zekâ</option>
                    <option value="Ekonomi & Finans & İşletme">Ekonomi, Finans & Yönetim</option>
                    <option value="Hukuk & Sosyal Bilimler">Hukuk, Psikoloji & Sosyal</option>
                    <option value="Mimarlık & Tasarım">Mimarlık, Sanat & Tasarım</option>
                    <option value="Henüz Kararsız">Henüz Kararsız (Kariyer Keşfi)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                    İngilizce Seviyesi (Tahmini)
                  </label>
                  <select
                    value={formData.englishLevel}
                    onChange={(e) => setFormData(prev => ({ ...prev, englishLevel: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 bg-white focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                  >
                    <option value="B1 (Intermediate)">B1 (Intermediate)</option>
                    <option value="B2 (Upper-Intermediate)">B2 (Upper-Intermediate)</option>
                    <option value="C1 (Advanced)">C1 (Advanced)</option>
                    <option value="C2 (Proficient / Fluent)">C2 (Akıcı / İleri Düzey)</option>
                    <option value="Tespit Edilmedi">Henüz Ölçülmedi</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                    Hedef Ülke / Bölge
                  </label>
                  <select
                    value={formData.targetCountry}
                    onChange={(e) => setFormData(prev => ({ ...prev, targetCountry: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 bg-white focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                  >
                    <option value="İngiltere / Birleşik Krallık">İngiltere / Birleşik Krallık</option>
                    <option value="ABD & Kanada">ABD & Kanada</option>
                    <option value="Avrupa (Almanya, Hollanda, İtalya)">Avrupa (Almanya, Hollanda, İtalya vb.)</option>
                    <option value="Türkiye Üniversiteleri (Vakıf / YÖS / Muafiyet)">Türkiye Üniversiteleri</option>
                    <option value="Dünya Geneli / Karışık">Dünya Geneli / Karışık</option>
                  </select>
                </div>
              </div>

              {/* Veli & İletişim Bilgileri */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                    Veli Adı Soyadı
                  </label>
                  <input
                    type="text"
                    value={formData.parentName}
                    onChange={(e) => setFormData(prev => ({ ...prev, parentName: e.target.value }))}
                    placeholder="Örn: Ayşe Yılmaz"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                    Veli İletişim Telefonu *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.parentPhone}
                    onChange={(e) => setFormData(prev => ({ ...prev, parentPhone: e.target.value }))}
                    placeholder="05XX XXX XX XX"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                  />
                </div>
              </div>

              {/* E-posta & Ek Notlar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                    E-Posta Adresi
                  </label>
                  <input
                    type="email"
                    value={formData.studentEmail}
                    onChange={(e) => setFormData(prev => ({ ...prev, studentEmail: e.target.value }))}
                    placeholder="ornek@email.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                    Ek Belirtmek İstedikleriniz (Opsiyonel)
                  </label>
                  <input
                    type="text"
                    value={formData.notes}
                    onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                    placeholder="Örn: Ders seçimi, zamanlama, hedef okullar..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                  />
                </div>
              </div>

              {/* Gönderim Butonu */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-2xl bg-brand-purple hover:bg-purple-700 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md shadow-brand-purple/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Gönderiliyor...' : 'Akademik Hazırlık Planımı Oluştur'}</span>
                </button>
                <p className="text-[10px] text-slate-400 text-center font-medium mt-2">
                  Bilgileriniz KVKK kapsamında korunmakta ve yalnızca BNO akademik danışmanlığı amacıyla kullanılmaktadır.
                </p>
              </div>

            </form>
          )}

        </div>
      </section>

    </div>
  );
};

export default InternationalExamApplicationSection;
