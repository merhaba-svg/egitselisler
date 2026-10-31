import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, MessageCircle, Sparkles, Star, Users, Brain, 
  Compass, CheckCircle2, ChevronRight, Send, ArrowRight, 
  Bookmark, Award, Feather, Heart, Coffee, Quote, Film,
  Mic, Music, Palette, Scale, HelpCircle, FileText, Check,
  Clock, ShieldCheck, Phone, ArrowUpRight, Lock
} from 'lucide-react';
import { BookClubService } from '../services/bookClubService';
import { BookClubRegistrationFormData } from '../types/bookClubTypes';
import { BookClubAdminModal } from '../components/bookClub/BookClubAdminModal';

export const BookClubPage: React.FC = () => {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [formData, setFormData] = useState<BookClubRegistrationFormData>({
    studentName: '',
    grade: '7. Sınıf',
    age: '13',
    parentName: '',
    phone: '',
    email: '',
    preferredGroup: 'ortaokul',
    favoriteGenres: '',
    previousClubExperience: 'Hayır',
    extraNotes: ''
  });

  // Passport Mockup interactive state
  const [passportActiveTab, setPassportActiveTab] = useState<'ortaokul' | 'lise'>('ortaokul');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      BookClubService.registerNewLead(formData);
      setIsSubmitted(true);
      // Reset form
      setFormData({
        studentName: '',
        grade: '7. Sınıf',
        age: '13',
        parentName: '',
        phone: '',
        email: '',
        preferredGroup: 'ortaokul',
        favoriteGenres: '',
        previousClubExperience: 'Hayır',
        extraNotes: ''
      });
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FCFAF6] text-slate-800 selection:bg-orange-200 selection:text-purple-900 font-sans">
      
      {/* Top Floating Mini Bar for Admin & Breadcrumb */}
      <div className="bg-purple-950 text-purple-200 text-xs py-2 px-4 sm:px-8 border-b border-purple-900/60 sticky top-0 z-40 backdrop-blur-md bg-purple-950/90">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link to="/" className="hover:text-white transition-colors">Anasayfa</Link>
            <span>/</span>
            <Link to="/seminerler" className="hover:text-white transition-colors">Workshoplar</Link>
            <span>/</span>
            <span className="text-amber-400 font-bold">Oku • Düşün • Konuş</span>
          </div>

          <button
            onClick={() => setIsAdminOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold transition-all border border-white/20 hover:border-amber-400"
          >
            <Lock className="w-3 h-3 text-amber-300" />
            <span>Kitap Kulübü Paneli</span>
          </button>
        </div>
      </div>

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28">
        {/* Soft Background Accents */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-orange-200/40 via-purple-200/30 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-gradient-to-tr from-amber-200/40 via-purple-100/30 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column: Headlines & CTAs */}
            <div className="lg:col-span-7 space-y-8">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-gradient-to-r from-purple-100 via-orange-100 to-amber-100 border border-purple-200/60 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                <span className="text-xs font-black uppercase tracking-wider text-purple-950">
                  Eğitsel İşler Akademisi • Kitap & Fikir Kulübü
                </span>
              </div>

              {/* Main Title */}
              <div className="space-y-3">
                <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight text-purple-950 leading-[1.05]">
                  Oku <span className="text-orange-500">•</span> Düşün <span className="text-amber-500">•</span> Konuş
                </h1>
                <p className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-purple-800 via-brand-purple to-orange-600 bg-clip-text text-transparent">
                  Ortaokul ve Lise Öğrencileri İçin Kitap & Fikir Kulübü
                </p>
              </div>

              {/* Description */}
              <div className="space-y-4 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                <p>
                  Kitap okumak yalnızca bir hikâyeyi takip etmek değildir. Bir karakteri anlamak, bir fikri sorgulamak, farklı bakış açılarını görmek ve kendi düşüncelerimizi ifade edebilmek de okuma sürecinin önemli bir parçasıdır.
                </p>
                <p className="p-4 rounded-2xl bg-white/80 border border-purple-100/80 shadow-xs text-slate-700 text-sm sm:text-base border-l-4 border-l-orange-500">
                  <strong>Oku • Düşün • Konuş Kitap Kulübü</strong>, ortaokul ve lise öğrencilerinin düzenli kitap okuma alışkanlığı kazanmalarını; okudukları üzerine düşünmelerini, fikirlerini paylaşmalarını ve kendilerini daha rahat ifade edebilmelerini desteklemek amacıyla oluşturulmuştur.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => scrollToSection('on-kayit')}
                  className="px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-700 via-brand-purple to-purple-900 text-white font-black text-sm sm:text-base shadow-xl shadow-purple-900/20 hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2 group"
                >
                  <span>Kulübe Katıl</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => scrollToSection('kulup-modeli')}
                  className="px-8 py-4 rounded-2xl bg-white border-2 border-purple-200 text-purple-900 font-black text-sm sm:text-base hover:bg-purple-50 hover:border-purple-300 transition-all shadow-xs"
                >
                  Detaylı Bilgi Al
                </button>
              </div>

              {/* Quick Highlights */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-200/70">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-sm">
                    📚
                  </div>
                  <div>
                    <div className="text-xs font-black text-slate-900">Seçkin Kitaplar</div>
                    <div className="text-[11px] text-slate-500">Yaşa Uygun Seçki</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-purple-100 flex items-center justify-center text-purple-600 font-bold text-sm">
                    💡
                  </div>
                  <div>
                    <div className="text-xs font-black text-slate-900">Genç Moderatör</div>
                    <div className="text-[11px] text-slate-500">Dinamik İletişim</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600 font-bold text-sm">
                    🎓
                  </div>
                  <div>
                    <div className="text-xs font-black text-slate-900">Okuma Pasaportu</div>
                    <div className="text-[11px] text-slate-500">Katılım Belgesi</div>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Visual Card Mockup */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md">
                
                {/* Visual Glow */}
                <div className="absolute -inset-4 bg-gradient-to-r from-orange-400/30 via-purple-500/20 to-amber-400/30 rounded-[2.5rem] blur-xl opacity-70" />

                {/* Main Card */}
                <div className="relative bg-white rounded-[2rem] p-6 sm:p-8 border border-purple-100 shadow-2xl space-y-6">
                  
                  {/* Card Header Image / Badge */}
                  <div className="relative h-48 rounded-2xl overflow-hidden bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-950 p-6 flex flex-col justify-between text-white">
                    <img 
                      src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=800" 
                      alt="Kitap Kulübü Gençler" 
                      className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay"
                    />
                    <div className="relative z-10 flex justify-between items-start">
                      <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[10px] font-black tracking-widest uppercase text-amber-300">
                        Dönem Buluşmaları
                      </span>
                      <span className="text-2xl">✨</span>
                    </div>

                    <div className="relative z-10 space-y-1">
                      <div className="text-xs text-purple-200 font-medium">Birlikte Okuyor, Özgürce Tartışıyoruz</div>
                      <div className="text-xl font-black">Genç Edebiyat & Fikir Topluluğu</div>
                    </div>
                  </div>

                  {/* Interactive Quote / Book Preview */}
                  <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/60 space-y-2">
                    <div className="flex items-center gap-2 text-xs font-black text-amber-900">
                      <Quote className="w-4 h-4 text-orange-500" />
                      <span>Bu Ayın Odak Sorusu:</span>
                    </div>
                    <p className="text-xs text-slate-700 italic leading-relaxed">
                      "Bir karakterin yerinde sen olsaydın, adaleti mi yoksa kuralları mı seçerdin?"
                    </p>
                  </div>

                  {/* Interactive Chips */}
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Kulüp Ayrıcalıkları:</div>
                    <div className="flex flex-wrap gap-2">
                      {['Özgür Tartışma', 'Karakter Mahkemesi', 'Alternatif Son', 'Okuma Pasaportu', 'Fikir Savunma'].map((tag, i) => (
                        <span key={i} className="px-3 py-1 rounded-xl bg-purple-50 text-purple-900 text-xs font-bold border border-purple-100">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Quick Register Trigger */}
                  <button
                    onClick={() => scrollToSection('on-kayit')}
                    className="w-full py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md shadow-orange-500/20"
                  >
                    Hemen Başvur & Yerinizi Ayırtın
                  </button>

                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. KULÜPTE NELER YAPIYORUZ? */}
      <section className="py-20 bg-white border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-purple-100 text-brand-purple font-black text-xs uppercase tracking-widest">
              Buluşma Dinamikleri
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-purple-950 tracking-tight">
              Kulüpte Neler Yapıyoruz?
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Her dönem yaş grubuna uygun kitaplar seçiyoruz. Öğrenciler belirlenen süre içerisinde kitabı okuyor ve ardından düzenlenen <strong>Kitap Buluşması</strong>’nda bir araya geliyor.
            </p>
          </div>

          {/* 6 Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {[
              {
                title: 'Karakterleri Değerlendiriyoruz',
                desc: 'Karakterlerin motivasyonlarını, zaaflarını, dönüm noktalarını ve aldıkları kararların ardındaki psikolojiyi derinlemesine inceliyoruz.',
                icon: '🎭',
                color: 'purple'
              },
              {
                title: 'Kitabın Ana Fikirlerini Tartışıyoruz',
                desc: 'Eserin görünür hikâyesinin ardındaki felsefi, toplumsal veya ahlaki temaları birlikte sorguluyor ve farklı pencerelerden bakıyoruz.',
                icon: '💡',
                color: 'orange'
              },
              {
                title: 'Farklı Bakış Açılarını Karşılaştırıyoruz',
                desc: 'Aynı olay örgüsünün iki farklı öğrenci tarafından nasıl yorumlandığını dinliyor, fikir çeşitliliğine saygı duymayı öğreniyoruz.',
                icon: '⚖️',
                color: 'amber'
              },
              {
                title: 'Hikâyedeki Kararlar Üzerine Konuşuyoruz',
                desc: 'Karakterin karşılaştığı ikilemlerde "Sen olsaydın ne yapardın?" sorusuyla empati kuruyor ve etik seçimleri tartışıyoruz.',
                icon: '🤔',
                color: 'indigo'
              },
              {
                title: 'Kendi Yorumlarımızı Paylaşıyoruz',
                desc: 'Kitap hakkında söz alıp konuşarak topluluk önünde rahatça kendini ifade etme, savını kanıtlama ve fikir üretme pratiği yapıyoruz.',
                icon: '🗣️',
                color: 'emerald'
              },
              {
                title: 'Günlük Hayat ile Bağlantı Kuruyoruz',
                desc: 'Kitapta okuduğumuz durumların bugün kendi okulumuzda, arkadaşlıklarımızda ve geleceğimizde nasıl karşılık bulduğunu keşfediyoruz.',
                icon: '🌍',
                color: 'rose'
              }
            ].map((item, idx) => (
              <div 
                key={idx}
                className="bg-[#FCFAF6] rounded-3xl p-7 border border-slate-200/80 hover:border-brand-purple/40 hover:shadow-xl hover:-translate-y-1 transition-all group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-white shadow-xs border border-slate-200/60 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-black text-slate-900 group-hover:text-brand-purple transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-200/50 flex items-center gap-1.5 text-xs font-bold text-purple-700">
                  <span>İnteraktif Atölye Parçası</span>
                  <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}

          </div>

          {/* Vurgu Metni Banner */}
          <div className="mt-14 p-8 rounded-3xl bg-gradient-to-r from-purple-900 via-brand-purple to-purple-950 text-white shadow-xl text-center max-w-4xl mx-auto space-y-2 border border-purple-800">
            <span className="text-2xl">✨</span>
            <h3 className="text-xl sm:text-2xl font-black tracking-tight text-amber-300">
              Bizim İçin Temel Amaç
            </h3>
            <p className="text-base sm:text-lg text-purple-100 font-medium max-w-2xl mx-auto leading-relaxed">
              Amacımız öğrencinin bir kitabı yalnızca bitirmesi değil, okuduğu üzerine düşünmesi ve kendi fikrini oluşturabilmesidir.
            </p>
          </div>

        </div>
      </section>

      {/* 3. NASIL İLERLİYOR? (4-Step Timeline) */}
      <section className="py-20 bg-[#FCFAF6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 text-orange-800 font-black text-xs uppercase tracking-widest">
              Süreç Adımları
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-purple-950 tracking-tight">
              Nasıl İlerliyor?
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              4 adımda planlı, keyifli ve sürdürülebilir bir kitap kulübü yolculuğu.
            </p>
          </div>

          {/* Timeline Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            
            {[
              {
                step: '01',
                title: 'Kitabımızı Seçiyoruz',
                desc: 'Her ay veya belirlenen dönem içerisinde yaş grubuna (ortaokul / lise) uygun, merak uyandıran ve tartışmaya açık bir kitap belirlenir.',
                icon: '📖',
                badge: 'Seçim & Hazırlık'
              },
              {
                step: '02',
                title: 'Okuma Süreci Başlıyor',
                desc: 'Öğrencilere kitabı tamamlamaları için belirli bir süre (3–4 hafta) verilir. İstenirse küçük haftalık okuma hedefleri paylaşılır.',
                icon: '⏳',
                badge: 'Kişisel Okuma'
              },
              {
                step: '03',
                title: 'Kitap Buluşmasında Bir Araya Geliyoruz',
                desc: 'Grup halinde tartışma ve paylaşım buluşması gerçekleştirilir. Her öğrenci rahatça konuşabilir, soru sorabilir ve düşüncesini paylaşır.',
                icon: '☕',
                badge: 'Buluşma & Tartışma'
              },
              {
                step: '04',
                title: 'Yaratıcı Bir Çalışmayla Tamamlıyoruz',
                desc: 'Her kitap sonunda Karakter Mahkemesi, Alternatif Son veya Kitabın Playlist’i gibi yaratıcı ve eğlenceli bir etkinlik yapılır.',
                icon: '🎨',
                badge: 'Yaratıcı Atölye'
              }
            ].map((item, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs relative flex flex-col justify-between hover:shadow-lg transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-black text-purple-950/20 group-hover:text-orange-500 transition-colors">
                      {item.step}
                    </span>
                    <span className="w-12 h-12 rounded-2xl bg-purple-50 text-brand-purple flex items-center justify-center text-xl font-bold">
                      {item.icon}
                    </span>
                  </div>

                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-black uppercase tracking-wider mb-2">
                    {item.badge}
                  </span>

                  <h3 className="text-base sm:text-lg font-black text-slate-900 mb-2">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-orange-600">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Adım Tamamlandı</span>
                </div>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* 4. YAŞ GRUPLARI (2 Large Distinctive Cards) */}
      <section className="py-20 bg-white border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 font-black text-xs uppercase tracking-widest">
              Hedef Kitle & Seviyeler
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-purple-950 tracking-tight">
              Yaş Grupları ve Odak Alanları
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              Gelişim evrelerine göre özelleştirilmiş, pedagojik olarak yapılandırılmış iki ayrı kulüp grubu.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* KART 1: Ortaokul Kitap Kulübü */}
            <div className="bg-gradient-to-b from-orange-50/50 via-white to-white rounded-[2.5rem] p-8 sm:p-10 border-2 border-orange-200/80 shadow-md relative overflow-hidden flex flex-col justify-between">
              <div className="space-y-6">
                
                <div className="flex items-center justify-between">
                  <span className="px-4 py-1.5 rounded-full bg-orange-500 text-white font-black text-xs uppercase tracking-widest shadow-xs">
                    6.–8. Sınıflar
                  </span>
                  <span className="text-2xl">🌱</span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-black text-purple-950 mb-2">
                    Ortaokul Kitap Kulübü
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Okumayı bir zorunluluk olmaktan çıkarıp eğlenceli bir keşfe dönüştüren, hayal gücünü ve ifade becerisini besleyen özel program.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="text-xs font-black uppercase tracking-wider text-slate-400">
                    Öne Çıkan Gelişim Başlıkları:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {[
                      'Okuma alışkanlığı kazanma',
                      'Hikâyeyi ve kurguyu anlama',
                      'Karakterleri yorumlama',
                      'Ana fikir ve mesajı bulma',
                      'Kelime dağarcığını zenginleştirme',
                      'Düşüncelerini sözlü ifade etme',
                      'Eğlenceli ve oyunlaştırılmış etkinlikler'
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 p-2.5 rounded-xl bg-orange-100/50 text-xs font-bold text-slate-800 border border-orange-200/40">
                        <Check className="w-3.5 h-3.5 text-orange-600 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              <div className="pt-6 mt-8 border-t border-orange-100 flex items-center justify-between">
                <span className="text-xs font-bold text-orange-800">
                  Ayda 1 Kitap Buluşması & Oyunlu Atölye
                </span>
                <button
                  onClick={() => {
                    setFormData(prev => ({ ...prev, preferredGroup: 'ortaokul' }));
                    scrollToSection('on-kayit');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs transition-colors shadow-xs"
                >
                  Ortaokul Grubuna Kayıt
                </button>
              </div>
            </div>

            {/* KART 2: Lise Kitap & Fikir Kulübü */}
            <div className="bg-gradient-to-b from-purple-50/50 via-white to-white rounded-[2.5rem] p-8 sm:p-10 border-2 border-purple-200/80 shadow-md relative overflow-hidden flex flex-col justify-between">
              <div className="space-y-6">
                
                <div className="flex items-center justify-between">
                  <span className="px-4 py-1.5 rounded-full bg-brand-purple text-white font-black text-xs uppercase tracking-widest shadow-xs">
                    9.–12. Sınıflar
                  </span>
                  <span className="text-2xl">🧠</span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-black text-purple-950 mb-2">
                    Lise Kitap & Fikir Kulübü
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Yalnızca edebi eserleri okumakla kalmayıp; felsefi, toplumsal ve bireysel temaları sorgulayan, entelektüel derinlik kazandıran fikir platformu.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="text-xs font-black uppercase tracking-wider text-slate-400">
                    Ele Alınan Temalar & Yetkinlikler:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Kimlik & Benlik',
                      'Özgürlük',
                      'Adalet',
                      'Toplum & Birey',
                      'Psikoloji',
                      'İlişkiler & Bağlar',
                      'Teknoloji & Gelecek',
                      'Başarı Tanımı',
                      'Fikir Savunma Becerisi'
                    ].map((item, i) => (
                      <span key={i} className="px-3 py-1.5 rounded-xl bg-purple-100/60 text-purple-900 text-xs font-bold border border-purple-200/50">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-xs text-purple-950 p-4 rounded-2xl bg-purple-100/40 border border-purple-200/60 leading-relaxed font-medium">
                  <strong>Not:</strong> Lise grubunda amaç yalnızca edebi eserleri değerlendirmek değil, öğrencinin yorumlama, sorgulama ve fikir savunma becerisini geliştirmektir.
                </p>

              </div>

              <div className="pt-6 mt-8 border-t border-purple-100 flex items-center justify-between">
                <span className="text-xs font-bold text-purple-800">
                  Ayda 1 Buluşma & Karşılaştırmalı Edebiyat Atölyesi
                </span>
                <button
                  onClick={() => {
                    setFormData(prev => ({ ...prev, preferredGroup: 'lise' }));
                    scrollToSection('on-kayit');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-brand-purple hover:bg-purple-800 text-white font-bold text-xs transition-colors shadow-xs"
                >
                  Lise Grubuna Kayıt
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 5. KULÜP BULUŞMALARINDA NELER OLABİLİR? (10 Fun Cards) */}
      <section className="py-20 bg-[#FCFAF6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-purple-100 text-brand-purple font-black text-xs uppercase tracking-widest">
              İnteraktif Formatlar
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-purple-950 tracking-tight">
              Kulüp Buluşmalarında Neler Olabilir?
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              Sıkıcı ders formatından uzak; enerjik, yaratıcı ve her öğrenciye söz hakkı tanıyan 10 eğlenceli etkinlik.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            
            {[
              {
                title: 'Bir Cümleyle Kitap',
                desc: 'Her öğrenci kitabı veya onda bıraktığı en baskın duyguyu tek cümleyle anlatır.',
                icon: '💬'
              },
              {
                title: 'Karakter Mahkemesi',
                desc: 'Bir karakterin yaptığı seçim tartışılır. Bir grup savunur, diğer grup eleştirir.',
                icon: '⚖️'
              },
              {
                title: 'Sen Olsaydın?',
                desc: 'Öğrencilere kritik bir karar sorulur: “Sen onun yerinde olsaydın ne yapardın?”',
                icon: '🤔'
              },
              {
                title: 'Alternatif Son',
                desc: 'Öğrenciler kitabın sonunu kendi yaratıcı hayal güçleriyle yeniden yazar.',
                icon: '✍️'
              },
              {
                title: 'Kitaptan Filme',
                desc: 'Film uyarlaması olan eserlerde kitap ve film sahneleri karşılaştırılır.',
                icon: '🎬'
              },
              {
                title: 'Kitabı Bana Sat',
                desc: 'Öğrenci, kitabı okumamış arkadaşını 60 saniye içinde okumaya ikna etmeye çalışır.',
                icon: '🎯'
              },
              {
                title: 'Favori Alıntım',
                desc: 'Öğrenciler kendilerini en çok etkileyen bir bölümü seçer ve nedenini açıklar.',
                icon: '⭐'
              },
              {
                title: 'Karakterle Röportaj',
                desc: 'Bir öğrenci karakter rolüne girer, diğer öğrenciler ona merak edilen soruları sorar.',
                icon: '🎙️'
              },
              {
                title: 'Kitabın Playlist’i',
                desc: 'Öğrenciler kitaba ve karakterlerin ruh haline uygun birkaç şarkı seçer.',
                icon: '🎵'
              },
              {
                title: 'Kapak Tasarla',
                desc: 'Öğrenciler kitabı ve vermek istediği mesajı anlatan yeni bir kapak tasarlar.',
                icon: '🎨'
              }
            ].map((card, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-2xs hover:shadow-md hover:border-brand-purple/40 transition-all flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="text-3xl mb-1">{card.icon}</div>
                  <h3 className="text-sm font-black text-slate-900 leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* 6. NEDEN BU KULÜP? (10 Kazanım İkonlu Kart) */}
      <section className="py-20 bg-white border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 text-orange-800 font-black text-xs uppercase tracking-widest">
              Kazanımlar & Değerler
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-purple-950 tracking-tight">
              Neden Oku • Düşün • Konuş?
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              Çünkü düzenli kitap okumak kadar, okunan kitap hakkında konuşabilmek ve fikir üretebilmek de önemlidir.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            
            {[
              { title: 'Düzenli Okuma Alışkanlığı', icon: <BookOpen className="w-5 h-5 text-orange-500" /> },
              { title: 'Okuduğunu Derinlemesine Anlama', icon: <Brain className="w-5 h-5 text-purple-600" /> },
              { title: 'Eleştirel Düşünme Becerisi', icon: <Sparkles className="w-5 h-5 text-amber-500" /> },
              { title: 'Farklı Görüşlere Saygı', icon: <Heart className="w-5 h-5 text-rose-500" /> },
              { title: 'Yorum Yapabilme Yetkinliği', icon: <Feather className="w-5 h-5 text-indigo-500" /> },
              { title: 'Topluluk Önünde Konuşma', icon: <Mic className="w-5 h-5 text-emerald-500" /> },
              { title: 'Kendini Rahatça İfade Etme', icon: <MessageCircle className="w-5 h-5 text-blue-500" /> },
              { title: 'Zengin Kelime Dağarcığı', icon: <Bookmark className="w-5 h-5 text-purple-500" /> },
              { title: 'Özgüven & Kendine İnanç', icon: <Award className="w-5 h-5 text-amber-600" /> },
              { title: 'Kültürel & Entelektüel Farkındalık', icon: <Compass className="w-5 h-5 text-orange-600" /> }
            ].map((gain, i) => (
              <div 
                key={i}
                className="bg-[#FCFAF6] rounded-2xl p-5 border border-slate-200/80 shadow-2xs hover:shadow-md hover:bg-white transition-all text-center flex flex-col items-center justify-center space-y-3"
              >
                <div className="w-11 h-11 rounded-2xl bg-white shadow-xs border border-slate-200/50 flex items-center justify-center">
                  {gain.icon}
                </div>
                <h3 className="text-xs font-bold text-slate-800 leading-snug">
                  {gain.title}
                </h3>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* 7. KULÜBÜ KİM YÜRÜTÜYOR? (Moderatör Profil Kartı) */}
      <section className="py-20 bg-[#FCFAF6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-white rounded-[2.5rem] p-8 sm:p-12 border border-purple-100 shadow-xl max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Profil Placeholder / Fotoğraf Alanı */}
              <div className="lg:col-span-4 text-center space-y-4">
                <div className="relative mx-auto w-44 h-44 rounded-3xl bg-gradient-to-tr from-purple-800 via-brand-purple to-orange-500 p-1.5 shadow-2xl">
                  <div className="w-full h-full rounded-[1.3rem] bg-slate-100 overflow-hidden flex flex-col items-center justify-center text-slate-400 relative">
                    <img 
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=500" 
                      alt="Kulüp Moderatörü" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-purple-950/20" />
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-black text-slate-900">Kulüp Moderatörümüz</h3>
                  <p className="text-xs font-bold text-brand-purple">
                    Karşılaştırmalı Edebiyat 3. Sınıf Öğrencisi
                  </p>
                  <span className="inline-block mt-2 px-3 py-1 bg-purple-50 text-purple-900 text-[11px] font-bold rounded-full border border-purple-200">
                    Genç & Dinamik Rehberlik
                  </span>
                </div>
              </div>

              {/* Açıklama & Görevler */}
              <div className="lg:col-span-8 space-y-6">
                <div className="space-y-3">
                  <span className="text-xs font-black uppercase tracking-widest text-orange-600">
                    Samimi, Eşitlikçi ve Güvenli Ortam
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-purple-950">
                    Genç Moderatör – Öğrenci Buluşması
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Kulüp, üniversitede <strong>Karşılaştırmalı Edebiyat eğitimi alan 3. sınıf öğrencisi</strong> bir moderatör tarafından yürütülmektedir.
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Bu nedenle kulübün yaklaşımı klasik bir öğretmen–öğrenci hiyerarşisinden çok, öğrencilerin kendilerini yargılanmadan rahat hissedebilecekleri, fikirlerini cesaretle savunabilecekleri samimi bir kültür ortamıdır.
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-black uppercase tracking-wider text-slate-400">
                    Moderasyon Süreci & Görevler:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                    {[
                      'Yaş grubuna uygun kitap seçimlerine katkı sağlamak',
                      'Tartışma ve soru setlerini önceden hazırlamak',
                      'Buluşma temposunu ve konuşma sırasını yönetmek',
                      'Her öğrencinin konuşmaya katılımını teşvik etmek',
                      'Farklı görüşlerin rahatça ifade edildiği güvenli ortam sunmak',
                      'Edebiyat, karakter ve anlatı üzerine yönlendirmeler yapmak'
                    ].map((duty, idx) => (
                      <div key={idx} className="flex items-start gap-2 p-2 rounded-xl bg-slate-50 border border-slate-100">
                        <Check className="w-3.5 h-3.5 text-brand-purple shrink-0 mt-0.5" />
                        <span>{duty}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 8. KULÜP MODELİ (3 Aylık Kitap Kulübü) */}
      <section id="kulup-modeli" className="py-20 bg-white border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-purple/10 text-brand-purple font-black text-xs uppercase tracking-widest">
              Dönemlik Program
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-purple-950 tracking-tight">
              3 Aylık Kitap Kulübü Modeli
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              3 ay süresince planlı, nitelikli ve eksiksiz bir edebiyat & fikir gelişim paketi.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            
            {[
              { title: '3 Kitap', desc: 'Dönem boyunca 3 seçkin eser', icon: '📚' },
              { title: '3 Kitap Buluşması', desc: 'Ayda bir interaktif toplantı', icon: '☕' },
              { title: '3 Yaratıcı Atölye', desc: 'Münazara, drama ve yazarlık', icon: '🎨' },
              { title: 'Okuma Takip Kartı', desc: 'Haftalık hedefler ve kılavuz', icon: '📋' },
              { title: 'Dijital Sorular', desc: 'Okuma öncesi ve sonrası sorular', icon: '💡' },
              { title: 'Katılım Belgesi', desc: 'Dönem sonu kulüp sertifikası', icon: '🎓' }
            ].map((m, i) => (
              <div 
                key={i}
                className="bg-[#FCFAF6] rounded-3xl p-5 border border-slate-200/80 shadow-2xs hover:shadow-md hover:border-brand-purple/50 transition-all text-center flex flex-col justify-between"
              >
                <div>
                  <div className="text-3xl mb-2">{m.icon}</div>
                  <h3 className="text-sm font-black text-slate-900 mb-1">{m.title}</h3>
                  <p className="text-xs text-slate-500">{m.desc}</p>
                </div>
              </div>
            ))}

          </div>

          <div className="mt-8 text-center text-xs font-bold text-slate-500 bg-slate-100 py-3 px-6 rounded-2xl max-w-md mx-auto">
            ⏱️ Buluşmalar yaklaşık <strong>75–90 dakika</strong> sürer.
          </div>

        </div>
      </section>

      {/* 9. KİTAP KULÜBÜ PASAPORTU (Görsel Pasaport / Defter Mockup) */}
      <section className="py-20 bg-[#FCFAF6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 font-black text-xs uppercase tracking-widest">
              Kişisel Takip & Motivasyon
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-purple-950 tracking-tight">
              Kitap Kulübü Pasaportu
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              Kulübe katılan her öğrenci için hazırlanan özel okuma takip pasaportu. Tamamlanan her kitap için damga veya sticker kazanılır.
            </p>
          </div>

          {/* Passport Switcher */}
          <div className="flex justify-center mb-8">
            <div className="bg-slate-200/80 p-1.5 rounded-2xl inline-flex gap-1">
              <button
                onClick={() => setPassportActiveTab('ortaokul')}
                className={`px-5 py-2 rounded-xl text-xs font-black transition-all ${
                  passportActiveTab === 'ortaokul' 
                    ? 'bg-orange-500 text-white shadow-xs' 
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Ortaokul Pasaportu Örneği
              </button>
              <button
                onClick={() => setPassportActiveTab('lise')}
                className={`px-5 py-2 rounded-xl text-xs font-black transition-all ${
                  passportActiveTab === 'lise' 
                    ? 'bg-purple-700 text-white shadow-xs' 
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Lise Pasaportu Örneği
              </button>
            </div>
          </div>

          {/* Passport Mockup Book Container */}
          <div className="max-w-4xl mx-auto bg-amber-50/60 rounded-[2.5rem] p-6 sm:p-10 border-4 border-amber-200/80 shadow-2xl relative">
            
            {/* Passport Cover Header */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b-2 border-dashed border-amber-300">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-200 flex items-center justify-center text-2xl font-black text-amber-900 shadow-inner">
                  🛂
                </div>
                <div>
                  <h3 className="text-lg font-black text-amber-950 uppercase tracking-wider">
                    Eğitsel İşler Kitap Pasaportu
                  </h3>
                  <p className="text-xs font-bold text-amber-800">
                    {passportActiveTab === 'ortaokul' ? 'Ortaokul Okur Kimliği' : 'Lise Genç Fikir Pasaportu'}
                  </p>
                </div>
              </div>

              <div className="px-4 py-1.5 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-black uppercase tracking-widest flex items-center gap-1.5">
                <span>⭐ ONAYLI OKUR DAMGASI</span>
              </div>
            </div>

            {/* Passport Fields Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 text-xs">
              
              {/* Field 1: Kitap Adı & Puan */}
              <div className="p-4 bg-white/90 rounded-2xl border border-amber-200 space-y-1.5 shadow-2xs">
                <div className="text-[10px] font-black uppercase tracking-wider text-slate-400">Kitabın Adı & Yazar</div>
                <div className="text-sm font-black text-purple-950">
                  {passportActiveTab === 'ortaokul' ? 'Küçük Prens — Antoine de Saint-Exupéry' : 'Hayvan Çiftliği — George Orwell'}
                </div>
                <div className="flex items-center gap-1 text-amber-500 pt-1">
                  <span className="font-bold text-slate-700 mr-1">Puanım:</span>
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-slate-500 font-bold ml-1">(5/5)</span>
                </div>
              </div>

              {/* Field 2: Favori Karakterim */}
              <div className="p-4 bg-white/90 rounded-2xl border border-amber-200 space-y-1.5 shadow-2xs">
                <div className="text-[10px] font-black uppercase tracking-wider text-slate-400">Favori Karakterim</div>
                <div className="text-sm font-black text-slate-800">
                  {passportActiveTab === 'ortaokul' ? 'Tilki (Evcilleştirmenin bilgeliği)' : 'Boxer (Sadakat ve fedakarlığın sembolü)'}
                </div>
              </div>

              {/* Field 3: Favori Alıntım */}
              <div className="p-4 bg-white/90 rounded-2xl border border-amber-200 space-y-1.5 shadow-2xs md:col-span-2">
                <div className="text-[10px] font-black uppercase tracking-wider text-slate-400">Favori Alıntım</div>
                <p className="text-xs text-slate-700 italic leading-relaxed">
                  {passportActiveTab === 'ortaokul' 
                    ? '“İnsan ancak yüreğiyle baktığı zaman doğruyu görebilir. Gerçeğin mayası gözle görülmez.”' 
                    : '“Bütün hayvanlar eşittir ama bazı hayvanlar daha eşittir.”'}
                </p>
              </div>

              {/* Field 4: Öğrendiğim Yeni Kelimeler */}
              <div className="p-4 bg-white/90 rounded-2xl border border-amber-200 space-y-1.5 shadow-2xs">
                <div className="text-[10px] font-black uppercase tracking-wider text-slate-400">Öğrendiğim Yeni Kelimeler</div>
                <div className="flex flex-wrap gap-1.5">
                  {(passportActiveTab === 'ortaokul' 
                    ? ['Evcilleştirmek', 'Efemere', 'Gözbağcılık', 'Hayranlık'] 
                    : ['Hegemonya', 'Distopya', 'Manipülasyon', 'Retorik']
                  ).map((word, i) => (
                    <span key={i} className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-950 font-bold text-[11px]">
                      {word}
                    </span>
                  ))}
                </div>
              </div>

              {/* Field 5: Bu Kitap Bana Ne Düşündürdü? */}
              <div className="p-4 bg-white/90 rounded-2xl border border-amber-200 space-y-1.5 shadow-2xs">
                <div className="text-[10px] font-black uppercase tracking-wider text-slate-400">Bu Kitap Bana Ne Düşündürdü?</div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {passportActiveTab === 'ortaokul' 
                    ? 'Gerçek dostlukların emek ve zaman istediğini fark ettim.' 
                    : 'Sorgulanmayan kuralların toplumu nereye götürebileceğini anladım.'}
                </p>
              </div>

              {/* Field 6: Bir Arkadaşıma Önerir miyim? */}
              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 flex items-center justify-between md:col-span-2 shadow-2xs">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-wider text-emerald-800">Bir Arkadaşıma Önerir miyim?</div>
                  <div className="text-xs font-bold text-emerald-950">Kesinlikle Evet — Özellikle kulüp tartışması için harika bir kitap!</div>
                </div>
                <div className="px-3 py-1 rounded-xl bg-emerald-600 text-white font-black text-xs">
                  ✓ %100 Tavsiye
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 10. SON VURGU ALANI */}
      <section className="py-24 bg-gradient-to-br from-purple-950 via-purple-900 to-slate-950 text-white relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-amber-300 text-xs font-black uppercase tracking-widest">
            <span>💡 Kulüp Felsefemiz</span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight">
            Bu kulüpte “doğru cevap” aramıyoruz.
          </h2>

          <p className="text-lg sm:text-2xl text-purple-200 font-light leading-relaxed max-w-3xl mx-auto">
            Aynı kitabı okuyan iki öğrencinin farklı şeyler düşünmesi bizim için çok değerli.
          </p>

          <p className="text-base sm:text-lg text-purple-300 max-w-2xl mx-auto leading-relaxed">
            Çünkü hedefimiz yalnızca daha çok kitap okuyan öğrenciler değil; <strong>okuduğunu düşünen, yorumlayan ve fikrini ifade edebilen gençler yetiştirmektir.</strong>
          </p>

          <div className="py-6 border-y border-white/10 space-y-2">
            <div className="text-3xl sm:text-4xl font-black text-orange-400 tracking-tight">
              Oku • Düşün • Konuş
            </div>
            <div className="text-sm sm:text-base text-purple-200 font-medium">
              Sayfaları çevir. Fikrini paylaş. Yeni dünyalar keşfet.
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={() => scrollToSection('on-kayit')}
              className="px-8 py-4 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-sm uppercase tracking-wider transition-all shadow-xl shadow-orange-500/30"
            >
              Kulübe Katıl & Ön Kayıt
            </button>
          </div>

        </div>
      </section>

      {/* 11. ÖN KAYIT FORMU */}
      <section id="on-kayit" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 text-orange-800 font-black text-xs uppercase tracking-widest">
              Ön Başvuru
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-purple-950 tracking-tight">
              Kitap Kulübü Ön Kayıt Formu
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Formu doldurun, yaş grubuna en uygun kulüp oturumu ve dönem başlangıç tarihleri için size hemen ulaşalım.
            </p>
          </div>

          {/* Success Notification */}
          {isSubmitted ? (
            <div className="p-8 sm:p-12 rounded-3xl bg-emerald-50 border-2 border-emerald-200 text-center space-y-4 animate-in fade-in zoom-in-95">
              <div className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center text-3xl mx-auto shadow-lg shadow-emerald-500/20">
                ✓
              </div>
              <h3 className="text-2xl font-black text-emerald-950">
                Talebiniz Alındı!
              </h3>
              <p className="text-sm sm:text-base text-emerald-800 max-w-lg mx-auto leading-relaxed">
                Teşekkür ederiz. Kitap kulübü ön kayıt talebiniz alınmıştır. Sizinle en kısa sürede iletişime geçeceğiz.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="mt-4 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider transition-colors"
              >
                Yeni Kayıt Formu Aç
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-[#FCFAF6] rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-md space-y-6">
              
              {/* Group Choice */}
              <div className="space-y-2">
                <label className="block text-xs font-black uppercase tracking-wider text-slate-700">
                  Tercih Edilen Grup *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, preferredGroup: 'ortaokul' })}
                    className={`p-4 rounded-2xl border-2 text-left transition-all ${
                      formData.preferredGroup === 'ortaokul'
                        ? 'bg-orange-50 border-orange-500 text-orange-950 shadow-xs'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-black text-sm">Ortaokul Kitap Kulübü</span>
                      <span className="text-xs px-2 py-0.5 rounded bg-orange-200/60 font-bold">6.–8. Sınıf</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">Okuma sevgisi, karakter analizi ve sözlü ifade</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, preferredGroup: 'lise' })}
                    className={`p-4 rounded-2xl border-2 text-left transition-all ${
                      formData.preferredGroup === 'lise'
                        ? 'bg-purple-50 border-brand-purple text-purple-950 shadow-xs'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-black text-sm">Lise Kitap & Fikir Kulübü</span>
                      <span className="text-xs px-2 py-0.5 rounded bg-purple-200/60 font-bold">9.–12. Sınıf</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">Felsefi sorgulama, fikir savunma ve eleştirel analiz</p>
                  </button>
                </div>
              </div>

              {/* Student Details */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-1">
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Öğrenci Ad Soyad *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Örn: Zeynep Kaya"
                    value={formData.studentName}
                    onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                    className="w-full p-3 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Sınıf *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Örn: 7. Sınıf"
                    value={formData.grade}
                    onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                    className="w-full p-3 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Yaş
                  </label>
                  <input
                    type="number"
                    placeholder="Örn: 13"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    className="w-full p-3 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:border-brand-purple"
                  />
                </div>
              </div>

              {/* Parent Details */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Veli Ad Soyad *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Örn: Ayşe Kaya"
                    value={formData.parentName}
                    onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                    className="w-full p-3 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Telefon Numarası *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Örn: 0532 555 12 34"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full p-3 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    E-posta
                  </label>
                  <input
                    type="email"
                    placeholder="Örn: ayse@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full p-3 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:border-brand-purple"
                  />
                </div>
              </div>

              {/* Genres & Past Experience */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Öğrencinin Sevdiği Kitap Türleri
                  </label>
                  <input
                    type="text"
                    placeholder="Örn: Macera, Distopya, Fantastik, Klasikler..."
                    value={formData.favoriteGenres}
                    onChange={(e) => setFormData({ ...formData, favoriteGenres: e.target.value })}
                    className="w-full p-3 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Daha Önce Kitap Kulübüne Katıldı mı?
                  </label>
                  <div className="flex gap-4 pt-1">
                    <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                      <input
                        type="radio"
                        name="previousExp"
                        value="Evet"
                        checked={formData.previousClubExperience === 'Evet'}
                        onChange={() => setFormData({ ...formData, previousClubExperience: 'Evet' })}
                        className="text-brand-purple"
                      />
                      <span>Evet</span>
                    </label>
                    <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                      <input
                        type="radio"
                        name="previousExp"
                        value="Hayır"
                        checked={formData.previousClubExperience === 'Hayır'}
                        onChange={() => setFormData({ ...formData, previousClubExperience: 'Hayır' })}
                        className="text-brand-purple"
                      />
                      <span>Hayır (İlk defa katılacak)</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Extra Notes */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Ek Not / Belirtmek İstedikleriniz
                </label>
                <textarea
                  rows={2}
                  placeholder="Öğrencinin okuma alışkanlığı veya kulüpten beklentileriniz hakkında kısa not..."
                  value={formData.extraNotes}
                  onChange={(e) => setFormData({ ...formData, extraNotes: e.target.value })}
                  className="w-full p-3 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:border-brand-purple"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-700 via-brand-purple to-purple-900 text-white font-black text-sm uppercase tracking-wider shadow-lg shadow-purple-900/20 hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50"
              >
                {isSubmitting ? 'Kaydediliyor...' : 'Ön Kayıt Oluştur'}
              </button>

              <p className="text-center text-[11px] text-slate-400">
                🔒 Bilgileriniz KVKK kapsamında korunmakta olup yalnızca kitap kulübü bilgilendirmesi için kullanılır.
              </p>

            </form>
          )}

        </div>
      </section>

      {/* Admin Panel Modal */}
      <BookClubAdminModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
      />

    </div>
  );
};

export default BookClubPage;
