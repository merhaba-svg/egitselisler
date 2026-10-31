import React, { useState } from 'react';
import { 
  Sparkles, Zap, Cog, SunMedium, Leaf, Activity, 
  FlaskConical, Wind, HelpCircle, Target, Hammer, 
  Eye, GitFork, Brain, Home, School, Users, 
  PartyPopper, ArrowRight, CheckCircle2, ChevronRight, 
  X, Maximize2, Layers, BookOpen, Lightbulb, Compass,
  Check, Phone, Mail, User, Send, HeartHandshake, EyeOff
} from 'lucide-react';
import { 
  SCIENCE_KIT_CATEGORIES, 
  KIT_BENEFITS, 
  KIT_STEPS, 
  KIT_AUDIENCES, 
  SCIENCE_KIT_GALLERY, 
  WORKSHOP_LIST,
  ScienceKitGalleryItem 
} from '../../data/nuttyScienceKitsData';
import { LeadCrmService } from '../../services/leadCrmService';

interface NuttyScienceKitsSectionProps {
  onScrollToForm?: () => void;
}

export const NuttyScienceKitsSection: React.FC<NuttyScienceKitsSectionProps> = ({ 
  onScrollToForm 
}) => {
  // Lightbox State
  const [selectedGalleryItem, setSelectedGalleryItem] = useState<ScienceKitGalleryItem | null>(null);

  // Kit Request Modal State
  const [isKitModalOpen, setIsKitModalOpen] = useState(false);
  const [kitFormData, setKitFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    childAge: '8 Yaşında',
    interestedField: 'Genel Bilim Seti',
    intendedUse: 'Ev Kullanımı',
    message: ''
  });
  const [isKitSubmitting, setIsKitSubmitting] = useState(false);
  const [kitFormSubmitted, setKitFormSubmitted] = useState(false);

  // Helper icon mapper
  const renderCategoryIcon = (iconName: string, className: string = "w-6 h-6") => {
    switch (iconName) {
      case 'Zap': return <Zap className={className} />;
      case 'Cog': return <Cog className={className} />;
      case 'SunMedium': return <SunMedium className={className} />;
      case 'Leaf': return <Leaf className={className} />;
      case 'Activity': return <Activity className={className} />;
      case 'FlaskConical': return <FlaskConical className={className} />;
      case 'Wind': return <Wind className={className} />;
      case 'HelpCircle': return <HelpCircle className={className} />;
      case 'Target': return <Target className={className} />;
      case 'Hammer': return <Hammer className={className} />;
      case 'Eye': return <Eye className={className} />;
      case 'GitFork': return <GitFork className={className} />;
      case 'Brain': return <Brain className={className} />;
      case 'Home': return <Home className={className} />;
      case 'School': return <School className={className} />;
      case 'Users': return <Users className={className} />;
      case 'PartyPopper': return <PartyPopper className={className} />;
      case 'Lightbulb': return <Lightbulb className={className} />;
      case 'Compass': return <Compass className={className} />;
      default: return <Sparkles className={className} />;
    }
  };

  const handleKitFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsKitSubmitting(true);

    try {
      const nameParts = kitFormData.fullName.trim().split(' ');
      const firstName = nameParts[0] || 'Aday';
      const lastName = nameParts.slice(1).join(' ') || 'Veli';

      // Record to LeadCRM
      LeadCrmService.createLead({
        studentFirstName: firstName,
        studentLastName: lastName,
        school: kitFormData.intendedUse === 'Okul' ? 'Okul / Kurum' : 'Bireysel / Ev',
        city: 'İstanbul',
        district: '',
        parentName: kitFormData.fullName,
        parentRelation: 'Anne',
        parentPhone: kitFormData.phone,
        studentPhone: kitFormData.phone,
        parentEmail: kitFormData.email,
        studentEmail: kitFormData.email,
        preferredContactChannel: 'Telefon',
        classLevel: 'Diğer',
        interestedPrograms: ['Nutty Scientists Bilim Setleri' as any],
        studentNeeds: ['Akademik başarı desteği', 'Diğer'],
        leadSource: 'Web Sitesi',
        initialContactChannel: 'Telefon',
        initialContactDate: new Date().toISOString().split('T')[0],
        initialContactInitiator: 'Web Formu Geldi',
        leadStatus: 'İlk Arama Yapılacak',
        leadTemperature: 'Sıcak',
        lastCallNote: `[Nutty Bilim Seti Talebi] Alan: ${kitFormData.interestedField} | Kullanım: ${kitFormData.intendedUse} | Çocuk Yaşı: ${kitFormData.childAge} | Not: ${kitFormData.message || 'Yok'}`
      });

      setKitFormSubmitted(true);
    } catch (err) {
      console.error('CRM kaydı hatası:', err);
    } finally {
      setIsKitSubmitting(false);
    }
  };

  const openInquiryModalForKit = (field?: string) => {
    if (field) {
      setKitFormData(prev => ({ ...prev, interestedField: field }));
    }
    setKitFormSubmitted(false);
    setIsKitModalOpen(true);
  };

  // Dedicated Kit Box Render with SVG illustration showing actual elements from photos
  const renderKitVisualBox = (kitId: string) => {
    switch (kitId) {
      case 'fizik-enerji':
        return (
          <div className="w-full h-full bg-gradient-to-br from-amber-500 via-orange-600 to-yellow-600 p-6 flex flex-col justify-between relative overflow-hidden text-white select-none">
            {/* Box Header Style */}
            <div className="flex items-center justify-between relative z-10">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-white text-brand-orange font-black flex items-center justify-center text-xs shadow-md border-2 border-amber-300">
                  NS
                </div>
                <div className="bg-yellow-400 text-slate-950 font-black text-xs px-2.5 py-1 rounded-md tracking-wider">
                  BİLİM SETİ
                </div>
              </div>
              <span className="text-[11px] font-black bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/30">
                1996'DAN BERİ 65 ÜLKEDE
              </span>
            </div>

            {/* Visual Wooden Model Cutouts & Components Representation */}
            <div className="my-auto grid grid-cols-3 gap-2 relative z-10 py-3">
              <div className="bg-amber-100/90 text-amber-900 p-2 rounded-xl border border-amber-300/80 shadow-xs flex flex-col items-center justify-center text-center">
                <Zap className="w-6 h-6 text-amber-600 mb-1" />
                <span className="text-[10px] font-black leading-tight">YILDIRIM GEÇİRİR</span>
              </div>
              <div className="bg-amber-100/90 text-amber-900 p-2 rounded-xl border border-amber-300/80 shadow-xs flex flex-col items-center justify-center text-center">
                <Wind className="w-6 h-6 text-orange-600 mb-1" />
                <span className="text-[10px] font-black leading-tight">RÜZGÂRGÜLÜ & MOTOR</span>
              </div>
              <div className="bg-amber-100/90 text-amber-900 p-2 rounded-xl border border-amber-300/80 shadow-xs flex flex-col items-center justify-center text-center">
                <Cog className="w-6 h-6 text-amber-700 mb-1" />
                <span className="text-[10px] font-black leading-tight">DİŞLİ & ÇARKLAR</span>
              </div>
            </div>

            {/* Bottom tags showing verified pack items */}
            <div className="flex flex-wrap gap-1.5 relative z-10">
              <span className="bg-white/25 text-white text-[10px] font-extrabold px-2 py-0.5 rounded">
                • Prizma
              </span>
              <span className="bg-white/25 text-white text-[10px] font-extrabold px-2 py-0.5 rounded">
                • Pil Yuvaları
              </span>
              <span className="bg-white/25 text-white text-[10px] font-extrabold px-2 py-0.5 rounded">
                • Toprak & Diş Deneyi
              </span>
              <span className="bg-white/25 text-white text-[10px] font-extrabold px-2 py-0.5 rounded">
                • Vitaminli Sabun
              </span>
            </div>

            {/* Background artistic elements */}
            <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-yellow-300/20 rounded-full blur-2xl pointer-events-none" />
          </div>
        );

      case 'yasam-bilimleri':
        return (
          <div className="w-full h-full bg-gradient-to-br from-emerald-600 via-teal-700 to-cyan-800 p-6 flex flex-col justify-between relative overflow-hidden text-white select-none">
            {/* Box Header Style */}
            <div className="flex items-center justify-between relative z-10">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-white text-emerald-700 font-black flex items-center justify-center text-xs shadow-md border-2 border-emerald-300">
                  NS
                </div>
                <div className="bg-yellow-400 text-slate-950 font-black text-xs px-2.5 py-1 rounded-md tracking-wider">
                  BİLİM SETİ
                </div>
              </div>
              <span className="text-[11px] font-black bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/30">
                YAŞAM BİLİMLERİ
              </span>
            </div>

            {/* Visual Components */}
            <div className="my-auto grid grid-cols-3 gap-2 relative z-10 py-3">
              <div className="bg-emerald-50/90 text-emerald-950 p-2 rounded-xl border border-emerald-300/80 shadow-xs flex flex-col items-center justify-center text-center">
                <Leaf className="w-6 h-6 text-emerald-600 mb-1" />
                <span className="text-[10px] font-black leading-tight">BESİN ZİNCİRİ OYUNU</span>
              </div>
              <div className="bg-emerald-50/90 text-emerald-950 p-2 rounded-xl border border-emerald-300/80 shadow-xs flex flex-col items-center justify-center text-center">
                <Activity className="w-6 h-6 text-rose-600 mb-1" />
                <span className="text-[10px] font-black leading-tight">SİNDİRİM & DAMARLAR</span>
              </div>
              <div className="bg-emerald-50/90 text-emerald-950 p-2 rounded-xl border border-emerald-300/80 shadow-xs flex flex-col items-center justify-center text-center">
                <Layers className="w-6 h-6 text-blue-600 mb-1" />
                <span className="text-[10px] font-black leading-tight">PERİYODİK TABLO</span>
              </div>
            </div>

            {/* Bottom tags */}
            <div className="flex flex-wrap gap-1.5 relative z-10">
              <span className="bg-white/25 text-white text-[10px] font-extrabold px-2 py-0.5 rounded">
                • Besin Piramidi
              </span>
              <span className="bg-white/25 text-white text-[10px] font-extrabold px-2 py-0.5 rounded">
                • Hava Basıncı
              </span>
              <span className="bg-white/25 text-white text-[10px] font-extrabold px-2 py-0.5 rounded">
                • Balon & Lastik
              </span>
              <span className="bg-white/25 text-white text-[10px] font-extrabold px-2 py-0.5 rounded">
                • Tekerlek & Mil Sistemi
              </span>
            </div>

            <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-emerald-300/20 rounded-full blur-2xl pointer-events-none" />
          </div>
        );

      case 'makineler-doga':
        return (
          <div className="w-full h-full bg-gradient-to-br from-blue-600 via-indigo-700 to-cyan-700 p-6 flex flex-col justify-between relative overflow-hidden text-white select-none">
            {/* Box Header Style */}
            <div className="flex items-center justify-between relative z-10">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-white text-blue-700 font-black flex items-center justify-center text-xs shadow-md border-2 border-blue-300">
                  NS
                </div>
                <div className="bg-yellow-400 text-slate-950 font-black text-xs px-2.5 py-1 rounded-md tracking-wider">
                  BİLİM SETİ
                </div>
              </div>
              <span className="text-[11px] font-black bg-white/20 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/30">
                MEKANİK & DOĞA
              </span>
            </div>

            {/* Visual Components */}
            <div className="my-auto grid grid-cols-3 gap-2 relative z-10 py-3">
              <div className="bg-blue-50/90 text-blue-950 p-2 rounded-xl border border-blue-300/80 shadow-xs flex flex-col items-center justify-center text-center">
                <Compass className="w-6 h-6 text-blue-600 mb-1" />
                <span className="text-[10px] font-black leading-tight">DA VINCI GÖVDESİ</span>
              </div>
              <div className="bg-blue-50/90 text-blue-950 p-2 rounded-xl border border-blue-300/80 shadow-xs flex flex-col items-center justify-center text-center">
                <Zap className="w-6 h-6 text-amber-500 mb-1" />
                <span className="text-[10px] font-black leading-tight">SÜPER UÇAK & MOTOR</span>
              </div>
              <div className="bg-blue-50/90 text-blue-950 p-2 rounded-xl border border-blue-300/80 shadow-xs flex flex-col items-center justify-center text-center">
                <Leaf className="w-6 h-6 text-emerald-600 mb-1" />
                <span className="text-[10px] font-black leading-tight">BİTKİLER NASIL BÜYÜR</span>
              </div>
            </div>

            {/* Bottom tags */}
            <div className="flex flex-wrap gap-1.5 relative z-10">
              <span className="bg-white/25 text-white text-[10px] font-extrabold px-2 py-0.5 rounded">
                • Hareketli Asansör
              </span>
              <span className="bg-white/25 text-white text-[10px] font-extrabold px-2 py-0.5 rounded">
                • Fırıldak
              </span>
              <span className="bg-white/25 text-white text-[10px] font-extrabold px-2 py-0.5 rounded">
                • Dondurmaz Ses Düğmeleri
              </span>
              <span className="bg-white/25 text-white text-[10px] font-extrabold px-2 py-0.5 rounded">
                • Tohum & Toprak Kiti
              </span>
            </div>

            <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-blue-300/20 rounded-full blur-2xl pointer-events-none" />
          </div>
        );

      case 'coklu-deney-seti':
      default:
        return (
          <div className="w-full h-full bg-gradient-to-br from-purple-700 via-indigo-900 to-pink-700 p-6 flex flex-col justify-between relative overflow-hidden text-white select-none">
            {/* Box Header Style */}
            <div className="flex items-center justify-between relative z-10">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-white text-brand-purple font-black flex items-center justify-center text-xs shadow-md border-2 border-purple-300">
                  NS
                </div>
                <div className="bg-yellow-400 text-slate-950 font-black text-xs px-2.5 py-1 rounded-md tracking-wider">
                  BİLİM SETİ
                </div>
              </div>
              <span className="text-[11px] font-black bg-rose-500 text-white px-2.5 py-1 rounded-full shadow-xs">
                10'DAN FAZLA DENEY
              </span>
            </div>

            {/* Visual Components */}
            <div className="my-auto grid grid-cols-3 gap-2 relative z-10 py-3">
              <div className="bg-purple-50/90 text-purple-950 p-2 rounded-xl border border-purple-300/80 shadow-xs flex flex-col items-center justify-center text-center">
                <SunMedium className="w-6 h-6 text-pink-600 mb-1" />
                <span className="text-[10px] font-black leading-tight">DÜNYA ÇATISI & GÜNEŞ</span>
              </div>
              <div className="bg-purple-50/90 text-purple-950 p-2 rounded-xl border border-purple-300/80 shadow-xs flex flex-col items-center justify-center text-center">
                <FlaskConical className="w-6 h-6 text-purple-600 mb-1" />
                <span className="text-[10px] font-black leading-tight">YÜZEN CİSİMLER</span>
              </div>
              <div className="bg-purple-50/90 text-purple-950 p-2 rounded-xl border border-purple-300/80 shadow-xs flex flex-col items-center justify-center text-center">
                <Zap className="w-6 h-6 text-amber-500 mb-1" />
                <span className="text-[10px] font-black leading-tight">ELEKTRİK DEVRESİ</span>
              </div>
            </div>

            {/* Bottom tags */}
            <div className="flex flex-wrap gap-1.5 relative z-10">
              <span className="bg-white/25 text-white text-[10px] font-extrabold px-2 py-0.5 rounded">
                • Manyetizma
              </span>
              <span className="bg-white/25 text-white text-[10px] font-extrabold px-2 py-0.5 rounded">
                • Işık Kaynakları
              </span>
              <span className="bg-white/25 text-white text-[10px] font-extrabold px-2 py-0.5 rounded">
                • Ses Nasıl Oluşur?
              </span>
              <span className="bg-white/25 text-white text-[10px] font-extrabold px-2 py-0.5 rounded">
                • Küçük Ormanım Kiti
              </span>
            </div>

            <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-pink-300/20 rounded-full blur-2xl pointer-events-none" />
          </div>
        );
    }
  };

  return (
    <section id="bilim-setleri" className="py-24 bg-white text-slate-900 relative overflow-hidden border-b border-slate-200/80">
      
      {/* Background Subtle Accent Gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-50/70 rounded-full blur-3xl pointer-events-none -z-10 translate-x-1/3 -translate-y-1/4" />
      <div className="absolute bottom-1/3 left-0 w-[500px] h-[500px] bg-orange-50/70 rounded-full blur-3xl pointer-events-none -z-10 -translate-x-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* ========================================================
            1. BÖLÜM BAŞLIĞI & GİRİŞ BANNERI
        ======================================================== */}
        <div className="space-y-8">
          
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100/80 text-brand-purple font-black text-xs border border-purple-200">
              <Sparkles className="w-4 h-4 text-brand-orange" />
              <span>UYGULAMALI STEAM MATERYALLERİ</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              NUTTY SCIENTISTS BİLİM SETLERİ
            </h2>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-orange tracking-tight">
              Bilim Eve de Devam Etsin
            </h3>

            <p className="text-base sm:text-lg text-slate-700 font-bold leading-relaxed">
              Nutty Scientists Bilim Setleri, çocukların bilimi yalnızca izlemekle kalmayıp kendi elleriyle deneyerek keşfetmelerini sağlayan uygulamalı bilim materyalleridir.
            </p>

            <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
              Çocuklar farklı bilim alanlarına ait deneyleri adım adım gerçekleştirirken; gözlem yapma, neden-sonuç ilişkisi kurma, problem çözme, üretme ve keşfetme becerilerini geliştirme fırsatı bulur.
            </p>

            {/* Main Action Pill Highlight */}
            <div className="pt-2">
              <span className="inline-block px-6 py-2.5 rounded-2xl bg-gradient-to-r from-brand-purple to-indigo-600 text-white font-black text-sm sm:text-base shadow-md tracking-wider uppercase">
                Aç. Kur. Dene. Keşfet.
              </span>
            </div>
          </div>

          {/* Hero Banner Box: Bilim sadece okulda değil, her yerde keşfedilir. */}
          <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950 text-white shadow-xl relative overflow-hidden">
            <div className="absolute right-0 top-0 w-80 h-80 bg-brand-orange/20 rounded-full blur-3xl pointer-events-none" />
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-8 space-y-4 text-left">
                <span className="px-3 py-1 rounded-full text-xs font-black bg-amber-400 text-slate-950">
                  DENEYSEL STEAM VİZYONU
                </span>
                <h3 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                  Bilim sadece okulda değil, her yerde keşfedilir.
                </h3>
                <p className="text-base sm:text-lg text-slate-200 font-bold">
                  Kendi deneyini kur, uygula ve bilimin nasıl çalıştığını keşfet.
                </p>
                <p className="text-xs sm:text-sm text-slate-300 max-w-xl font-medium">
                  Güvenli ahşap ve elektronik modüller, adım adım Türkçe kılavuzlar ve yaş gruplarına özel kurgulanmış deneylerle bilimi somutlaştırın.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
                <button
                  onClick={() => openInquiryModalForKit()}
                  className="px-6 py-3.5 rounded-2xl bg-brand-orange hover:bg-brand-orange/90 text-white font-black text-xs sm:text-sm shadow-lg hover:shadow-orange-500/25 transition-all hover:scale-105 flex items-center justify-center gap-2"
                >
                  <span>Bilim Setleri Hakkında Bilgi Al</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    const el = document.getElementById('set-galerisi');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-black text-xs sm:text-sm backdrop-blur-md transition-all flex items-center justify-center gap-2"
                >
                  <span>Set Galerisini İncele</span>
                  <Layers className="w-4 h-4 text-amber-300" />
                </button>
              </div>
            </div>
          </div>

        </div>


        {/* ========================================================
            2. BİLİM SETLERİYLE NELER KEŞFEDİLEBİLİR? (7 Renkli İkon Kartı)
        ======================================================== */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="px-3.5 py-1 rounded-full text-xs font-black bg-orange-100 text-brand-orange">
              KEŞİF ALANLARI
            </span>
            <h3 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Bilim Setleriyle Neler Keşfedilebilir?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              Farklı disiplinlerde tasarlanan uygulamalarla çocuklar bilimin temel taşlarını eğlenerek kavrar.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {SCIENCE_KIT_CATEGORIES.map((cat) => (
              <div 
                key={cat.id}
                className={`p-6 rounded-3xl bg-white border ${cat.borderColor} shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-2xl ${cat.badgeColor} flex items-center justify-center font-black shadow-xs group-hover:scale-110 transition-transform`}>
                      {renderCategoryIcon(cat.iconName, "w-6 h-6")}
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-black border ${cat.badgeColor}`}>
                      STEAM
                    </span>
                  </div>

                  <div>
                    <h4 className="text-base font-black text-slate-900 tracking-tight">
                      {cat.title}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed font-medium">
                      {cat.description}
                    </p>
                  </div>

                  {/* Sample activities */}
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <div className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                      Örnek Çalışmalar:
                    </div>
                    <ul className="space-y-1">
                      {cat.sampleActivities.map((act, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 text-xs text-slate-700 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100">
                  <button
                    onClick={() => openInquiryModalForKit(cat.title)}
                    className="text-xs font-black text-brand-purple hover:text-brand-orange flex items-center gap-1 transition-colors"
                  >
                    <span>Bu Alanda Bilgi Al</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>


        {/* ========================================================
            3. ÇOCUKLAR NELER KAZANIR? (6 Kart)
        ======================================================== */}
        <div className="space-y-8 bg-slate-50/70 p-8 sm:p-12 rounded-3xl border border-slate-200/80">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="px-3.5 py-1 rounded-full text-xs font-black bg-emerald-100 text-emerald-800">
              PEDAGOJİK KAZANIMLAR
            </span>
            <h3 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Çocuklar Neler Kazanır?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              Her deney, zihinsel ve motor becerileri güçlendiren çok yönlü bir öğrenme ortamı oluşturur.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {KIT_BENEFITS.map((benefit) => (
              <div 
                key={benefit.id}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition-all space-y-3"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black border ${benefit.color}`}>
                  {renderCategoryIcon(benefit.iconName, "w-6 h-6")}
                </div>
                <h4 className="text-base font-black text-slate-900">
                  {benefit.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>


        {/* ========================================================
            4. NASIL KULLANILIYOR? (4 Aşamalı Görsel Süreç)
        ======================================================== */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="px-3.5 py-1 rounded-full text-xs font-black bg-blue-100 text-blue-800">
              KULLANIM ADIMLARI
            </span>
            <h3 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Nasıl Kullanılıyor?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              Adım adım yönlendirici tasarımıyla çocuklar deneyleri kendi başlarına güvenle yönetebilir.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {KIT_STEPS.map((step) => (
              <div 
                key={step.stepNumber}
                className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs hover:border-brand-purple transition-all relative space-y-3"
              >
                <div className={`w-12 h-12 rounded-2xl ${step.accentColor} flex items-center justify-center font-black text-lg shadow-sm`}>
                  {step.stepNumber}
                </div>
                <div className="text-xs font-black uppercase text-brand-purple tracking-wider">
                  Adım {step.stepNumber}
                </div>
                <h4 className="text-lg font-black text-slate-900">
                  {step.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>


        {/* ========================================================
            5. BİLİM SETLERİ KİMLER İÇİN? (5 Kart)
        ======================================================== */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="px-3.5 py-1 rounded-full text-xs font-black bg-purple-100 text-brand-purple">
              KULLANIM ALANLARI
            </span>
            <h3 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Bilim Setleri Kimler İçin?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              Bireysel ev kullanımından okullara ve festival atölyelerine kadar geniş uyarlanabilirlik.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {KIT_AUDIENCES.map((aud) => (
              <div 
                key={aud.id}
                className="p-6 rounded-3xl bg-white border border-slate-200 shadow-2xs hover:shadow-md transition-all space-y-3 text-left"
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black border ${aud.bgColor}`}>
                  {renderCategoryIcon(aud.iconName, "w-6 h-6")}
                </div>
                <h4 className="text-base font-black text-slate-900">
                  {aud.title}
                </h4>
                <p className="text-xs text-slate-600 font-medium leading-relaxed">
                  {aud.description}
                </p>
              </div>
            ))}
          </div>
        </div>


        {/* ========================================================
            6. BİLİM SETLERİ GALERİSİ (2x2 Desktop, 1 Sütun Mobil, Lightbox)
        ======================================================== */}
        <div id="set-galerisi" className="space-y-8 pt-4">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="px-3.5 py-1 rounded-full text-xs font-black bg-brand-orange/10 text-brand-orange">
              SET İÇERİKLERİ VE KİTLER
            </span>
            <h3 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Nutty Scientists Bilim Setleri Galerisi
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              Ahşap modüller, montaj elemanları ve güvenli deney kitlerinin detaylarını incelemek için kartlara tıklayabilirsiniz.
            </p>
          </div>

          {/* 2x2 Desktop Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {SCIENCE_KIT_GALLERY.map((kit) => (
              <div 
                key={kit.id}
                onClick={() => setSelectedGalleryItem(kit)}
                className="bg-white rounded-3xl border border-slate-200/90 shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  {/* High Visibility Box Visual */}
                  <div className="w-full h-64 sm:h-72 relative overflow-hidden bg-slate-100">
                    {renderKitVisualBox(kit.id)}
                    
                    {/* Lightbox prompt overlay on hover */}
                    <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="px-4 py-2 rounded-xl bg-white/90 text-slate-900 font-black text-xs flex items-center gap-2 shadow-lg backdrop-blur-sm">
                        <Maximize2 className="w-4 h-4 text-brand-purple" />
                        <span>Kutu ve Deney Detaylarını İncele</span>
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 sm:p-7 space-y-4">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-black text-brand-purple uppercase tracking-wider">
                          Nutty Scientists Orijinal Set
                        </span>
                        <span className="text-[10px] font-black bg-purple-50 text-brand-purple px-2.5 py-0.5 rounded-full border border-purple-200">
                          {kit.subtitle}
                        </span>
                      </div>
                      <h4 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-1">
                        {kit.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed mt-2">
                        {kit.description}
                      </p>
                    </div>

                    {/* Sample Experiments Highlight */}
                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      <div className="text-[11px] font-black uppercase tracking-wider text-slate-400 flex items-center justify-between">
                        <span>Kutu İçeriğindeki Örnek Deneyler:</span>
                        <span className="text-brand-purple font-black">{kit.sampleExperiments.length} Deney & Materyal</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {kit.sampleExperiments.slice(0, 6).map((exp, idx) => (
                          <span 
                            key={idx}
                            className="px-2.5 py-1 rounded-lg bg-slate-50 text-slate-700 font-bold text-[11px] border border-slate-200/80"
                          >
                            {exp}
                          </span>
                        ))}
                        {kit.sampleExperiments.length > 6 && (
                          <span className="px-2.5 py-1 rounded-lg bg-purple-50 text-brand-purple font-bold text-[11px] border border-purple-100">
                            +{kit.sampleExperiments.length - 6} diğer çalışma...
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="px-6 sm:px-7 pb-6 sm:pb-7 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-xs font-black text-slate-500 group-hover:text-brand-purple flex items-center gap-1.5 transition-colors">
                    <span>Tüm İçeriği ve Detayları Gör</span>
                    <ArrowRight className="w-4 h-4 text-brand-orange" />
                  </span>
                  <span className="px-3.5 py-1.5 rounded-xl bg-slate-100 group-hover:bg-brand-purple group-hover:text-white text-slate-700 text-xs font-black transition-colors">
                    Detaylı İncele
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>


        {/* ========================================================
            7. EĞİTSEL İŞLER AKADEMİSİ WORKSHOP BAĞLANTISI
        ======================================================== */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-purple-900 via-[#1b0a2a] to-slate-950 text-white shadow-xl space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4 text-left">
              <span className="px-3.5 py-1 rounded-full text-xs font-black bg-amber-400 text-slate-950">
                ATÖLYE & WORKSHOP UYGULAMALARI
              </span>
              <h3 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                Setten Workshop'a
              </h3>
              <p className="text-base sm:text-lg text-slate-200 font-bold leading-relaxed">
                Bilim Setleri, Eğitsel İşler Akademisi'nin uygulamalı bilim ve STEAM workshoplarında çocukların aktif olarak deney yapabilmeleri için de kullanılabilir.
              </p>
              <p className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed max-w-xl">
                Uzman eğitmenlerimiz eşliğinde yürütülen tematik atölyelerle okullarda, kulüplerde veya kurumsal etkinliklerde her çocuk kendi bilim setini inşa eder.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-center items-start lg:items-end">
              <button
                onClick={() => {
                  if (onScrollToForm) onScrollToForm();
                  else openInquiryModalForKit('Workshop / Atölye');
                }}
                className="px-8 py-4 rounded-2xl bg-brand-orange hover:bg-brand-orange/90 text-white font-black text-sm sm:text-base shadow-lg hover:shadow-orange-500/25 transition-all hover:scale-105 flex items-center gap-2"
              >
                <span>Bilim Workshoplarını İncele</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

          </div>

          {/* 8 Workshop Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-4 border-t border-white/10">
            {WORKSHOP_LIST.map((ws, idx) => (
              <div 
                key={idx}
                className="p-3.5 rounded-2xl bg-white/10 border border-white/10 hover:bg-white/15 transition-colors flex items-center gap-2.5"
              >
                <div className="w-8 h-8 rounded-xl bg-white/20 text-amber-300 flex items-center justify-center flex-shrink-0">
                  {renderCategoryIcon(ws.icon, "w-4 h-4")}
                </div>
                <div className="text-xs font-bold text-white leading-snug truncate">
                  {ws.title}
                </div>
              </div>
            ))}
          </div>
        </div>


        {/* ========================================================
            8. BİLGİ TALEBİ PANELİ / BİLİM SETİ FORMU
        ======================================================== */}
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-50 border border-slate-200/90 shadow-sm text-center space-y-6">
          <div className="max-w-2xl mx-auto space-y-2">
            <span className="px-3.5 py-1 rounded-full text-xs font-black bg-purple-100 text-brand-purple">
              SET BİLGİ VE TEMİN TALEBİ
            </span>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Nutty Scientists Bilim Setleri Hakkında Bilgi Alın
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              Bireysel kullanım, sınıf setleri veya kurumsal atölye projeleri için bizimle iletişime geçin.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={() => openInquiryModalForKit()}
              className="px-8 py-4 rounded-2xl bg-brand-purple hover:bg-brand-purple/90 text-white font-black text-sm sm:text-base shadow-lg hover:shadow-purple-500/25 transition-all hover:scale-105 flex items-center gap-2"
            >
              <Sparkles className="w-5 h-5 text-brand-yellow" />
              <span>Bilim Setleri Hakkında Bilgi Al</span>
            </button>
            <button
              onClick={() => {
                if (onScrollToForm) onScrollToForm();
              }}
              className="px-8 py-4 rounded-2xl bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-black text-sm sm:text-base shadow-xs transition-all flex items-center gap-2"
            >
              <span>Etkinlik & Gösteri Formuna Git</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>


      {/* ========================================================
          LIGHTBOX MODAL FOR GALLERY ITEM
      ======================================================== */}
      {selectedGalleryItem && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl relative">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedGalleryItem(null)}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-slate-900/60 text-white hover:bg-slate-900 flex items-center justify-center transition-colors backdrop-blur-md"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Box Visual */}
            <div className="w-full h-64 sm:h-72 relative overflow-hidden bg-slate-100">
              {renderKitVisualBox(selectedGalleryItem.id)}
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <span className="px-3 py-1 rounded-full text-xs font-black bg-brand-orange text-white">
                  {selectedGalleryItem.badge}
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
                  {selectedGalleryItem.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-700 font-medium leading-relaxed mt-2">
                  {selectedGalleryItem.description}
                </p>
              </div>

              {/* Full Experiments List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black uppercase text-slate-900 tracking-wider">
                    Sette Yer Alan Uygulamalar & Deneyler ({selectedGalleryItem.sampleExperiments.length})
                  </h4>
                  <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                    Tüm Ahşap & Elektronik Materyaller Dahil
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedGalleryItem.sampleExperiments.map((exp, idx) => (
                    <div 
                      key={idx}
                      className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center gap-2.5 text-xs text-slate-800 font-bold"
                    >
                      <CheckCircle2 className="w-4 h-4 text-brand-purple flex-shrink-0" />
                      <span>{exp}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons in Modal */}
              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3 justify-end">
                <button
                  onClick={() => setSelectedGalleryItem(null)}
                  className="px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-black transition-colors"
                >
                  Kapat
                </button>
                <button
                  onClick={() => {
                    const title = selectedGalleryItem.title;
                    setSelectedGalleryItem(null);
                    openInquiryModalForKit(title);
                  }}
                  className="px-6 py-3 rounded-xl bg-brand-purple hover:bg-brand-purple/90 text-white text-xs font-black transition-colors flex items-center justify-center gap-2"
                >
                  <span>Bu Set İçin Bilgi Talebi Gönder</span>
                  <ArrowRight className="w-4 h-4 text-brand-yellow" />
                </button>
              </div>

            </div>

          </div>
        </div>
      )}


      {/* ========================================================
          INQUIRY MODAL SPECIFIC FOR SCIENCE KITS
      ======================================================== */}
      {isKitModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl relative p-6 sm:p-8">
            
            {/* Close Button */}
            <button
              onClick={() => setIsKitModalOpen(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {kitFormSubmitted ? (
              <div className="text-center py-8 space-y-4 animate-fadeIn">
                <div className="w-14 h-14 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-md">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-black text-emerald-900">
                  Talebiniz Başarıyla Alındı!
                </h3>
                <p className="text-xs sm:text-sm text-emerald-700 max-w-md mx-auto leading-relaxed">
                  Nutty Scientists Bilim Setleri hakkındaki talebiniz danışmanlarımıza iletildi. En kısa sürede sizinle iletişime geçeceğiz.
                </p>
                <button
                  onClick={() => setIsKitModalOpen(false)}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black transition-colors"
                >
                  Tamam
                </button>
              </div>
            ) : (
              <form onSubmit={handleKitFormSubmit} className="space-y-4 text-left">
                
                <div>
                  <span className="px-3 py-1 rounded-full text-xs font-black bg-purple-100 text-brand-purple">
                    BİLGİ & TEMİN TALEBİ
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mt-2">
                    Nutty Scientists Bilim Setleri
                  </h3>
                  <p className="text-xs text-slate-600 font-medium mt-1">
                    Bilim setlerimiz ve atölye çözümlerimiz hakkında detaylı bilgi almak için bilgilerinizi iletin.
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  
                  {/* Ad Soyad */}
                  <div>
                    <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                      Ad Soyad *
                    </label>
                    <input
                      type="text"
                      required
                      value={kitFormData.fullName}
                      onChange={(e) => setKitFormData(prev => ({ ...prev, fullName: e.target.value }))}
                      placeholder="Adınız ve Soyadınız"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Telefon */}
                    <div>
                      <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                        Telefon *
                      </label>
                      <input
                        type="tel"
                        required
                        value={kitFormData.phone}
                        onChange={(e) => setKitFormData(prev => ({ ...prev, phone: e.target.value }))}
                        placeholder="05XX XXX XX XX"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple"
                      />
                    </div>

                    {/* E-posta */}
                    <div>
                      <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                        E-posta *
                      </label>
                      <input
                        type="email"
                        required
                        value={kitFormData.email}
                        onChange={(e) => setKitFormData(prev => ({ ...prev, email: e.target.value }))}
                        placeholder="ornek@alanadi.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* Çocuğun Yaşı */}
                    <div>
                      <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                        Çocuğun Yaşı / Yaş Grubu
                      </label>
                      <input
                        type="text"
                        value={kitFormData.childAge}
                        onChange={(e) => setKitFormData(prev => ({ ...prev, childAge: e.target.value }))}
                        placeholder="Örn: 8 Yaşında, 4. Sınıf vb."
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple"
                      />
                    </div>

                    {/* Kullanım Amacı */}
                    <div>
                      <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                        Kullanım Amacı
                      </label>
                      <select
                        value={kitFormData.intendedUse}
                        onChange={(e) => setKitFormData(prev => ({ ...prev, intendedUse: e.target.value }))}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple"
                      >
                        <option value="Ev Kullanımı">Ev Kullanımı</option>
                        <option value="Okul">Okul</option>
                        <option value="Workshop">Workshop</option>
                        <option value="Kurum">Kurum</option>
                        <option value="Diğer">Diğer</option>
                      </select>
                    </div>
                  </div>

                  {/* İlgilenilen Alan */}
                  <div>
                    <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                      İlgilenilen Alan *
                    </label>
                    <select
                      value={kitFormData.interestedField}
                      onChange={(e) => setKitFormData(prev => ({ ...prev, interestedField: e.target.value }))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-purple-50/50 text-xs font-black text-brand-purple focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple"
                    >
                      <option value="Genel Bilim Seti">Genel Bilim Seti (Çoklu Deney Kiti)</option>
                      <option value="Fizik & Enerji">Fizik & Enerji</option>
                      <option value="Doğa & Yaşam">Doğa & Yaşam</option>
                      <option value="İnsan Vücudu">İnsan Vücudu</option>
                      <option value="Elektrik & Mekanik">Elektrik & Mekanik</option>
                      <option value="Kimya">Kimya</option>
                      <option value="Karar Vermedim">Karar Vermedim (Öneri İstiyorum)</option>
                    </select>
                  </div>

                  {/* Mesaj */}
                  <div>
                    <label className="block text-[11px] font-black text-slate-700 uppercase tracking-wider mb-1">
                      Mesajınız
                    </label>
                    <textarea
                      rows={2}
                      value={kitFormData.message}
                      onChange={(e) => setKitFormData(prev => ({ ...prev, message: e.target.value }))}
                      placeholder="Sorularınız, adet bilgisi veya özel notlarınız..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple resize-none"
                    />
                  </div>

                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isKitSubmitting}
                  className="w-full py-3.5 rounded-2xl bg-brand-purple hover:bg-brand-purple/90 text-white font-black text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 mt-2"
                >
                  {isKitSubmitting ? (
                    <span>Talebiniz İletiliyor...</span>
                  ) : (
                    <>
                      <span>Bilgi Talebi Gönder</span>
                      <Send className="w-4 h-4 text-brand-yellow" />
                    </>
                  )}
                </button>

                <p className="text-[10px] text-center text-slate-400 font-medium">
                  Bilgileriniz sadece bilim seti danışmanlığı kapsamında kullanılacaktır.
                </p>

              </form>
            )}

          </div>
        </div>
      )}

    </section>
  );
};
