import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Target, Brain, Sparkles, ShieldCheck, Mail, Phone } from 'lucide-react';
import Logo from '../components/Logo';

const Home: React.FC = () => {
  return (
    <div className="bg-[#FDFDFD] min-h-screen selection:bg-brand-purple selection:text-white font-sans text-slate-900">
      
      {/* 1. HERO BÖLÜMÜ: GELECEĞİ BİLİNÇLE TASARLA */}
      <section className="relative min-h-[75vh] flex items-center overflow-hidden border-b border-purple-100 bg-gradient-to-br from-white via-purple-50/50 to-orange-50/60">
        {/* Abstract Background Shapes */}
        <div className="absolute -top-28 -left-32 h-80 w-80 rounded-full border-[3rem] border-purple-100/50 pointer-events-none"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 md:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-4 mb-8 justify-start">
                <span className="w-12 h-[2px] bg-brand-purple"></span>
                <span className="text-[11px] font-black uppercase tracking-[0.5em] text-brand-purple/70">
                  Eğitsel İşler Akademisi
                </span>
              </div>
              
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black mb-8 leading-[1.04] tracking-[-0.04em] text-slate-950">
                Geleceği <span className="text-brand-purple">Bilinçle</span> Tasarla
              </h1>
              
              <div className="max-w-2xl mr-auto space-y-6">
                <p className="text-lg md:text-2xl text-slate-600 font-medium leading-relaxed border-l-4 border-brand-orange pl-6">
                  Bireyin özgün potansiyelini bilimsel metodolojiler, veri temelli analizler ve NLP odaklı yaklaşımlarla açığa çıkaran bir gelişim ve gelecek tasarımı merkezidir.
                </p>

                <p className="text-sm md:text-base text-slate-500 leading-relaxed font-normal">
                  Akademik hedefler, karakteristik güçler ve geleceğin gereksinimleri arasında bilinçli bir köprü kurarak öğrencilerin ve bireylerin kendi potansiyellerini en yüksek seviyede gerçekleştirmelerine rehberlik ediyoruz.
                </p>

                {/* Minimalist Eylem Butonları */}
                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <Link
                    to="/iletisim"
                    className="px-8 py-4 rounded-2xl bg-brand-purple hover:bg-purple-700 text-white font-black text-xs uppercase tracking-wider transition-all shadow-xl shadow-brand-purple/20 flex items-center gap-3 group"
                  >
                    <span>İletişime Geç</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <a
                    href="mailto:bilgi@egitselisler.com"
                    className="px-8 py-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs uppercase tracking-wider transition-all border border-slate-200 shadow-xs flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4 text-brand-purple" />
                    <span>bilgi@egitselisler.com</span>
                  </a>
                </div>
              </div>
            </motion.div>
            <div className="home-hero-art" aria-hidden="true">
              <img src="/egitselisler-logo-01.png" alt="" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. VİZYONUMUZ - MİSYONUMUZ BÖLÜMÜ */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-white via-purple-50/40 to-white border-b border-purple-100 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Başlık ve Ana Açıklama */}
          <div className="max-w-4xl mx-auto text-center mb-16 space-y-4">
            <motion.span 
              initial={{ opacity: 0, y: -10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-brand-orange font-black uppercase tracking-[0.4em] text-xs inline-block"
            >
              VİZYONUMUZ - MİSYONUMUZ
            </motion.span>

            <motion.h2 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-5xl md:text-6xl font-black text-slate-950 leading-[1.05] tracking-tight uppercase"
            >
              Gelişimi Bir <span className="text-brand-purple underline decoration-brand-yellow/50 underline-offset-8">Mühendis</span> Hassasiyetiyle Tasarlıyoruz.
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-base sm:text-lg text-slate-600 leading-relaxed font-medium max-w-3xl mx-auto pt-2"
            >
              Akademimiz, sadece akademik başarıya odaklanmak yerine, bireyin yaşam yolculuğunu bütünsel bir perspektifle iyileştirmeyi hedefler. 
              Modern eğitim sisteminin standartları ile bireyin özgün yetenekleri arasındaki köprüyü, veriye dayalı analizlerle inşa ediyoruz.
            </motion.p>
          </div>

          {/* Vizyon ve Misyon Çift Kartı */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Vizyonumuz Kartı */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
                 className="p-8 sm:p-10 rounded-3xl bg-purple-50/80 border border-purple-100 shadow-sm space-y-4 relative overflow-hidden"
            >
              <div className="w-12 h-12 rounded-2xl bg-purple-100 text-brand-purple flex items-center justify-center mb-4">
                <Target className="w-6 h-6" />
              </div>
              <span className="text-xs font-black uppercase tracking-widest text-brand-purple block">
                Geleceğe Bakışımız
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                Vizyonumuz
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
                Dünyada ve ülkemizde hızla dönüşen mesleki ve teknolojik dinamikler karşısında; ezbere dayalı kalıpları kırarak, her bireyin kendi öz potansiyelini, bilişsel kabiliyetlerini ve karakteristik gücünü keşfedip bilinçle yönettiği bir gelecek mimarisi oluşturmak. Geleceği rastlantısal bir bekleyişten çıkarıp somut ve bilinçli bir projeksiyona dönüştürmektir.
              </p>
            </motion.div>

            {/* Misyonumuz Kartı */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
               className="p-8 sm:p-10 rounded-3xl bg-orange-50/70 border border-orange-100 shadow-sm space-y-4 relative overflow-hidden"
            >
              <div className="w-12 h-12 rounded-2xl bg-orange-100 text-brand-orange flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <span className="text-xs font-black uppercase tracking-widest text-brand-orange block">
                Varoluş Amacımız
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                Misyonumuz
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
                Akademik başarıyı sadece sınav puanlarından ibaret görmeyip; bireyin zihinsel modellerini (NLP), bilişsel odaklanma kapasitesini, analitik problem çözme kabiliyetini ve yaşam vizyonunu bütünsel bir yaklaşımla geliştirmek. Bilimsel testler, objektif veri modelleri ve sürdürülebilir koçluk disipliniyle bireye güvenilir bir rehberlik sunmaktır.
              </p>
            </motion.div>
          </div>

          {/* 3 Temel Metodolojik Sütun */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { 
                title: 'Potansiyel Keşfi & Bilişsel Farkındalık', 
                desc: 'Zihinsel süreçleri, öğrenme kanallarını ve bilişsel eğilimleri analiz ederek değişimi içeriden dışarıya başlatıyoruz.', 
                icon: Brain,
                color: 'text-brand-purple',
                bg: 'bg-purple-50'
              },
              { 
                title: 'Kariyer & Gelecek Tasarımı', 
                desc: 'Geleceği belirsiz bir bekleyişten çıkarıp; mizaç, yetenek ve hedef eşleşmesiyle bilinçli bir projeksiyona dönüştürüyoruz.', 
                icon: Compass,
                color: 'text-brand-orange',
                bg: 'bg-orange-50'
              },
              { 
                title: 'NLP Metodolojisi & Bütünsel Yaklaşım', 
                desc: 'Dil ve zihin kalıplarını, bireyin yüksek motivasyonu, öz disiplini ve uzun vadeli hedefleriyle tam uyumlu hale getiriyoruz.', 
                icon: Sparkles,
                color: 'text-amber-600',
                bg: 'bg-amber-50'
              }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                   className="p-8 bg-white border border-purple-100 border-t-4 border-t-brand-purple rounded-3xl hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className={`w-12 h-12 ${item.bg} ${item.color} rounded-2xl flex items-center justify-center mb-5`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h4 className="font-black text-slate-950 uppercase tracking-tight text-base mb-3 leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-slate-600 text-sm font-medium leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <Logo className="h-8 max-h-8" />
          <div className="flex gap-4">
            <span className="text-[9px] font-medium text-slate-400 uppercase tracking-widest">NLP Temelli</span>
            <span className="text-[9px] font-medium text-slate-400 uppercase tracking-widest">Bilimsel Analiz</span>
            <span className="text-[9px] font-medium text-slate-400 uppercase tracking-widest">Kariyer Tasarımı</span>
          </div>
          <p className="text-slate-400 font-medium uppercase tracking-[0.5em] text-[9px]">Eğitsel İşler Akademisi © 2026</p>
        </div>
      </footer>

    </div>
  );
};

export default Home;
