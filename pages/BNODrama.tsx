
import React from 'react';
import { Link } from 'react-router-dom';
import { Theater, Sparkles } from 'lucide-react';

const BNODrama: React.FC = () => {
  const ageGroups = [
    {
      age: "10-13 YAŞ (ORTAOKUL)",
      title: "KARİYER KAŞİFLERİ",
      subtitle: "Meslekler Dünyasına İlk Adım",
      description: "Öğrencilerin oyun ve doğaçlama yoluyla farklı sektörleri keşfettiği, kendi yeteneklerini 'rol yaparak' fark ettiği başlangıç seviyesidir.",
      focus: ["İlgi Alanı Analizi", "Empati Gelişimi", "Sektörel Farkındalık", "Özgüven İnşası"],
      color: "border-orange-200 bg-orange-50/30",
      accent: "bg-orange-500"
    },
    {
      age: "14-18 YAŞ (LİSE)",
      title: "KARİYER STRATEJİSTLERİ",
      subtitle: "Geleceğin Profesyonel Provası",
      description: "Gerçek iş dünyası senaryoları, kriz yönetimi ve mülakat simülasyonları ile öğrencilerin seçmeyi düşündükleri meslekleri derinlemesine test ettiği ileri seviyedir.",
      focus: ["Mesleki Rol Simülasyonları", "Kriz & Karar Verme", "Profesyonel İletişim", "Liderlik Becerileri"],
      color: "border-purple-200 bg-purple-50/30",
      accent: "bg-purple-600"
    }
  ];

  return (
    <div className="py-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation & Header */}
        <div className="text-center mb-16">
          <Link to="/bno-basari-akademisi" className="text-slate-400 font-bold text-[10px] tracking-[0.4em] hover:text-purple-600 transition-colors mb-4 inline-flex items-center gap-2 group uppercase">
            <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" /></svg>
            BNO'YA DÖN (BÜYÜYÜNCE NE OLACAKSIN?)
          </Link>
          <h1 className="text-5xl md:text-7xl font-black text-purple-950 mb-4 tracking-tighter uppercase italic">
            BNO <span className="text-orange-500">DRAMA</span> ATÖLYELERİ
          </h1>
          <p className="text-slate-500 max-w-2xl mx-auto text-sm font-bold uppercase tracking-[0.4em]">Meslek Seçiminde "Prova" Dönemi Başlıyor</p>
        </div>

        {/* Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="relative">
            <div className="aspect-square bg-purple-50/50 rounded-[3rem] overflow-hidden shadow-2xl relative group flex items-center justify-center p-20 border border-purple-100">
              <Theater className="w-48 h-48 text-brand-purple/20 group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-950/20 to-transparent opacity-60"></div>
              <div className="absolute bottom-10 left-10 text-brand-purple">
                <p className="text-6xl font-black opacity-20 mb-2">🎭</p>
                <h3 className="text-2xl font-bold">Sahne Senin, <br/>Gelecek Senin!</h3>
              </div>
            </div>
            {/* Floating Badge */}
            <div className="absolute -top-8 -right-8 bg-yellow-400 text-purple-950 p-8 rounded-full shadow-2xl rotate-12 font-black text-center border-4 border-white">
              <span className="text-xs block leading-tight">MESLEK</span>
              <span className="text-2xl block leading-tight">SAHNESİ</span>
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl font-black text-purple-900 leading-tight">Meslekleri Sadece Araştırmayın, <span className="text-orange-600">Bizzat Deneyimleyin.</span></h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              BNO Drama Atölyeleri, öğrencilerin meslek seçimi sürecinde yaşadığı kararsızlığı ortadan kaldırmak için tasarlanmış bir "deneyim laboratuvarıdır". Drama tekniklerini NLP ve Kariyer Danışmanlığı ile harmanlayarak, öğrencilere güvenli bir alanda hata yapma ve farklı kimlikleri test etme imkanı sunuyoruz.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <span className="text-3xl mb-3 block">🧬</span>
                <h4 className="font-bold text-purple-900 mb-1">Deneysel Öğrenme</h4>
                <p className="text-xs text-slate-500">Teorik bilgiyi eyleme dönüştüren interaktif süreçler.</p>
              </div>
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <span className="text-3xl mb-3 block">💡</span>
                <h4 className="font-bold text-purple-900 mb-1">Keskin Gözlem</h4>
                <p className="text-xs text-slate-500">Kendi potansiyelini sahne üzerinde tarafsız izleme.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Age Groups Section */}
        <section className="space-y-12 mb-24">
          <div className="text-center">
            <h2 className="text-3xl font-black text-purple-950 uppercase tracking-tight">YAŞ GRUPLARINA ÖZEL ATÖLYELER</h2>
            <p className="text-slate-500 mt-2">Her gelişim evresine uygun, özel olarak kurgulanmış meslek simülasyonları.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ageGroups.map((group, idx) => (
              <div key={idx} className={`p-10 md:p-14 rounded-[3rem] border-2 shadow-sm flex flex-col transition-all hover:shadow-2xl ${group.color}`}>
                <span className={`inline-block self-start text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-8 ${group.accent}`}>
                  {group.age}
                </span>
                <h3 className="text-3xl md:text-4xl font-black text-purple-950 mb-2 uppercase tracking-tighter">{group.title}</h3>
                <h4 className="text-lg font-bold text-slate-400 mb-6 italic">{group.subtitle}</h4>
                <p className="text-slate-600 leading-relaxed mb-10 flex-grow">{group.description}</p>
                
                <div className="space-y-4 mb-12">
                   <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Odak Alanları:</p>
                   <div className="flex flex-wrap gap-2">
                     {group.focus.map((f, i) => (
                       <span key={i} className="bg-white/80 border border-slate-100 px-4 py-2 rounded-xl text-xs font-bold text-slate-700 shadow-sm">
                         {f}
                       </span>
                     ))}
                   </div>
                </div>

                <Link to="/iletisim" className={`${group.accent} text-white text-center py-4 rounded-2xl font-black text-sm tracking-widest uppercase hover:opacity-90 transition-all shadow-xl`}>
                  ATÖLYE DETAYI VE KAYIT
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Why Drama? Professional Insights */}
        <section className="bg-purple-950 rounded-[4rem] p-12 md:p-24 text-white relative overflow-hidden">
           <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
           <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-5xl font-black mb-8 leading-tight">Neden Drama Yoluyla <br/><span className="text-yellow-400 underline decoration-orange-500">Meslek Seçimi?</span></h2>
                <div className="space-y-6">
                  {[
                    { t: "Görünür Kılmak", d: "Öğrenci, seçmek istediği mesleğin sadece 'ismini' değil, o mesleğin günlük zorluklarını ve duygusunu sahnede görür." },
                    { t: "Hata Yapma Özgürlüğü", d: "Gerçek hayatta telafisi zor olan kariyer hatalarını drama salonunda güvenle deneyimleyip ders çıkarır." },
                    { t: "Karar Verme Çevikliği", d: "Doğaçlama çalışmaları, kriz anlarında hızlı ve doğru karar verme yetisini geliştirir." }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="font-bold text-orange-400 uppercase text-sm tracking-widest">{item.t}</h4>
                        <p className="text-purple-200 text-sm leading-relaxed mt-1">{item.d}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-xl p-10 rounded-[3rem] border border-white/10">
                 <h4 className="text-2xl font-black mb-6 uppercase tracking-tight">Kayıt Süreci</h4>
                 <p className="text-purple-200 mb-8 font-light">
                   BNO Drama Atölyeleri, yaş gruplarına özel olarak 6 haftalık dönemler halinde gerçekleştirilir. Katılım öncesi uzmanlarımızla kısa bir ön görüşme yapılır.
                 </p>
                 <Link to="/iletisim" className="block w-full bg-white text-purple-950 text-center py-5 rounded-2xl font-black text-sm tracking-widest hover:bg-yellow-400 transition-all shadow-2xl">
                    BAŞVURU FORMU OLUŞTUR
                 </Link>
                 <p className="text-[10px] text-center mt-6 text-purple-400 font-bold uppercase tracking-widest">Kontenjanlar sınırlıdır.</p>
              </div>
           </div>
        </section>
      </div>
    </div>
  );
};

export default BNODrama;
