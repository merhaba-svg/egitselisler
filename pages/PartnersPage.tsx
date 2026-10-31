import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  Building2, Handshake, Zap, Atom, Globe, 
  ArrowRight, CheckCircle2, Award, ShieldCheck, 
  Sparkles, ExternalLink, Send, Check, Phone, 
  Mail, MessageSquare, ChevronRight, BookOpen, 
  Target, Users, GraduationCap, School
} from 'lucide-react';
import FixokuLogo from '../components/FixokuLogo';
import NuttyLogo from '../components/NuttyLogo';
import AcademixLogo from '../components/AcademixLogo';
import Logo from '../components/Logo';
import { LeadCrmService } from '../services/leadCrmService';

export const PartnersPage: React.FC = () => {
  const [formData, setFormData] = useState({
    institutionName: '',
    contactPerson: '',
    role: '',
    phone: '',
    email: '',
    interestedProgram: 'Tüm Programlar & Ortaklık',
    city: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const pParts = formData.contactPerson.trim().split(' ');
      const firstName = pParts[0] || 'Yetkili';
      const lastName = pParts.slice(1).join(' ') || 'Yetkili';

      LeadCrmService.createLead({
        studentFirstName: formData.institutionName ? `[KURUM: ${formData.institutionName}]` : firstName,
        studentLastName: lastName,
        classLevel: 'Diğer' as any,
        age: 30,
        parentName: formData.contactPerson,
        parentRelation: 'Diğer',
        parentPhone: formData.phone.trim(),
        whatsappPhone: formData.phone.trim(),
        parentEmail: formData.email?.trim() || '',
        preferredContactChannel: 'Telefon',
        interestedPrograms: [formData.interestedProgram as any, 'Kurumsal İş Birliği'],
        leadSource: 'Web Sitesi',
        initialContactChannel: 'Web Sitesi Formu',
        initialContactDate: new Date().toISOString().split('T')[0],
        initialContactTime: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
        initialContactInitiator: 'Veli Aradı',
        leadStatus: 'Yeni Aday',
        leadTemperature: 'Sıcak',
        studentNeeds: ['Diğer'],
        lastCallNote: `[KURUMSAL İŞ BİRLİĞİ & PARTNERLİK TALEBİ] 
Kurum: ${formData.institutionName || 'Bireysel/Belirtilmedi'} | 
Yetkili: ${formData.contactPerson} (${formData.role || 'Rol belirtilmedi'}) | 
Şehir: ${formData.city || 'Belirtilmedi'} | 
İlgilenilen Alan: ${formData.interestedProgram} | 
Mesaj: ${formData.message || 'Yok'}`
      });

      setIsSubmitted(true);
    } catch (err) {
      console.error('Lead error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const partners = [
    {
      id: 'fixoku',
      name: 'FİXOKU',
      badge: 'Bilişsel & Hızlı Okuma',
      badgeColor: 'bg-orange-50 text-brand-orange border-orange-200',
      logo: <FixokuLogo layout="horizontal" showSlogan={true} className="h-8 sm:h-9" />,
      accentColor: 'text-brand-orange',
      bgGlow: 'from-orange-500/10 to-transparent',
      borderColor: 'hover:border-orange-300',
      tagline: 'Yapay Zekâ Destekli Hızlı Okuma, Anlama ve Odaklanma Sistemi',
      desc: 'Fixoku; yapay zekâ destekli dijital eğitim platformu, basılı seviye kitapları ve haftalık uzman eğitmen mentörlüğüyle öğrencilerin okuma hızını ve anlama kapasitesini 2 ila 4 katına çıkaran yeni nesil bir okuma teknolojisidir.',
      features: [
        'Kişiye özel yapay zekâ göz ve beyin egzersizleri',
        'LGS ve YKS yeni nesil paragraf sorularında hız & net artışı',
        'Okuma hızında ve anlama oranında ölçülebilir 2-4 kat gelişim',
        'Basılı çalışma modülleri ve haftalık eğitmen takip sistemi'
      ],
      primaryLink: '/hizli-okuma-fixoku',
      primaryText: 'Fixoku Programını İncele',
      secondaryLink: '/programlar/lgs-fixoku-kocluk',
      secondaryText: 'LGS + Fixoku Koçluğu'
    },
    {
      id: 'nutty',
      name: 'NUTTY SCIENTISTS®',
      badge: 'Uluslararası Bilim & STEAM',
      badgeColor: 'bg-purple-50 text-brand-purple border-purple-200',
      logo: <NuttyLogo showSubtitle={true} className="h-9 sm:h-10" />,
      accentColor: 'text-brand-purple',
      bgGlow: 'from-purple-500/10 to-transparent',
      borderColor: 'hover:border-purple-300',
      tagline: '50+ Ülkede Milyonlarca Çocuğa İlham Veren Bilim Tiyatroları & STEAM Atölyeleri',
      desc: '1996 yılından bu yana tüm dünyada uygulanan Nutty Scientists®; interaktif bilim tiyatroları, okul atölyeleri ve özgün deney kitleriyle çocukların merak duygusunu harekete geçiren uluslararası bir STEAM markasıdır.',
      features: [
        'Okullara ve salonlara özel interaktif bilim gösterileri & tiyatroları',
        'Müfredatla uyumlu uygulamalı STEAM deney atölyeleri',
        'Çocukların yaparak-yaşayarak öğrendiği güvenli deney setleri',
        'Bilimsel merak, sorgulama ve problem çözme becerisi'
      ],
      primaryLink: '/bilim-steam',
      primaryText: 'Bilim & STEAM Programları',
      secondaryLink: '/nutty-fiyat-listesi',
      secondaryText: 'Gösteri & Atölye Fiyatları'
    },
    {
      id: 'academix',
      name: 'ACADEMIX',
      badge: 'Yurt Dışı Eğitim & Danışmanlık',
      badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      logo: <AcademixLogo size="md" className="h-7 sm:h-8" />,
      accentColor: 'text-indigo-700',
      bgGlow: 'from-indigo-500/10 to-transparent',
      borderColor: 'hover:border-indigo-300',
      tagline: 'Dünya Üniversitelerine ve Liselerine Uzanan Profesyonel Yol Haritası',
      desc: 'Yurt dışı eğitim ve üniversite kabul süreçlerinde Türkiye’nin en köklü kuruluşlarından olan ACADEMIX; öğrencinin profiline, bütçesine ve hedeflerine en uygun ülke, bölüm ve başvuru takvimini güvenle planlar.',
      features: [
        'Öğrenci profiline ve hedeflerine özel ülke & üniversite seçimi',
        'Akademik transkript, motivasyon mektubu ve CV hazırlığı',
        'Uluslararası sınav ve dil yeterlilik (IELTS/TOEFL) planlaması',
        'Kabul, vize, burs ve konaklama süreçlerinde uçtan uca rehberlik'
      ],
      primaryLink: '/yurt-disi-egitim',
      primaryText: 'Yurt Dışı Yol Haritasını Gör',
      secondaryLink: 'https://www.academix.com.tr/',
      secondaryText: 'ACADEMIX Web Sitesi',
      isExternal: true
    }
  ];

  return (
    <div className="bg-white min-h-screen text-slate-800 font-sans selection:bg-purple-100 selection:text-purple-900">
      
      {/* ========================================================
          1. HERO ALANI
      ======================================================== */}
      <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-20 border-b border-slate-100 bg-gradient-to-b from-slate-50/80 via-white to-white overflow-hidden">
        
        {/* Dekoratif hafif ışıklar */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-full max-w-7xl h-80 pointer-events-none opacity-40">
          <div className="absolute top-0 left-1/4 w-80 h-80 rounded-full bg-purple-200/40 blur-3xl" />
          <div className="absolute top-10 right-1/4 w-80 h-80 rounded-full bg-orange-200/40 blur-3xl" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-2xs text-xs font-semibold text-slate-800">
            <Handshake className="w-3.5 h-3.5 text-brand-purple" />
            <span>Güçlü Çözüm Ortaklıkları & Akredite Programlar</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight leading-tight uppercase">
              İş Ortaklarımız & <span className="text-brand-purple">Program Partnerlerimiz</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 font-normal max-w-2xl mx-auto leading-relaxed">
              Öğrencilerimize ve okullarımıza en yüksek standartta gelişim sunmak için alanında lider, yapay zekâ destekli ve uluslararası akreditasyona sahip markalarla iş birliği yapıyoruz.
            </p>
          </div>

          {/* Rozetler */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-medium text-slate-700">
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-orange-50/80 border border-orange-200 text-orange-800">
              <Zap className="w-3.5 h-3.5 text-brand-orange" />
              Fixoku Yapay Zekâ Hızlı Okuma
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-50/80 border border-purple-200 text-purple-900">
              <Atom className="w-3.5 h-3.5 text-brand-purple" />
              Nutty Scientists® Uluslararası STEAM
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50/80 border border-indigo-200 text-indigo-900">
              <Globe className="w-3.5 h-3.5 text-indigo-600" />
              ACADEMIX Yurt Dışı Eğitim
            </span>
          </div>

        </div>
      </section>


      {/* ========================================================
          2. STRATEJİK 3 BÜYÜK PARTNERİMİZ (Detaylı Kartlar)
      ======================================================== */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
              Stratejik Çözümler
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
              Öncü Program ve Kurumsal Partnerlerimiz
            </h2>
            <p className="text-sm text-slate-600 font-normal">
              Bilişsel hız, bilimsel merak ve küresel eğitim fırsatlarını tek bir çatı altında birleştiren güçlü ekosistem.
            </p>
          </div>

          <div className="space-y-8">
            {partners.map((partner, index) => (
              <motion.div
                key={partner.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`p-6 sm:p-8 lg:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-xs ${partner.borderColor} transition-all duration-300 relative overflow-hidden`}
              >
                {/* Arka plan hafif gradyan */}
                <div className={`absolute top-0 right-0 w-72 h-72 bg-gradient-to-bl ${partner.bgGlow} rounded-full blur-3xl pointer-events-none`} />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
                  
                  {/* Sol Kolon: Logo, Rozet, Başlık ve Açıklama */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center">
                        {partner.logo}
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${partner.badgeColor}`}>
                        {partner.badge}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-slate-950 leading-snug">
                      {partner.tagline}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      {partner.desc}
                    </p>

                    {/* Butonlar */}
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <Link
                        to={partner.primaryLink}
                        className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-950 text-white font-bold text-xs sm:text-sm shadow-xs transition-colors flex items-center gap-1.5 group"
                      >
                        <span>{partner.primaryText}</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </Link>

                      {partner.isExternal ? (
                        <a
                          href={partner.secondaryLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs sm:text-sm transition-colors flex items-center gap-1.5"
                        >
                          <span>{partner.secondaryText}</span>
                          <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                        </a>
                      ) : (
                        <Link
                          to={partner.secondaryLink}
                          className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs sm:text-sm transition-colors flex items-center gap-1.5"
                        >
                          <span>{partner.secondaryText}</span>
                          <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                        </Link>
                      )}
                    </div>
                  </div>

                  {/* Sağ Kolon: Öne Çıkan Özellikler */}
                  <div className="lg:col-span-5 bg-slate-50/80 rounded-2xl p-5 sm:p-6 border border-slate-200/70 space-y-3">
                    <span className="text-xs font-bold text-slate-900 uppercase tracking-wider block">
                      Program Kazanımları & Avantajları
                    </span>
                    
                    <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 font-medium">
                      {partner.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>


      {/* ========================================================
          3. BÜTÜNSEL EKOSİSTEM (4 Adımlı Entegrasyon)
      ======================================================== */}
      <section className="py-16 sm:py-20 bg-slate-50/70 border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-purple">
              Bütünsel Gelişim Modeli
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
              Eğitsel İşler Akademisi ile Nasıl Entegre Olur?
            </h2>
            <p className="text-sm text-slate-600 font-normal">
              Bir öğrencinin akademik ve kişisel gelişiminde partnerlerimizin tamamlayıcı gücünü devreye alıyoruz.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Adım 1 */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-orange-50 text-brand-orange flex items-center justify-center font-black text-sm">
                01
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Bilişsel Hız & Odaklanma
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                <strong>Fixoku</strong> ile öğrencinin okuma, kavrama, odaklanma ve sınav süre yönetimi becerileri güçlendirilir.
              </p>
            </div>

            {/* Adım 2 */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-purple-50 text-brand-purple flex items-center justify-center font-black text-sm">
                02
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Bilimsel Merak & STEAM
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                <strong>Nutty Scientists®</strong> atölye ve gösterileriyle bilime merak duyan, deneyerek öğrenen nesiller yetişir.
              </p>
            </div>

            {/* Adım 3 */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-black text-sm">
                03
              </div>
              <h3 className="text-base font-bold text-slate-900">
                BNO & NLP Kariyer Tasarımı
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                <strong>Büyüyünce Ne Olacaksın?</strong> ve NLP koçluk programları ile öğrencinin mizaç ve potansiyeli haritalandırılır.
              </p>
            </div>

            {/* Adım 4 */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-black text-sm">
                04
              </div>
              <h3 className="text-base font-bold text-slate-900">
                Küresel Açılım & Kabul
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                <strong>ACADEMIX</strong> iş birliği ile öğrencinin yurt dışı üniversite, lise ve kariyer yol haritası profesyonelce yönetilir.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* ========================================================
          4. OKULLAR & KURUMLAR İÇİN İŞ BİRLİĞİ FORMU
      ======================================================== */}
      <section id="kurumsal-basvuru" className="py-16 sm:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          
          <div className="rounded-3xl bg-white border-2 border-slate-200/90 shadow-xl p-6 sm:p-10 space-y-6">
            
            <div className="text-center space-y-2 pb-3 border-b border-slate-100">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-purple-50 text-brand-purple text-xs font-bold uppercase tracking-wider">
                <span>Kurumsal İletişim</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
                Okulunuz veya Kurumunuz İçin İş Birliği Talep Edin
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Hızlı Okuma (Fixoku), Bilim & STEAM (Nutty Scientists) veya Yurt Dışı Eğitim (ACADEMIX) programlarımızı okulunuzda ya da kurumunuzda hayata geçirmek için bize ulaşın.
              </p>
            </div>

            {isSubmitted ? (
              <div className="py-10 px-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-emerald-950">
                    İş Birliği Talebiniz Alındı!
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-800 leading-relaxed max-w-md mx-auto">
                    Teşekkür ederiz. Kurumsal iş birliği ve program partnerliği başvurunuz kaydedilmiştir. Kurumsal temsilcimiz en kısa sürede sizinle iletişime geçecektir.
                  </p>
                </div>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shadow-xs"
                >
                  Yeni Talep Gönder
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Kurum / Okul Adı *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.institutionName}
                      onChange={(e) => setFormData({ ...formData, institutionName: e.target.value })}
                      placeholder="Örn: Özel Bilim Koleji"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Yetkili Adı Soyadı *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.contactPerson}
                      onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                      placeholder="Örn: Zeynep Kaya"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Göreviniz / Rolünüz
                    </label>
                    <input
                      type="text"
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      placeholder="Örn: Kurucu / Müdür / Zümre Bşk."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Telefon Numarası *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="05XX XXX XX XX"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Şehir
                    </label>
                    <input
                      type="text"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="Örn: İstanbul"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      E-posta Adresi
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="kurum@kolej.k12.tr"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      İlgilenilen Program / Partnerlik *
                    </label>
                    <select
                      value={formData.interestedProgram}
                      onChange={(e) => setFormData({ ...formData, interestedProgram: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 outline-none transition-all"
                    >
                      <option value="Tüm Programlar & Ortaklık">Tüm Programlar & Genel İş Birliği</option>
                      <option value="Fixoku Hızlı Okuma Okul Programı">Fixoku Hızlı Okuma (Okul & Kulüp Entegrasyonu)</option>
                      <option value="Nutty Scientists Bilim Gösterileri & Atölye">Nutty Scientists (Bilim Tiyatrosu & STEAM Atölyeleri)</option>
                      <option value="Yurt Dışı Eğitim & ACADEMIX Semineri">ACADEMIX (Yurt Dışı Eğitim Semineri & Danışmanlığı)</option>
                      <option value="BNO Başarı Akademisi & NLP Koçluk">BNO Başarı Akademisi & NLP Seminerleri</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    İş Birliği Talebi / Mesajınız
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Öğrenci sayısı, düşündüğünüz dönem veya özel taleplerinizi iletebilirsiniz..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 outline-none transition-all resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 px-6 rounded-xl bg-brand-purple hover:bg-purple-800 text-white font-bold text-sm shadow-md shadow-purple-500/20 transition-all flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>Gönderiliyor...</span>
                    ) : (
                      <>
                        <span>İş Birliği Talebini İlet</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>

              </form>
            )}

          </div>

        </div>
      </section>

    </div>
  );
};

export default PartnersPage;
