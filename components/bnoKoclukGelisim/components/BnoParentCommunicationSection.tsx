import React from 'react';
import { 
  Users, 
  CheckCircle2, 
  FileText, 
  Calendar, 
  Compass, 
  TrendingUp, 
  Eye, 
  ShieldCheck,
  Award
} from 'lucide-react';

export const BnoParentCommunicationSection: React.FC = () => {
  const items = [
    {
      title: 'Başlangıç Veli Görüşmesi',
      icon: <Calendar className="w-5 h-5 text-brand-purple" />,
      desc: 'Sürecin en başında velinin beklentileri, öğrencinin evdeki çalışma dinamiği ve aile içi hedefler ayrıntılı olarak dinlenir ve hizalanır.'
    },
    {
      title: 'Periyodik Veli Görüşmeleri',
      icon: <Users className="w-5 h-5 text-indigo-600" />,
      desc: 'Her ay düzenlenen birebir veli seanslarında öğrencinin ilerlemesi, seans çıktıları ve aileye düşen destekleyici roller değerlendirilir.'
    },
    {
      title: 'Öğrenci Gelişim Raporları (PDF)',
      icon: <FileText className="w-5 h-5 text-emerald-600" />,
      desc: '11 boyutlu BNO Gelişim Karnesi ve deneme net analizlerini içeren şeffaf, resmi dijital karne her dönem veliye teslim edilir.'
    },
    {
      title: 'Akademik Gelişim Takibi',
      icon: <TrendingUp className="w-5 h-5 text-brand-orange" />,
      desc: 'Okul yazılı notları, ders bazında çözülen soru sayıları, konu eksikleri ve telafi durumları net verilerle paylaşılır.'
    },
    {
      title: 'Hedefler & Rota Güncellemesi',
      icon: <Compass className="w-5 h-5 text-brand-purple" />,
      desc: 'Lise, üniversite veya yurt dışı kabulleri doğrultusunda öğrencinin kısa ve orta vadeli kilometre taşları güncellenir.'
    },
    {
      title: 'Koç Gözlemi & Davranışsal Analiz',
      icon: <Eye className="w-5 h-5 text-amber-600" />,
      desc: 'Öğrencinin motivasyon dalgalanmaları, stres yönetimi, masa başı odaklanma süresi ve öz güveni koçun profesyonel gözüyle aktarılır.'
    },
    {
      title: 'Bir Sonraki Dönem Öncelikleri',
      icon: <Award className="w-5 h-5 text-rose-600" />,
      desc: 'Gelecek ay veya dönemde hangi ders, alışkanlık veya sınav stratejisine ağırlık verileceği net ve somut maddelerle belirlenir.'
    }
  ];

  return (
    <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-12 relative overflow-hidden shadow-sm">
      <div className="max-w-3xl mb-10 space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-brand-purple text-xs font-black uppercase tracking-widest">
          <ShieldCheck className="w-4 h-4 text-brand-purple" />
          GÜVEN VE ŞEFFAFLIK İLKESİ
        </div>
        <h3 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
          VELİYİ SÜRECİN DIŞINDA BIRAKMIYORUZ
        </h3>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-normal">
          Öğrencinin bireysel çalışma alanına ve özerkliğine saygı gösterirken, veliyle düzenli ve profesyonel gelişim paylaşımı yapılır. Evdeki çatışmaları azaltıp iş birliğini güçlendiriyoruz.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-white hover:border-brand-purple/40 hover:shadow-md transition-all flex flex-col justify-between group"
          >
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center border border-slate-200 group-hover:scale-105 transition-transform shadow-xs">
                {item.icon}
              </div>
              <h4 className="text-base font-black text-slate-900 group-hover:text-brand-purple transition-colors">
                {item.title}
              </h4>
              <p className="text-xs text-slate-600 font-normal leading-relaxed">
                {item.desc}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center gap-1.5 text-[11px] font-bold text-slate-500">
              <CheckCircle2 className="w-3.5 h-3.5 text-brand-purple" />
              Düzenli Veli Standardı
            </div>
          </div>
        ))}

        {/* Commitment Box */}
        <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-50 via-white to-amber-50/50 border border-purple-200 flex flex-col justify-between shadow-xs">
          <div className="space-y-2">
            <span className="text-[10px] font-black uppercase tracking-widest text-brand-purple">
              ORTAK BAŞARI
            </span>
            <h4 className="text-lg font-black text-slate-950">
              Öğrenci - Koç - Veli Üçgeni
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed font-normal">
              Öğrenci koçunu kendisini denetleyen biri olarak değil, hedeflerine giden yolda yanında duran güçlü bir yol arkadaşı olarak hisseder.
            </p>
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs font-bold text-brand-purple">
            <span>✓ Şeffaf Süreç Yönetimi</span>
          </div>
        </div>
      </div>
    </div>
  );
};
