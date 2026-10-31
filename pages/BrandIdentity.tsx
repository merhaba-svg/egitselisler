
import React from 'react';
import Logo from '../components/Logo';
import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

const BrandIdentity: React.FC = () => {
  const downloadLogoPackage = () => {
    alert('egitselisler-logo.pdf ve vektörel tasarım paketi (.svg, .ai, .pdf) hazırlanıyor...');
  };

  return (
    <div className="min-h-screen bg-slate-50 py-16 selection:bg-brand-purple selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* PDF Style Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8 border-b-2 border-slate-200 pb-12">
          <div className="max-w-2xl">
            <span className="text-brand-orange font-black uppercase tracking-[0.5em] text-[10px] mb-4 block">Eğitsel İşler Akademisi</span>
            <h1 className="text-5xl md:text-7xl font-black text-brand-purple uppercase italic tracking-tighter leading-none">
              KURUMSAL <br/> <span className="text-slate-900">KİMLİK REHBERİ</span>
            </h1>
            <p className="text-slate-400 font-bold uppercase tracking-[0.4em] text-[10px] mt-6 flex items-center gap-4">
              Döküman No: EI-2024-V2 <span className="w-12 h-px bg-slate-200"></span> Dosya: egitselisler-logo.pdf
            </p>
          </div>
          <button 
            onClick={downloadLogoPackage}
            className="bg-brand-purple text-white px-10 py-5 rounded-2xl font-black text-sm tracking-widest hover:bg-brand-orange transition-all shadow-2xl shadow-purple-200 flex items-center gap-4 uppercase transform hover:-translate-y-1 active:scale-95"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1M7 10l5 5m0 0l5-5m-5 5V3" /></svg>
            PDF OLARAK İNDİR
          </button>
        </div>

        {/* Section 01: Core Brand */}
        <section className="bg-white rounded-[4rem] p-12 md:p-24 shadow-2xl border border-slate-100 mb-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50/50 -skew-x-12 translate-x-20"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl font-black text-brand-purple uppercase tracking-tight mb-16 flex items-center gap-6 italic">
              <span className="w-12 h-12 rounded-xl bg-brand-purple text-white flex items-center justify-center font-black not-italic text-sm">01</span>
              ANA LOGO VE KONSTRÜKSİYON
            </h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="flex flex-col items-center">
                <div className="bg-slate-50 p-16 rounded-[3rem] w-full flex justify-center items-center shadow-inner border border-slate-100 relative group">
                  <Logo layout="vertical" className="h-32 md:h-48" />
                  <div className="absolute inset-0 border-2 border-brand-purple/5 rounded-[3rem] pointer-events-none group-hover:border-brand-purple/20 transition-colors"></div>
                  {/* Grid overlay simulation */}
                  <div className="absolute inset-10 grid grid-cols-12 grid-rows-12 opacity-10 pointer-events-none">
                    {Array.from({length: 144}).map((_, i) => <div key={i} className="border-[0.5px] border-brand-purple"></div>)}
                  </div>
                </div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-6">Logo Safe Area & Grid System</p>
              </div>

              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-black text-slate-900 mb-4 uppercase italic tracking-tight">TASARIM FELSEFESİ</h3>
                  <p className="text-slate-600 leading-relaxed font-medium">
                    Logomuz, <strong>Yusufçuk</strong> formunun geometrik bir soyutlamasıdır. Gövdenin dikey duruşu kararlılığı, kanatların yukarı yönlü açısı ise akademik ve ruhsal yükselişi temsil eder. Tipografi, yumuşak hatlı <strong>Nunito</strong> fontu ile desteklenmiştir.
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-8 pt-6">
                  <div className="space-y-3">
                    <div className="h-20 bg-brand-purple rounded-2xl shadow-lg shadow-purple-100 flex items-end p-4">
                      <span className="text-white font-black text-[10px] tracking-widest">#6A4BC3</span>
                    </div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter leading-tight">VİZYONER MOR <br/> (Ana Renk)</p>
                  </div>
                  <div className="space-y-3">
                    <div className="h-20 bg-brand-orange rounded-2xl shadow-lg shadow-orange-100 flex items-end p-4">
                      <span className="text-white font-black text-[10px] tracking-widest">#F28C28</span>
                    </div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter leading-tight">ENERJİ TURUNCUSU <br/> (Vurgu Rengi)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 02: Educational Products */}
        <section className="mb-20">
          <div className="px-4 mb-12">
            <h2 className="text-3xl font-black text-brand-purple uppercase tracking-tight italic flex items-center gap-6">
              <span className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black not-italic text-sm">02</span>
              EĞİTSEL ÜRÜN LOGOLARI
            </h2>
            <p className="text-slate-400 font-bold uppercase tracking-[0.3em] text-[10px] mt-2 ml-[4.5rem]">Ürün Bazlı Alt Marka Kimlikleri</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Ürün 1: BNO Cards */}
            <div className="bg-white p-12 rounded-[3.5rem] shadow-xl border border-slate-100 flex flex-col items-center text-center group hover:-translate-y-2 transition-all">
              <div className="w-40 h-56 bg-gradient-to-br from-brand-yellow to-brand-orange rounded-2xl flex items-center justify-center mb-10 shadow-2xl relative overflow-hidden group-hover:rotate-3 transition-transform">
                <div className="absolute inset-0 bg-white/10 opacity-50"></div>
                <span className="text-6xl font-black italic text-white tracking-tighter drop-shadow-lg">BNO</span>
                <div className="absolute bottom-4 right-4 text-white/50 text-[10px] font-black">PRODUCT ID</div>
              </div>
              <h4 className="text-xl font-black text-purple-950 uppercase tracking-tighter mb-2 italic">BNO KARİYER KARTLARI</h4>
              <p className="text-xs text-slate-400 font-bold leading-relaxed px-4">Öğrenciler için interaktif meslek seçim materyali</p>
            </div>

            {/* Ürün 2: YUKA Journal */}
            <div className="bg-white p-12 rounded-[3.5rem] shadow-xl border border-slate-100 flex flex-col items-center text-center group hover:-translate-y-2 transition-all">
              <div className="w-40 h-56 bg-brand-purple rounded-2xl flex flex-col items-center justify-center mb-10 shadow-2xl relative overflow-hidden group-hover:-rotate-3 transition-transform">
                <BookOpen className="w-16 h-16 text-yellow-300" />
                <span className="text-brand-yellow font-black text-[10px] tracking-[0.5em] mt-4">journal</span>
              </div>
              <h4 className="text-xl font-black text-purple-950 uppercase tracking-tighter mb-2 italic">YUKA GELİŞİM DEFTERİ</h4>
              <p className="text-xs text-slate-400 font-bold leading-relaxed px-4">NLP temelli kişisel takip ve farkındalık günlüğü</p>
            </div>

            {/* Ürün 3: NLP Strategy Kit */}
            <div className="bg-white p-12 rounded-[3.5rem] shadow-xl border border-purple-100 flex flex-col items-center text-center group hover:-translate-y-2 transition-all">
              <div className="w-40 h-56 bg-gradient-to-br from-purple-50 to-orange-50 rounded-2xl flex flex-col items-center justify-center mb-10 shadow-lg border border-purple-200/80 relative overflow-hidden group-hover:scale-105 transition-transform">
                 <div className="w-20 h-20 border-4 border-brand-purple rounded-full flex items-center justify-center mb-2 bg-white shadow-xs">
                    <span className="text-brand-purple font-black text-2xl">NLP</span>
                 </div>
                 <div className="h-1 w-12 bg-brand-orange rounded-full"></div>
              </div>
              <h4 className="text-xl font-black text-purple-950 uppercase tracking-tighter mb-2 italic">NLP STRATEJİ KİTİ</h4>
              <p className="text-xs text-slate-400 font-bold leading-relaxed px-4">Eğitmenler ve profesyoneller için uygulama seti</p>
            </div>

          </div>
        </section>

        {/* Section 03: Typography */}
        <section className="bg-white text-slate-900 rounded-[4rem] p-12 md:p-24 mb-20 relative overflow-hidden shadow-2xl border border-slate-100">
          <div className="absolute bottom-0 right-0 w-full h-2 bg-gradient-to-r from-brand-purple to-brand-orange"></div>
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <h2 className="text-3xl font-black text-brand-purple uppercase tracking-tight mb-12 italic flex items-center gap-6">
                <span className="w-12 h-12 rounded-xl bg-brand-purple text-white flex items-center justify-center font-black not-italic text-sm">03</span>
                TİPOGRAFİ
              </h2>
              <p className="text-slate-600 font-medium leading-relaxed mb-10">
                Markamızın sesi 'Nunito' font ailesi ile duyulur. Bu font, yuvarlatılmış terminalleri ile eğitimde sıcaklık, güven ve modernliği temsil eden yumuşak bir tipografidir.
              </p>
              <div className="space-y-6">
                <p className="text-6xl font-black tracking-tighter uppercase italic text-slate-900">Nunito Black</p>
                <p className="text-4xl font-extrabold tracking-tight text-slate-800">Nunito ExtraBold</p>
                <p className="text-2xl font-medium text-slate-500">Nunito Medium / Regular</p>
              </div>
            </div>
            
            <div className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-200">
              <span className="text-brand-orange font-black text-[10px] tracking-widest block mb-8 uppercase">A'dan Z'ye Karakter Seti</span>
              <div className="grid grid-cols-6 gap-6 text-2xl font-black text-slate-700 italic">
                {Array.from("ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ").map(char => (
                  <span key={char} className="hover:text-brand-orange transition-colors cursor-default">{char}</span>
                ))}
              </div>
              <div className="mt-12 pt-12 border-t border-slate-200 grid grid-cols-5 gap-6 text-2xl font-black text-slate-400 italic">
                {Array.from("0123456789").map(num => (
                  <span key={num}>{num}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Brand Application Mockups Simulation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="h-[400px] bg-slate-200 rounded-[3rem] overflow-hidden relative group">
             <img src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="Mockup" />
             <div className="absolute inset-0 bg-brand-purple/40 mix-blend-multiply group-hover:opacity-0 transition-opacity duration-700"></div>
             <div className="absolute top-10 left-10 text-white">
                <div className="bg-white/95 p-3 rounded-2xl shadow-md inline-block">
                  <Logo className="h-10" />
                </div>
                <p className="text-[10px] font-black uppercase tracking-widest mt-4">Merchandise / Notebook Application</p>
             </div>
          </div>
          <div className="h-[400px] bg-slate-200 rounded-[3rem] overflow-hidden relative group">
             <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="Mockup" />
             <div className="absolute inset-0 bg-brand-orange/40 mix-blend-multiply group-hover:opacity-0 transition-opacity duration-700"></div>
             <div className="absolute top-10 left-10 text-white">
                <div className="bg-white/95 p-3 rounded-2xl shadow-md inline-block">
                  <Logo className="h-10" />
                </div>
                <p className="text-[10px] font-black uppercase tracking-widest mt-4">Environmental / Event Branding</p>
             </div>
          </div>
        </div>

        {/* Final Footer Quote */}
        <div className="text-center space-y-8 border-t border-slate-200 pt-16">
           <div className="flex justify-center">
             <Logo className="h-12" />
           </div>
           <p className="text-slate-400 font-medium italic max-w-xl mx-auto">
             "Bu rehber, Eğitsel İşler Akademisi'nin vizyonunu, disiplinini ve geleceğe olan inancını görselleştirmek amacıyla tasarlanmıştır."
           </p>
           <div className="flex justify-center gap-12">
             <Link to="/" className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-brand-purple transition-colors">ANASAYFA</Link>
             <Link to="/blog" className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-brand-purple transition-colors">BLOG YAZILARI</Link>
             <Link to="/iletisim" className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-brand-purple transition-colors">İLETİŞİM</Link>
           </div>
        </div>

      </div>
    </div>
  );
};

export default BrandIdentity;