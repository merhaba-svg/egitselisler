import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LogOut, User, ChevronDown, Zap, Atom, 
  Compass, BookOpen, Sparkles, Theater, Globe, Award,
  GraduationCap, ArrowRight, ShieldCheck, Heart, Target, FileText, Calendar
} from 'lucide-react';
import Logo from './Logo';

const Navbar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [isBnoDropdownOpen, setIsBnoDropdownOpen] = useState(false);
  const [isMobileBnoOpen, setIsMobileBnoOpen] = useState(true);
  const [isWorkshopDropdownOpen, setIsWorkshopDropdownOpen] = useState(false);
  const [isMobileWorkshopOpen, setIsMobileWorkshopOpen] = useState(false);
  const [activeStudent, setActiveStudent] = useState<any>(null);
  const bnoTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const workshopTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const data = sessionStorage.getItem('yuka_active_student');
    setActiveStudent(data ? JSON.parse(data) : null);
    setIsBnoDropdownOpen(false);
    setIsWorkshopDropdownOpen(false);
    setIsOpen(false);
  }, [location]);

  const handleBnoMouseEnter = () => {
    if (bnoTimeoutRef.current) clearTimeout(bnoTimeoutRef.current);
    setIsBnoDropdownOpen(true);
  };

  const handleBnoMouseLeave = () => {
    bnoTimeoutRef.current = setTimeout(() => {
      setIsBnoDropdownOpen(false);
    }, 200);
  };

  const handleWorkshopMouseEnter = () => {
    if (workshopTimeoutRef.current) clearTimeout(workshopTimeoutRef.current);
    setIsWorkshopDropdownOpen(true);
  };

  const handleWorkshopMouseLeave = () => {
    workshopTimeoutRef.current = setTimeout(() => {
      setIsWorkshopDropdownOpen(false);
    }, 200);
  };

  // 1. BNO ALT BAŞLIKLARI - TAM OLARAK BELİRTİLEN SIRAYLA 6 BAŞLIK
  const bnoSubLinks = [
    {
      title: 'BNO KARİYER GELİŞİM PROGRAMLARI',
      subtitle: 'Lise, Global ve LGS Kariyer Gelişim Programları & Paketleri',
      path: '/bno',
      icon: <Award className="w-5 h-5 text-brand-purple" />,
      badge: 'Programlar',
      badgeColor: 'bg-purple-100 text-brand-purple border-purple-200'
    },
    {
      title: 'YOL HARİTAM',
      subtitle: '8-12. sınıf öğrencileri için interaktif gelişim kontrol listesi',
      path: '/bno/yol-haritam',
      icon: <Target className="w-5 h-5 text-brand-orange" />,
      badge: '8-12. Sınıf',
      badgeColor: 'bg-orange-100 text-brand-orange border-orange-200'
    },
    {
      title: 'ULUSLARARASI AKADEMİK PROGRAMLAR VE SINAV REHBERİ',
      subtitle: 'AP, IB, A Level, SAT, IELTS ve TOEFL iBT kapsamlı rehberleri',
      path: '/bno/uluslararasi-programlar',
      icon: <Globe className="w-5 h-5 text-emerald-600" />,
      badge: '6 Program',
      badgeColor: 'bg-emerald-100 text-emerald-700 border-emerald-200'
    },
    {
      title: 'PORTFOLYO VE GELİŞİM REHBERİ',
      subtitle: 'Notlarının ötesinde seni anlatan bir hikâye inşa et',
      path: '/bno/portfolyo-rehberi',
      icon: <FileText className="w-5 h-5 text-blue-600" />,
      badge: 'Portfolyo',
      badgeColor: 'bg-blue-100 text-blue-700 border-blue-200'
    },
    {
      title: 'AİLE REHBERİ',
      subtitle: 'Geleceğe hazırlanırken gençlerin yanında olun',
      path: '/bno/aile-rehberi',
      icon: <Heart className="w-5 h-5 text-rose-500" />,
      badge: 'Ebeveyn',
      badgeColor: 'bg-rose-100 text-rose-700 border-rose-200'
    },
    {
      title: 'MESLEK VE YÖNELİM TESTİ',
      subtitle: 'Kendini tanımakla başla: İlgi ve yönelim ön keşif çalışması',
      path: '/bno/meslek-ve-yonelim-testi',
      icon: <Compass className="w-5 h-5 text-amber-600" />,
      badge: 'Test Çöz',
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-200'
    }
  ];

  // 2. ATÖLYELER VE WORKSHOP ALT BAŞLIKLARI (BNO Atölyeleri + Bir Gün Bir Meslek + Mevcut Atölyeler)
  const workshopSubLinks = [
    {
      title: 'BNO Atölyeleri',
      subtitle: 'Meslek Keşfi, Kendini İfade, Zaman Yönetimi ve Portfolyo Atölyeleri',
      path: '/atolyeler-ve-workshop#bno-atolyeleri',
      icon: <Sparkles className="w-5 h-5 text-brand-purple" />,
      badge: 'BNO Atölye',
      badgeColor: 'bg-purple-100 text-brand-purple border-purple-200'
    },
    {
      title: 'Kariyer Keşfi: Bir Gün Bir Meslek',
      subtitle: 'Bir Gün Mimar, Psikolog, Girişimci, Tasarımcı, Mühendis, İletişimci',
      path: '/atolyeler-ve-workshop#bir-gun-bir-meslek',
      icon: <Compass className="w-5 h-5 text-brand-orange" />,
      badge: 'Kariyer Keşfi',
      badgeColor: 'bg-orange-100 text-brand-orange border-orange-200'
    },
    {
      title: 'Drama Atölyeleri',
      subtitle: 'Meslek sahnesi: Rol yaparak meslekleri ve becerileri deneyimleme',
      path: '/programlar/bno/drama-atolyeleri',
      icon: <Theater className="w-5 h-5 text-pink-600" />,
      badge: 'Atölye',
      badgeColor: 'bg-pink-100 text-pink-700 border-pink-200'
    },
    {
      title: 'Oku • Düşün • Konuş',
      subtitle: 'Ortaokul ve lise öğrencileri için kitap & fikir kulübü',
      path: '/oku-dusun-konus',
      icon: <BookOpen className="w-5 h-5 text-orange-500" />,
      badge: 'Kulüp',
      badgeColor: 'bg-orange-100 text-orange-700 border-orange-200'
    },
    {
      title: 'Tüm Seminerler & Atölye Takvimi',
      subtitle: 'Yaklaşan etkinlik takvimi, veli ve öğrenci workshopları',
      path: '/atolyeler-ve-workshop',
      icon: <Calendar className="w-5 h-5 text-emerald-600" />,
      badge: 'Takvim',
      badgeColor: 'bg-emerald-100 text-emerald-700 border-emerald-200'
    }
  ];

  return (
    <nav className="bg-white/95 backdrop-blur-md border-b border-brand-purple/10 fixed w-full z-50 transition-all duration-300 shadow-xs">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex justify-between h-20 items-center">
          
          {/* Logo Alanı (Orijinal Logo Korundu) */}
          <Link to="/" className="flex-shrink-0 mr-4 sm:mr-6 flex items-center">
            <Logo className="w-auto h-auto max-w-[180px] sm:max-w-[210px] md:max-w-[240px] lg:max-w-[260px] max-h-11 md:max-h-12" />
          </Link>

          {/* Desktop Menü */}
          <div className="hidden lg:flex items-center flex-grow justify-end gap-2 xl:gap-4">
            
            {/* 1. BNO – Büyüyünce Ne Olacaksın? (6 Alt Başlıklı Açılır Menü) */}
            <div 
              className="relative h-20 flex items-center"
              onMouseEnter={handleBnoMouseEnter}
              onMouseLeave={handleBnoMouseLeave}
            >
              <Link
                to="/bno"
                onClick={() => setIsBnoDropdownOpen(prev => !prev)}
                className="flex items-center gap-1.5 py-2 px-3 rounded-2xl hover:bg-slate-50 transition-all text-slate-800 hover:text-brand-purple font-medium group cursor-pointer"
                title="BNO – Büyüyünce Ne Olacaksın?"
              >
                <div className="flex flex-col items-start text-left">
                  <div className="flex items-center gap-1">
                    <span className="text-sm xl:text-base font-black tracking-tight text-slate-900 group-hover:text-brand-purple transition-colors whitespace-nowrap">
                      BNO – Büyüyünce Ne Olacaksın?
                    </span>
                    <ChevronDown className={`w-3.5 h-3.5 text-slate-500 group-hover:text-brand-purple transition-transform duration-200 ${isBnoDropdownOpen ? 'rotate-180' : ''}`} />
                  </div>
                  <span className="text-[10px] font-extrabold bg-gradient-to-r from-orange-500 via-amber-500 to-purple-600 bg-clip-text text-transparent tracking-tight whitespace-nowrap">
                    Kariyer & Akademik Gelişim Platformu
                  </span>
                </div>
              </Link>

              {/* BNO 6 Alt Başlık Mega Dropdown */}
              {isBnoDropdownOpen && (
                <div className="absolute top-full left-0 w-[460px] bg-white rounded-3xl border border-slate-200/90 shadow-2xl p-3 grid grid-cols-1 gap-1.5 animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                  <div className="px-3 py-2 border-b border-slate-100 mb-1 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-black text-slate-900 uppercase tracking-wider">
                        BNO – Büyüyünce Ne Olacaksın?
                      </span>
                      <p className="text-[11px] text-slate-500 font-medium">
                        Kişisel keşif, akademik hazırlık ve kariyer tasarımı
                      </p>
                    </div>
                    <Link
                      to="/bno"
                      onClick={() => setIsBnoDropdownOpen(false)}
                      className="text-[10px] font-black text-brand-purple hover:underline"
                    >
                      BNO Ana Sayfa →
                    </Link>
                  </div>

                  {bnoSubLinks.map((subItem, idx) => (
                    <Link
                      key={subItem.title}
                      to={subItem.path}
                      onClick={() => setIsBnoDropdownOpen(false)}
                      className="flex items-start gap-3 p-2.5 rounded-2xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all group/sub"
                    >
                      <div className="w-8 h-8 rounded-xl bg-slate-50 group-hover/sub:bg-purple-50 flex items-center justify-center border border-slate-100 shrink-0 mt-0.5">
                        {subItem.icon}
                      </div>
                      <div className="space-y-0.5 min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-black text-slate-900 group-hover/sub:text-brand-purple transition-colors truncate">
                            <span className="text-slate-400 mr-1.5 font-bold">{idx + 1}.</span>
                            {subItem.title}
                          </span>
                          <span className={`px-1.5 py-0.2 rounded-md text-[9px] font-black border shrink-0 ${subItem.badgeColor}`}>
                            {subItem.badge}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 font-medium leading-snug line-clamp-1">
                          {subItem.subtitle}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* 2. ATÖLYELER ve WORKSHOP (Bağımsız Ana Menü Sekmesi) */}
            <div 
              className="relative h-20 flex items-center"
              onMouseEnter={handleWorkshopMouseEnter}
              onMouseLeave={handleWorkshopMouseLeave}
            >
              <Link
                to="/atolyeler-ve-workshop"
                onClick={() => setIsWorkshopDropdownOpen(prev => !prev)}
                className="flex items-center gap-1.5 py-2 px-3 rounded-2xl hover:bg-slate-50 transition-all text-slate-800 hover:text-brand-purple font-medium text-sm xl:text-base group cursor-pointer"
              >
                <div className="flex flex-col items-start text-left">
                  <div className="flex items-center gap-1">
                    <span className="text-sm xl:text-base font-black tracking-tight text-slate-900 group-hover:text-brand-purple transition-colors whitespace-nowrap">
                      Atölye Çalışmaları ve Workshoplar
                    </span>
                    <ChevronDown className={`w-3.5 h-3.5 text-slate-500 group-hover:text-brand-purple transition-transform duration-200 ${isWorkshopDropdownOpen ? 'rotate-180' : ''}`} />
                  </div>
                  <span className="text-[10px] font-extrabold text-brand-orange tracking-tight whitespace-nowrap">
                    BNO & Kariyer Deneyimleri
                  </span>
                </div>
              </Link>

              {/* Workshop Mega Dropdown */}
              {isWorkshopDropdownOpen && (
                <div className="absolute top-full left-0 w-[440px] bg-white rounded-3xl border border-slate-200/90 shadow-2xl p-3 grid grid-cols-1 gap-1.5 animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                  <div className="px-3 py-2 border-b border-slate-100 mb-1 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-black text-slate-900 uppercase tracking-wider">
                        Atölyeler & Workshop Programları
                      </span>
                      <p className="text-[11px] text-slate-500 font-medium">BNO Atölyeleri, Kariyer Keşfi ve Kulüpler</p>
                    </div>
                    <Link
                      to="/atolyeler-ve-workshop"
                      onClick={() => setIsWorkshopDropdownOpen(false)}
                      className="text-[10px] font-black text-brand-orange hover:underline"
                    >
                      Tümünü Gör →
                    </Link>
                  </div>

                  {workshopSubLinks.map((subItem) => (
                    <Link
                      key={subItem.title}
                      to={subItem.path}
                      onClick={() => setIsWorkshopDropdownOpen(false)}
                      className="flex items-start gap-3 p-2.5 rounded-2xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all group/sub"
                    >
                      <div className="w-8 h-8 rounded-xl bg-slate-50 group-hover/sub:bg-orange-50 flex items-center justify-center border border-slate-100 shrink-0 mt-0.5">
                        {subItem.icon}
                      </div>
                      <div className="space-y-0.5 min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-slate-900 group-hover/sub:text-brand-orange transition-colors truncate">
                            {subItem.title}
                          </span>
                          <span className={`px-1.5 py-0.2 rounded-md text-[9px] font-black border shrink-0 ${subItem.badgeColor}`}>
                            {subItem.badge}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 font-medium leading-snug line-clamp-1">
                          {subItem.subtitle}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Diğer Standart Ana Menü Sekmeleri (Korundu) */}
            {[
              { name: 'BLOG YAZILARI', path: '/blog' },
              { name: 'Aday / Görüşme CRM', path: '/aday-crm' },
              { name: 'İletişim', path: '/iletisim' },
            ].map((link) => (
              <div 
                key={link.name} 
                className="relative h-20 flex items-center"
              >
                <Link
                  to={link.path}
                  className={`${
                    link.name === 'BLOG YAZILARI' 
                    ? 'text-slate-900 font-bold hover:text-brand-purple transition-colors' 
                    : 'text-slate-700 hover:text-brand-purple font-medium'
                  } transition-all text-xs xl:text-sm whitespace-nowrap py-2 px-2 hover:scale-105 text-center`}
                >
                  {link.name}
                </Link>
              </div>
            ))}

            {/* Giriş / Öğrenci Paneli Butonu */}
            <div className="flex items-center ml-2 gap-2">
              {activeStudent ? (
                <>
                  <Link 
                    to="/ogrenci-portali" 
                    className="bg-brand-purple text-white px-5 py-2.5 rounded-xl font-bold uppercase tracking-widest text-[10px] hover:bg-brand-orange transition-all shadow-md flex items-center gap-1.5"
                  >
                    <User className="w-3.5 h-3.5" />
                    <span>PANELİM</span>
                  </Link>
                  <button 
                    onClick={() => {
                      sessionStorage.removeItem('yuka_active_student');
                      setActiveStudent(null);
                      window.location.href = '/';
                    }}
                    className="p-2 bg-slate-100 text-slate-400 rounded-xl hover:bg-red-50 hover:text-red-500 transition-all border border-slate-200"
                    title="Çıkış Yap"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <Link 
                  to="/bno-basari-akademisi?login=true" 
                  className="border-2 border-brand-purple text-brand-purple px-5 py-2 rounded-xl font-bold uppercase tracking-widest text-[10px] hover:bg-brand-purple hover:text-white transition-all flex items-center gap-1.5"
                >
                  <User className="w-3.5 h-3.5" />
                  <span>GİRİŞ YAP</span>
                </Link>
              )}
            </div>
          </div>

          {/* Mobil Menü Butonu */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-brand-purple p-3 hover:bg-brand-purple/5 rounded-2xl cursor-pointer"
              aria-label="Menüyü Aç/Kapat"
            >
              {isOpen ? (
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
              ) : (
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" /></svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobil Menü Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-white border-b border-brand-purple/10 shadow-2xl py-6 absolute w-full max-h-[calc(100vh-80px)] overflow-y-auto">
          <div className="px-6 space-y-4">
            
            {/* 1. Mobil BNO Açılır Akordeon (Tam 6 Alt Başlık Sırasıyla) */}
            <div className="p-4 rounded-2xl bg-purple-50/90 border border-purple-200/90 space-y-3">
              <button
                type="button"
                onClick={() => setIsMobileBnoOpen(!isMobileBnoOpen)}
                className="w-full flex items-center justify-between text-left"
              >
                <div>
                  <div className="text-base font-black text-slate-950 flex items-center gap-2">
                    <span>BNO – Büyüyünce Ne Olacaksın?</span>
                    <span className="px-2 py-0.5 rounded-full bg-brand-purple text-white text-[9px] font-black">
                      6 ALAN
                    </span>
                  </div>
                  <div className="text-xs font-bold text-brand-purple mt-0.5">
                    Kariyer & Akademik Gelişim
                  </div>
                </div>
                <ChevronDown className={`w-5 h-5 text-brand-purple transition-transform ${isMobileBnoOpen ? 'rotate-180' : ''}`} />
              </button>

              {isMobileBnoOpen && (
                <div className="pt-2 border-t border-purple-200/80 space-y-1.5">
                  {bnoSubLinks.map((subItem, idx) => (
                    <Link
                      key={subItem.title}
                      to={subItem.path}
                      onClick={() => setIsOpen(false)}
                      className="flex items-start gap-2.5 p-2 rounded-xl bg-white border border-purple-100 hover:border-brand-purple text-left transition"
                    >
                      <div className="w-7 h-7 rounded-lg bg-purple-50 flex items-center justify-center shrink-0 mt-0.5">
                        {subItem.icon}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-black text-slate-900 leading-tight">
                          <span className="text-brand-purple mr-1">0{idx + 1}.</span>
                          {subItem.title}
                        </div>
                        <div className="text-[10px] text-slate-500 line-clamp-1 mt-0.5">
                          {subItem.subtitle}
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* 2. Mobil ATÖLYELER ve WORKSHOP Açılır Akordeon */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
              <button
                type="button"
                onClick={() => setIsMobileWorkshopOpen(!isMobileWorkshopOpen)}
                className="w-full flex items-center justify-between text-left"
              >
                <div>
                  <div className="text-base font-black text-slate-950">
                    Atölye Çalışmaları ve Workshoplar
                  </div>
                  <div className="text-xs font-bold text-brand-orange">
                    BNO Atölyeleri & Bir Gün Bir Meslek
                  </div>
                </div>
                <ChevronDown className={`w-5 h-5 text-slate-600 transition-transform ${isMobileWorkshopOpen ? 'rotate-180' : ''}`} />
              </button>

              {isMobileWorkshopOpen && (
                <div className="pt-2 border-t border-slate-200/80 space-y-2">
                  {workshopSubLinks.map((subItem) => (
                    <Link
                      key={subItem.title}
                      to={subItem.path}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-3 p-2.5 rounded-xl bg-white border border-slate-100 hover:border-brand-orange/40 text-left"
                    >
                      <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center shrink-0">
                        {subItem.icon}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-900">{subItem.title}</div>
                        <div className="text-[10px] text-slate-500 line-clamp-1">{subItem.subtitle}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Standart Linkler */}
            {[
              { name: 'BLOG YAZILARI', path: '/blog' },
              { name: 'Aday / Görüşme CRM', path: '/aday-crm' },
              { name: 'İletişim', path: '/iletisim' },
            ].map((link) => (
              <div key={link.name} className="py-2 border-b border-slate-100">
                <Link
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="text-base font-bold text-slate-800 hover:text-brand-purple block"
                >
                  {link.name}
                </Link>
              </div>
            ))}

            {/* Mobil Giriş Butonu */}
            <div className="pt-2">
              {activeStudent ? (
                <div className="flex flex-col gap-2">
                  <Link 
                    to="/ogrenci-portali" 
                    onClick={() => setIsOpen(false)}
                    className="w-full bg-brand-purple text-white py-3.5 rounded-2xl font-bold uppercase tracking-widest text-xs text-center shadow-lg"
                  >
                    ÖĞRENCİ PANELİ
                  </Link>
                  <button 
                    onClick={() => {
                      sessionStorage.removeItem('yuka_active_student');
                      setActiveStudent(null);
                      setIsOpen(false);
                      window.location.href = '/';
                    }}
                    className="w-full bg-slate-100 text-slate-500 py-3 rounded-2xl font-bold uppercase tracking-widest text-xs text-center flex items-center justify-center gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>ÇIKIŞ YAP</span>
                  </button>
                </div>
              ) : (
                <Link 
                  to="/bno-basari-akademisi?login=true" 
                  onClick={() => setIsOpen(false)}
                  className="w-full bg-brand-purple text-white py-3.5 rounded-2xl font-bold uppercase tracking-widest text-xs text-center block shadow-lg"
                >
                  ÖĞRENCİ GİRİŞİ
                </Link>
              )}
            </div>

          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
