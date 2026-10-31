import React from 'react';
import { 
  Zap, 
  Target, 
  BookOpen, 
  Timer, 
  TrendingUp, 
  CheckCircle2, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const BnoSpeedReadingSection: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Başlangıç Okuma Hızı Ölçümü',
      desc: 'Öğrencinin dakikada okuduğu kelime sayısı ve mevcut anlama yüzdesi standart bilimsel metinlerle ölçülür.'
    },
    {
      num: '02',
      title: 'Okuduğunu Anlama & Derin Algılama',
      desc: 'Sadece hızlı geçmek değil; metindeki ana fikir, yardımcı düşünceler ve örtülü anlamları anında kavrama antrenmanı.'
    },
    {
      num: '03',
      title: 'Paragraf Çalışmaları & Taktikler',
      desc: 'Yeni nesil LGS ve YKS uzun paragraf sorularında soru kökü, eleme stratejisi ve anahtar kelime avı.'
    },
    {
      num: '04',
      title: 'Dikkat ve Konsantrasyon Gelişimi',
      desc: 'Okurken satır atlama, başa dönme ve zihnin dağılmasını önleyen göz kası egzersizleri ve görsel odak.'
    },
    {
      num: '05',
      title: 'Zihinsel Odaklanma & Blok Çalışma',
      desc: 'Sınav boyunca dikkatin düşmeden yüksek tempoda kalmasını sağlayan zihinsel dayanıklılık uygulamaları.'
    },
    {
      num: '06',
      title: 'Sınavlarda Süre Yönetimi',
      desc: 'Türkçe ve sözel bölümlerde 15-20 dakika süre tasarrufu sağlayarak sayısal derslere daha geniş zaman bırakma.'
    },
    {
      num: '07',
      title: 'Periyodik Gelişim Ölçümü',
      desc: 'Haftalık Fixoku ilerleme grafikleri, kelime/dakika artış eğrileri ve öğrenci karnesine düzenli işleme.'
    }
  ];

  return (
    <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-12 relative overflow-hidden shadow-sm">
      {/* Background visual accents */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-100/50 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-orange-100/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative z-10 space-y-10">
        
        {/* Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-brand-orange text-xs font-black uppercase tracking-widest mb-3">
            <Zap className="w-4 h-4 text-brand-orange" />
            BNO LİSE & BNO LGS TEMEL BİLEŞENİ
          </div>
          <h3 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-tight">
            HIZLI OKUMA • ANLAMA • ODAKLANMA
          </h3>
          <p className="text-slate-600 text-sm sm:text-base mt-3 font-normal leading-relaxed">
            Yeni nesil sınavlarda başarının anahtarı sadece bilgi değil; sayfalarca süren metinleri ilk okuyuşta doğru anlamak ve süreyi yönetebilmektir. BNO Koçluk Programlarında Fixoku altyapısı doğal ve entegre bir modül olarak sunulur.
          </p>
        </div>

        {/* 7 Content Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {steps.map((item, idx) => (
            <div 
              key={idx}
              className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-brand-purple/40 hover:bg-white hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="w-8 h-8 rounded-lg bg-orange-100/80 text-brand-orange border border-orange-200 font-black text-xs flex items-center justify-center">
                    {item.num}
                  </span>
                  <Sparkles className="w-4 h-4 text-slate-400 group-hover:text-brand-orange transition-colors" />
                </div>
                <h4 className="text-sm font-black text-slate-900 group-hover:text-brand-purple transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-600 font-normal leading-relaxed mt-2">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}

          {/* Metric Highlight Box as 8th tile */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-50 via-white to-orange-50/60 border border-purple-200 flex flex-col justify-between shadow-xs">
            <div className="space-y-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-brand-purple">
                ÖLÇÜLEBİLİR SONUÇLAR
              </span>
              <h4 className="text-lg font-black text-slate-950">
                Ortalama 2.4 Kat Hız & %85+ Anlama Oranı
              </h4>
              <p className="text-xs text-slate-600 font-medium leading-relaxed">
                Fixoku egzersizleriyle sınavlarda ortalama 18 dakika süre avantajı elde edilir.
              </p>
            </div>
            <Link
              to="/hizli-okuma-fixoku"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-brand-purple hover:text-brand-purple/80 group"
            >
              Fixoku Teknolojisini Keşfet
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};
