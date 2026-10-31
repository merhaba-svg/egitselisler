import React, { useState } from 'react';
import { 
  Sparkles, Globe, Award, Building2, 
  Beaker, CheckCircle2, HelpCircle, Layers, 
  MapPin, Clock, Users, Compass, Zap, BookOpen, 
  GraduationCap, Lightbulb, Compass as CompassIcon, 
  Target, Rocket, HeartHandshake, School, Calendar, 
  Phone, Mail, ArrowRight, MessageSquare, ShieldCheck, 
  Check, Star, Sparkle
} from 'lucide-react';
import { 
  NUTTY_STEAM_PROGRAMS, 
  NuttySteamProgram 
} from '../data/nuttyProgramsData';
import { NuttySteamProgramCard } from '../components/nutty/NuttySteamProgramCard';
import { NuttyScienceKitsSection } from '../components/nutty/NuttyScienceKitsSection';
import { LeadCrmService } from '../services/leadCrmService';

export const NuttyPricingPage: React.FC = () => {
  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    institutionName: '',
    phone: '',
    email: '',
    city: '',
    district: '',
    eventDate: '',
    ageGroup: 'İlkokul (7–10 Yaş)',
    participantCount: '100 – 250 Kişi',
    selectedProgram: 'Bilim Gösterisi',
    notes: ''
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleProgramSelectForInquiry = (programShortTitle: string) => {
    setFormData(prev => ({
      ...prev,
      selectedProgram: programShortTitle
    }));
    const formElement = document.getElementById('iletisim-formu');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleQuickScroll = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Split full name
      const nameParts = formData.fullName.trim().split(' ');
      const firstName = nameParts[0] || 'Aday';
      const lastName = nameParts.slice(1).join(' ') || 'Veli/Kurum';

      // Map selected program to typed InterestedProgram
      let interestedProgram: any = 'Bilim Gösterisi';
      if (formData.selectedProgram.includes('Tiyatro')) interestedProgram = 'İnteraktif Bilim Tiyatrosu';
      else if (formData.selectedProgram.includes('Şenlik')) interestedProgram = 'Bilim Şenliği';
      else if (formData.selectedProgram.includes('Planetaryum')) interestedProgram = 'Planetaryum';
      else if (formData.selectedProgram.includes('Doğum')) interestedProgram = 'Bilim Doğum Günü';
      else if (formData.selectedProgram.includes('Set')) interestedProgram = 'Nutty Scientists Bilim Setleri';
      else if (formData.selectedProgram.includes('Gösteri')) interestedProgram = 'Bilim Gösterisi';
      else interestedProgram = 'Diğer';

      // Create lead directly into LeadCRM
      LeadCrmService.createLead({
        studentFirstName: firstName,
        studentLastName: lastName,
        school: formData.institutionName || 'Kurum Belirtilmedi',
        city: formData.city || 'İstanbul',
        district: formData.district || '',
        parentName: formData.fullName,
        parentRelation: 'Anne',
        parentPhone: formData.phone,
        studentPhone: formData.phone,
        parentEmail: formData.email,
        studentEmail: formData.email,
        preferredContactChannel: 'Telefon',
        classLevel: 'Diğer',
        interestedPrograms: [interestedProgram],
        studentNeeds: ['Akademik başarı desteği', 'Diğer'],
        leadSource: 'Web Sitesi',
        initialContactChannel: 'Telefon',
        initialContactDate: new Date().toISOString().split('T')[0],
        initialContactInitiator: 'Web Formu Geldi',
        leadStatus: 'İlk Arama Yapılacak',
        leadTemperature: 'Sıcak',
        lastCallNote: `[Bilim & STEAM] Program: ${formData.selectedProgram} | Kurum: ${formData.institutionName || 'Bireysel'} | Katılımcı: ${formData.participantCount} | Tarih: ${formData.eventDate || 'Belirtilmedi'} | Not: ${formData.notes || 'Yok'}`
      });

      setFormSubmitted(true);
    } catch (error) {
      console.error('CRM kaydı oluşturulurken hata:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-brand-purple/20 selection:text-brand-purple">
      
      {/* ========================================================
          1. HERO / SAYFA ÜST ALANI (Beyaz, Ferah & Canlı)
      ======================================================== */}
      <section className="relative overflow-hidden bg-white text-slate-900 pt-28 pb-20 sm:pb-24 border-b border-slate-200/80">
        {/* Glow ambient background rings */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-100/50 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-100/40 rounded-full blur-3xl pointer-events-none translate-y-1/3" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              
              {/* Main Headline */}
              <div className="space-y-1.5 text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.15]">
                <h1 className="text-brand-purple">Bilimi İzlemek Yetmez.</h1>
                <h1 className="text-slate-950">Deneyimlemek Gerekir.</h1>
              </div>

              {/* Description */}
              <p className="text-base sm:text-lg text-slate-700 font-bold leading-relaxed max-w-2xl">
                Eğitsel İşler Akademisi, Nutty Scientists iş birliğiyle çocukları ve gençleri bilimin eğlenceli, şaşırtıcı ve uygulamalı dünyasıyla buluşturuyor.
              </p>

              {/* Sub-description */}
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                Çocukların yalnızca izlediği değil; deney yaptığı, soru sorduğu, keşfettiği ve aktif olarak katıldığı bilim deneyimleri sunuyoruz.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-4">
                <button
                  onClick={() => handleQuickScroll('programlar')}
                  className="px-6 sm:px-7 py-3.5 sm:py-4 rounded-2xl bg-brand-orange hover:bg-brand-orange/90 text-white font-black text-xs sm:text-base shadow-lg hover:shadow-orange-500/25 transition-all hover:scale-105 flex items-center gap-2"
                >
                  <span>Programları Keşfet</span>
                  <ArrowRight className="w-4 sm:w-5 h-4 sm:h-5" />
                </button>

                <button
                  onClick={() => handleQuickScroll('bilim-setleri')}
                  className="px-6 sm:px-7 py-3.5 sm:py-4 rounded-2xl bg-brand-purple hover:bg-purple-700 text-white font-black text-xs sm:text-base shadow-lg hover:shadow-purple-500/25 transition-all hover:scale-105 flex items-center gap-2"
                >
                  <span>Bilim Setleri</span>
                  <Sparkles className="w-4 sm:w-5 h-4 sm:h-5 text-amber-300" />
                </button>

                <button
                  onClick={() => handleQuickScroll('iletisim-formu')}
                  className="px-6 sm:px-7 py-3.5 sm:py-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-200 font-black text-xs sm:text-base transition-all hover:scale-105 flex items-center gap-2"
                >
                  <span>Etkinlik Talebi</span>
                  <Sparkles className="w-4 sm:w-5 h-4 sm:h-5 text-brand-orange" />
                </button>
              </div>

              {/* Quick Trust Highlights */}
              <div className="pt-6 border-t border-slate-200 grid grid-cols-3 gap-4">
                <div>
                  <div className="text-xl sm:text-2xl font-black text-brand-purple">50+</div>
                  <div className="text-xs text-slate-600 font-medium">Ülkede Deneyim</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-brand-orange">9M+</div>
                  <div className="text-xs text-slate-600 font-medium">Ulaşılan Çocuk</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-emerald-600">%100</div>
                  <div className="text-xs text-slate-600 font-medium">İnteraktif STEAM</div>
                </div>
              </div>

            </div>

            {/* Right Visual Collage */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                
                {/* Main Hero Image */}
                <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100 relative aspect-[4/3] group ring-1 ring-slate-200">
                  <img 
                    src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1200&q=80" 
                    alt="Nutty Scientists Bilim Deneyleri ve Gösterisi"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-6">
                    <div>
                      <span className="px-3 py-1 rounded-full text-xs font-black bg-brand-orange text-white">
                        Canlı Sahne Deneyleri
                      </span>
                      <p className="text-xs sm:text-sm text-slate-200 mt-2 font-bold">
                        Sıvı azot fırtınaları, dev köpük kuleleri ve çocukların aktif sahne katılımı.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating Badge 1 */}
                <div className="absolute -bottom-6 -left-6 bg-white text-slate-900 p-4 rounded-2xl shadow-xl border border-slate-200/80 flex items-center gap-3 hidden sm:flex">
                  <div className="w-10 h-10 rounded-xl bg-purple-100 text-brand-purple flex items-center justify-center font-black">
                    <Beaker className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-black">Güvenli & Toksik Olmayan</div>
                    <div className="text-[11px] text-slate-500 font-medium">Uluslararası Sertifikalı</div>
                  </div>
                </div>

                {/* Floating Badge 2 */}
                <div className="absolute -top-6 -right-6 bg-brand-purple text-white p-4 rounded-2xl shadow-xl border border-purple-400/30 flex items-center gap-3 hidden sm:flex">
                  <div className="w-10 h-10 rounded-xl bg-white/20 text-white flex items-center justify-center font-black">
                    <Globe className="w-5 h-5 text-amber-300" />
                  </div>
                  <div>
                    <div className="text-xs font-black">Küresel STEAM Müfredatı</div>
                    <div className="text-[11px] text-purple-200 font-medium">25+ Yıllık Pedagoji</div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>


      {/* ========================================================
          2. İŞ BİRLİĞİMİZ
      ======================================================== */}
      <section className="py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50 text-brand-purple font-black text-xs border border-purple-100">
            <HeartHandshake className="w-4 h-4" />
            <span>İŞ BİRLİĞİMİZ</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Bilimle Merak Eden, Sorgulayan ve Üreten Çocuklar
          </h2>

          <div className="space-y-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl mx-auto font-medium">
            <p>
              Eğitsel İşler Akademisi olarak eğitimin yalnızca akademik başarıdan ibaret olmadığına inanıyoruz.
            </p>
            <p>
              Çocukların merak etmesini, soru sormasını, araştırmasını, deney yapmasını, problem çözmesini ve yaratıcı düşünmesini destekleyen öğrenme ortamları oluşturmayı önemsiyoruz.
            </p>
            <p>
              Bu doğrultuda Nutty Scientists'ın interaktif bilim programlarını öğrenciler, okullar, eğitim kurumları ve farklı organizasyonlarla buluşturuyoruz.
            </p>
          </div>

          {/* Large Highlight Callout */}
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-purple-50 via-indigo-50 to-orange-50 border border-purple-200/60 shadow-sm max-w-4xl mx-auto">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-brand-purple leading-snug tracking-tight">
              "Amacımız bilimi çocuklar için yalnızca öğrenilen bir ders olmaktan çıkarıp yaşanan bir deneyime dönüştürmek."
            </h3>
          </div>

        </div>
      </section>


      {/* ========================================================
          3. NEDEN BİLİM & STEAM? (6 Modern İkon Kartı)
      ======================================================== */}
      <section className="py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 text-brand-orange font-black text-xs border border-orange-100">
              <Zap className="w-4 h-4" />
              <span>GELECEĞİN BECERİLERİ</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Neden Bilim & STEAM?
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Bilim, Teknoloji, Mühendislik, Sanat ve Matematik (STEAM) yaklaşımı ile çocukların zihinsel ve sosyal gelişimini destekliyoruz.
            </p>
          </div>

          {/* 6 Modern Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            
            {/* Card 1: MERAK */}
            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition-all hover:-translate-y-1 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-purple-100 text-brand-purple flex items-center justify-center font-black shadow-2xs">
                <Lightbulb className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">MERAK</h3>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                Çocukların soru sorma ve keşfetme isteğini destekler; çevrelerindeki dünyayı anlamlandırmalarını sağlar.
              </p>
            </div>

            {/* Card 2: DENEYİM */}
            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition-all hover:-translate-y-1 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-orange-100 text-brand-orange flex items-center justify-center font-black shadow-2xs">
                <Beaker className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">DENEYİM</h3>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                Bilimsel kavramların dokunarak, hissederek ve bizzat uygulayarak somut olarak keşfedilmesini sağlar.
              </p>
            </div>

            {/* Card 3: PROBLEM ÇÖZME */}
            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition-all hover:-translate-y-1 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-black shadow-2xs">
                <Target className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">PROBLEM ÇÖZME</h3>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                Çocukların farklı durumlarda hipotez kurma, test etme ve analitik çözüm üretme becerilerini destekler.
              </p>
            </div>

            {/* Card 4: YARATICILIK */}
            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition-all hover:-translate-y-1 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center font-black shadow-2xs">
                <Sparkle className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">YARATICILIK</h3>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                Bilim, teknoloji, drama ve hayal gücünü bir araya getirerek özgün fikirler üretmelerine alan açar.
              </p>
            </div>

            {/* Card 5: AKTİF ÖĞRENME */}
            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition-all hover:-translate-y-1 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-black shadow-2xs">
                <Rocket className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">AKTİF ÖĞRENME</h3>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                Çocuk pasif bir dinleyici değil; deneyin ve öğrenme sürecinin doğrudan baş aktörü ve uygulayıcısı olur.
              </p>
            </div>

            {/* Card 6: EĞLENEREK ÖĞRENME */}
            <div className="p-8 rounded-3xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition-all hover:-translate-y-1 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-pink-100 text-pink-700 flex items-center justify-center font-black shadow-2xs">
                <Star className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">EĞLENEREK ÖĞRENME</h3>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                Mizah, tiyatro ve şaşırtıcı görsel deneylerle bilimsel öğrenme unutulmaz ve keyifli bir serüvene dönüşür.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* ========================================================
          4. PROGRAMLARIMIZ (2 Sütun Desktop, 1 Sütun Mobil)
      ======================================================== */}
      <section id="programlar" className="py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50 text-brand-purple font-black text-xs border border-purple-100">
              <Layers className="w-4 h-4" />
              <span>UYGULAMALI ETKİNLİKLER</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
              Bilim Deneyimleri
            </h2>
            <p className="text-base sm:text-lg text-slate-700 font-bold max-w-2xl mx-auto">
              Farklı yaş grupları ve organizasyonlar için bilimle öğrenmenin farklı yollarını keşfedin.
            </p>
          </div>

          {/* 2-Column Responsive Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {NUTTY_STEAM_PROGRAMS.map((program) => (
              <NuttySteamProgramCard
                key={program.id}
                program={program}
                onSelectForInquiry={handleProgramSelectForInquiry}
              />
            ))}
          </div>

        </div>
      </section>


      {/* ========================================================
          NUTTY SCIENTISTS BİLİM SETLERİ (Yeni Bölüm)
      ======================================================== */}
      <NuttyScienceKitsSection onScrollToForm={() => handleQuickScroll('iletisim-formu')} />


      {/* ========================================================
          5. KİMLER İÇİN? (7 Kart Sistemi)
      ======================================================== */}
      <section className="py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 font-black text-xs border border-emerald-100">
              <CompassIcon className="w-4 h-4" />
              <span>HEDEF KİTLE & ALANLAR</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Bilimi Her Yere Taşıyoruz
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium">
              Okul konferans salonlarından festival meydanlarına kadar her mekan için profesyonel yerinde kurulum.
            </p>
          </div>

          {/* 7 Target Audience Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs space-y-2 hover:border-purple-300 transition-all">
              <div className="w-10 h-10 rounded-xl bg-purple-100 text-brand-purple flex items-center justify-center font-black">
                <School className="w-5 h-5" />
              </div>
              <h3 className="text-base font-black text-slate-900">OKULLAR</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Bilim günleri, özel etkinlikler, öğrenci kulüpleri ve dönem programları.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs space-y-2 hover:border-orange-300 transition-all">
              <div className="w-10 h-10 rounded-xl bg-orange-100 text-brand-orange flex items-center justify-center font-black">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h3 className="text-base font-black text-slate-900">ANAOKULLARI</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Yaşa uygun, tamamen güvenli ve duyusal interaktif bilim deneyimleri.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs space-y-2 hover:border-blue-300 transition-all">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-black">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-base font-black text-slate-900">KOLEJLER</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Bilim ve STEAM odaklı öğrenci etkinlikleri ve festival modelleri.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs space-y-2 hover:border-emerald-300 transition-all">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-black">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="text-base font-black text-slate-900">BELEDİYELER</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Çocuklar ve aileler için geniş katılımlı kamusal bilim organizasyonları.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs space-y-2 hover:border-amber-300 transition-all">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-black">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-base font-black text-slate-900">OTELLER & KIDS CLUB</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Tatil dönemlerinde çocuklara yönelik farklı ve eğitici eğlence etkinlikleri.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs space-y-2 hover:border-pink-300 transition-all">
              <div className="w-10 h-10 rounded-xl bg-pink-100 text-pink-700 flex items-center justify-center font-black">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-base font-black text-slate-900">AVM & FESTİVALLER</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Yüksek katılımlı sahne bilim gösterileri ve interaktif deneyim alanları.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs space-y-2 hover:border-purple-300 transition-all sm:col-span-2 lg:col-span-2">
              <div className="w-10 h-10 rounded-xl bg-purple-100 text-brand-purple flex items-center justify-center font-black">
                <Star className="w-5 h-5" />
              </div>
              <h3 className="text-base font-black text-slate-900">ÖZEL ORGANİZASYONLAR</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                Doğum günleri, site etkinlikleri ve özel kurumsal çocuk kutlamaları.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* ========================================================
          6. NASIL ÇALIŞIYOR? (4 Aşamalı Yatay Timeline)
      ======================================================== */}
      <section className="py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 font-black text-xs border border-blue-100">
              <Clock className="w-4 h-4" />
              <span>UYGULAMA SÜRECİ</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Etkinliğinizi Birlikte Planlayalım
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-medium">
              Talebinizden etkinlik gününe kadar tüm aşamaları uzman ekibimizle yönetiyoruz.
            </p>
          </div>

          {/* 4-Step Timeline */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            
            {/* Step 1 */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs relative space-y-3 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-brand-purple text-white flex items-center justify-center font-black text-lg shadow-sm mb-4">
                  01
                </div>
                <h3 className="text-lg font-black text-slate-900">İhtiyacınızı Dinliyoruz</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2 font-medium">
                  Katılımcı sayısı, yaş grubu ve organizasyon yapısını öğreniyoruz.
                </p>
              </div>
              <div className="text-[11px] font-bold text-brand-purple flex items-center gap-1 pt-2">
                <span>Adım 1 / 4</span>
              </div>
            </div>

            {/* Step 2 */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs relative space-y-3 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-brand-orange text-white flex items-center justify-center font-black text-lg shadow-sm mb-4">
                  02
                </div>
                <h3 className="text-lg font-black text-slate-900">Programı Belirliyoruz</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2 font-medium">
                  Gruba ve etkinliğe en uygun bilim programını birlikte seçiyoruz.
                </p>
              </div>
              <div className="text-[11px] font-bold text-brand-orange flex items-center gap-1 pt-2">
                <span>Adım 2 / 4</span>
              </div>
            </div>

            {/* Step 3 */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs relative space-y-3 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-black text-lg shadow-sm mb-4">
                  03
                </div>
                <h3 className="text-lg font-black text-slate-900">Organizasyonu Planlıyoruz</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2 font-medium">
                  Tarih, mekân ve uygulama detaylarını netleştiriyoruz.
                </p>
              </div>
              <div className="text-[11px] font-bold text-emerald-700 flex items-center gap-1 pt-2">
                <span>Adım 3 / 4</span>
              </div>
            </div>

            {/* Step 4 */}
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs relative space-y-3 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-black text-lg shadow-sm mb-4">
                  04
                </div>
                <h3 className="text-lg font-black text-slate-900">Bilimi Çocuklarla Buluşturuyoruz</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2 font-medium">
                  Program profesyonel Nutty Scientists ekibi tarafından uygulanıyor.
                </p>
              </div>
              <div className="text-[11px] font-bold text-blue-700 flex items-center gap-1 pt-2">
                <span>Adım 4 / 4</span>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* ========================================================
          7. OKULLARA ÖZEL ALAN (Büyük Görsel CTA Alanı)
      ======================================================== */}
      <section className="py-16 bg-white border-b border-slate-200/80 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-purple-50 via-indigo-50 to-orange-50 border border-purple-200/80 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-100 text-brand-purple font-black text-xs border border-purple-200">
                <School className="w-4 h-4" />
                <span>EĞİTİM KURUMLARI & KOLEJLER</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
                Okulunuza Bilimi Getirelim
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium max-w-2xl">
                Bilim haftaları, özel günler, kulüp etkinlikleri ve dönem organizasyonları için okulunuzun yaş grubuna ve öğrenci sayısına uygun bilim deneyimleri planlayabiliriz.
              </p>
            </div>

            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <button
                onClick={() => {
                  setFormData(prev => ({ ...prev, institutionName: 'Okul / Kolej' }));
                  handleQuickScroll('iletisim-formu');
                }}
                className="px-8 py-4 rounded-2xl bg-brand-orange hover:bg-brand-orange/90 text-white font-black text-sm sm:text-base shadow-xl hover:scale-105 transition-all flex items-center gap-2"
              >
                <span>Okulum İçin Program Talep Et</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

          </div>
        </div>
      </section>


      {/* ========================================================
          8. KURUMSAL ORGANİZASYONLAR
      ======================================================== */}
      <section className="py-16 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-3xl bg-white border border-slate-200 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-brand-orange font-bold text-xs">
                <Building2 className="w-4 h-4" />
                <span>GENİŞ KATILIMLI ETKİNLİKLER</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Büyük Organizasyonlara Bilim Dokunuşu
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
                Bilim Gösterisi, Bilim Şenliği ve Planetaryum programları; <strong>belediyeler, AVM'ler, festivaller, oteller ve özel organizasyonlar</strong> için farklı ölçeklerde planlanabilir.
              </p>
            </div>

            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <button
                onClick={() => handleQuickScroll('iletisim-formu')}
                className="px-8 py-4 rounded-2xl bg-brand-purple hover:bg-brand-purple/90 text-white font-black text-sm sm:text-base shadow-md hover:scale-105 transition-all flex items-center gap-2"
              >
                <span>Etkinlik Planlayalım</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

          </div>
        </div>
      </section>


      {/* ========================================================
          9. İLETİŞİM FORMU (CRM Entegrasyonlu)
      ======================================================== */}
      <section id="iletisim-formu" className="py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-lg p-6 sm:p-10 space-y-8">
            
            <div className="text-center space-y-2">
              <span className="px-3.5 py-1 rounded-full text-xs font-black bg-purple-100 text-brand-purple">
                BİLGİ & ETKİNLİK TALEBİ
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Size Uygun Bilim Deneyimini Birlikte Planlayalım
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 font-medium">
                Etkinliğiniz hakkında birkaç bilgi paylaşın, size uygun programı birlikte belirleyelim.
              </p>
            </div>

            {formSubmitted ? (
              <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4 animate-fadeIn">
                <div className="w-14 h-14 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-md">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-black text-emerald-900">
                  Talebiniz Başarıyla Alındı!
                </h3>
                <p className="text-sm text-emerald-700 max-w-md mx-auto leading-relaxed">
                  Teşekkür ederiz. Bilim & STEAM koordinatörümüz, paylaştığınız bilgiler doğrultusunda en kısa sürede sizinle iletişime geçerek detaylı program akışını paylaşacaktır.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black transition-colors"
                >
                  Yeni Bir Talep Gönder
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  
                  {/* Ad Soyad */}
                  <div>
                    <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                      Ad Soyad *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="Adınız ve Soyadınız"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-xs sm:text-sm font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple"
                    />
                  </div>

                  {/* Kurum Adı */}
                  <div>
                    <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                      Kurum Adı (Okul, Şirket, Belediye vb.)
                    </label>
                    <input
                      type="text"
                      name="institutionName"
                      value={formData.institutionName}
                      onChange={handleInputChange}
                      placeholder="Örn: TED Koleji, Kadıköy Belediyesi..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-xs sm:text-sm font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple"
                    />
                  </div>

                  {/* Telefon */}
                  <div>
                    <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                      Telefon *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="05XX XXX XX XX"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-xs sm:text-sm font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple"
                    />
                  </div>

                  {/* E-posta */}
                  <div>
                    <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                      E-posta *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="ornek@alanadi.com"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-xs sm:text-sm font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple"
                    />
                  </div>

                  {/* Şehir / İlçe */}
                  <div>
                    <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                      Şehir / İlçe *
                    </label>
                    <input
                      type="text"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="Örn: İstanbul / Kadıköy"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-xs sm:text-sm font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple"
                    />
                  </div>

                  {/* Etkinlik Tarihi */}
                  <div>
                    <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                      Planlanan Etkinlik Tarihi
                    </label>
                    <input
                      type="date"
                      name="eventDate"
                      value={formData.eventDate}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-xs sm:text-sm font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple"
                    />
                  </div>

                  {/* Katılımcı Yaş Grubu */}
                  <div>
                    <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                      Katılımcı Yaş Grubu
                    </label>
                    <select
                      name="ageGroup"
                      value={formData.ageGroup}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-xs sm:text-sm font-bold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple"
                    >
                      <option value="Anaokulu (3–6 Yaş)">Anaokulu (3–6 Yaş)</option>
                      <option value="İlkokul (7–10 Yaş)">İlkokul (7–10 Yaş)</option>
                      <option value="Ortaokul (11–14 Yaş)">Ortaokul (11–14 Yaş)</option>
                      <option value="Tüm Yaş Grupları / Karma">Tüm Yaş Grupları / Karma</option>
                    </select>
                  </div>

                  {/* Tahmini Katılımcı Sayısı */}
                  <div>
                    <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                      Tahmini Katılımcı Sayısı
                    </label>
                    <select
                      name="participantCount"
                      value={formData.participantCount}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-xs sm:text-sm font-bold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple"
                    >
                      <option value="10 – 35 Kişi (Butik / Doğum Günü)">10 – 35 Kişi (Butik / Doğum Günü)</option>
                      <option value="50 – 100 Kişi (Sınıf / Kulüp)">50 – 100 Kişi (Sınıf / Kulüp)</option>
                      <option value="100 – 300 Kişi (Okul / Salon)">100 – 300 Kişi (Okul / Salon)</option>
                      <option value="300 – 1000+ Kişi (Büyük Gösteri / Şenlik)">300 – 1000+ Kişi (Büyük Gösteri / Şenlik)</option>
                    </select>
                  </div>

                </div>

                {/* İlgilenilen Program Dropdown */}
                <div>
                  <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                    İlgilenilen Program *
                  </label>
                  <select
                    name="selectedProgram"
                    required
                    value={formData.selectedProgram}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-purple-50/40 text-xs sm:text-sm font-black text-brand-purple focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple"
                  >
                    <option value="Bilim Gösterisi">Nutty Scientists Bilim Gösterisi</option>
                    <option value="Bilim Tiyatrosu">İnteraktif Bilim Tiyatrosu</option>
                    <option value="Bilim Şenliği">Nutty Scientists Bilim Şenliği</option>
                    <option value="Planetaryum">Nutty Scientists Planetaryum (Uzay Çadırı)</option>
                    <option value="Bilim Doğum Günü">Bilim Doğum Günü</option>
                    <option value="Nutty Scientists Bilim Setleri">Nutty Scientists Bilim Setleri</option>
                    <option value="Henüz karar vermedim">Henüz karar vermedim (Birlikte belirleyelim)</option>
                  </select>
                </div>

                {/* Mesaj / Not */}
                <div>
                  <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1.5">
                    Mesajınız / Özel İstekleriniz
                  </label>
                  <textarea
                    rows={3}
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    placeholder="Mekanınız, etkinliğin amacı veya sormak istediğiniz diğer detaylar..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-xs sm:text-sm font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-2xl bg-brand-purple hover:bg-brand-purple/90 text-white font-black text-sm sm:text-base shadow-lg hover:shadow-purple-500/20 transition-all flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span>Talebiniz İletiliyor...</span>
                  ) : (
                    <>
                      <span>Bilgi Talebi Gönder</span>
                      <ArrowRight className="w-5 h-5 text-brand-yellow" />
                    </>
                  )}
                </button>

                <p className="text-[11px] text-center text-slate-400 font-medium">
                  Bilgileriniz yalnızca etkinlik planlama ve iletişim amacıyla kullanılacaktır.
                </p>

              </form>
            )}

          </div>

        </div>
      </section>


      {/* ========================================================
          10. SON CTA (Temiz & Canlı Beyaz Kapanış)
      ======================================================== */}
      <section className="relative py-20 bg-white text-slate-900 text-center border-t border-slate-200/80 overflow-hidden">
        {/* Glow ambient background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-purple-100/30 via-orange-100/30 to-amber-100/30 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight">
              Merak Bir Soruyla Başlar.
            </h2>
            <h2 className="text-3xl sm:text-5xl font-black text-brand-purple tracking-tight">
              Keşif Bir Deneyle Devam Eder.
            </h2>
          </div>

          <p className="text-base sm:text-xl text-slate-600 font-bold max-w-2xl mx-auto">
            Çocukları bilimin heyecan verici dünyasıyla buluşturalım.
          </p>

          <div className="pt-4">
            <button
              onClick={() => handleQuickScroll('iletisim-formu')}
              className="px-9 py-4 rounded-2xl bg-brand-orange hover:bg-brand-orange/90 text-white font-black text-base sm:text-lg shadow-xl hover:scale-105 transition-all inline-flex items-center gap-3"
            >
              <span>Bizimle İletişime Geçin</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

        </div>
      </section>

    </div>
  );
};
