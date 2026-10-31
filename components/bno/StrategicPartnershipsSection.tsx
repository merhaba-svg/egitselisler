import React from 'react';
import { ShieldCheck, Zap, Globe, ArrowRight, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import FixokuLogo from '../FixokuLogo';
import AcademixLogo from '../AcademixLogo';

export const StrategicPartnershipsSection: React.FC = () => {
  return (
    <section className="py-16 md:py-20 bg-slate-50/70 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-left">
        
        {/* Başlık */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-black uppercase tracking-widest text-brand-purple">
            ÇÖZÜM ORTAKLIKLARIMIZ
          </span>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            BNO Başarı Ekosistemi ve Uzman İş Birlikleri
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            Öğrencilerimize en yüksek nitelikte gelişim sunmak adına odaklanma ve yurt dışı kabul süreçlerinde alanının öncü kurumlarıyla koordineli çalışıyoruz.
          </p>
        </div>

        {/* 2 Partner Kartı */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          
          {/* 1. Fixoku */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="h-8 flex items-center">
                  <FixokuLogo size="md" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md bg-orange-50 text-brand-orange border border-orange-200">
                  Odaklanma & Hız
                </span>
              </div>

              <div>
                <h4 className="text-lg font-black text-slate-950">
                  Fixoku – Anlayarak Hızlı Okuma ve Odaklanma
                </h4>
                <p className="text-xs text-slate-600 font-medium leading-relaxed mt-2">
                  Öğrencilerin okuma hızını, okuduğunu anlama derinliğini, dikkat ve odaklanma becerilerini geliştirmeyi amaçlayan yapay zekâ destekli eğitim desteği. Sınavlarda süre yetiştirme ve yeni nesil paragraf sorularında hız kazandırır.
                </p>
              </div>

              <div className="space-y-2 pt-2">
                {[
                  'Yapay zekâ algoritmalarıyla kişiselleştirilmiş okuma egzersizleri',
                  'Sınavlarda soru başına harcanan süreyi %30 ila %50 azaltma',
                  'Dikkat dağınıklığını önleyen bilişsel odaklanma antrenmanları'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                    <Zap className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <Link
                to="/hizli-okuma-fixoku"
                className="text-xs font-bold text-brand-orange hover:text-orange-700 flex items-center gap-1.5 transition"
              >
                <span>Fixoku Programını İncele</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <span className="text-[11px] font-semibold text-slate-400">
                Resmi Entegrasyon
              </span>
            </div>
          </div>

          {/* 2. Academix */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="h-8 flex items-center">
                  <AcademixLogo size="md" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200">
                  Global Başvuru
                </span>
              </div>

              <div>
                <h4 className="text-lg font-black text-slate-950">
                  Academix – Yurtdışı Eğitim Danışmanlığı
                </h4>
                <p className="text-xs text-slate-600 font-medium leading-relaxed mt-2">
                  BNO, öğrencinin hedeflerini ve akademik hazırlık ihtiyaçlarını belirlemeye destek olur. Yurtdışı üniversite başvuru, kayıt, vize ve ilgili tüm resmi danışmanlık süreçleri köklü çözüm ortağımız <strong>Academix</strong> tarafından titizlikle yürütülür.
                </p>
              </div>

              <div className="space-y-2 pt-2">
                {[
                  'İngiltere, ABD, Kanada, Hollanda, İtalya ve Almanya üniversite kabulleri',
                  'Burslu program seçenekleri, başvuru dosyası ve vize süreçleri',
                  'AP, IB ve dil yeterlilik skorlarına göre en doğru okul eşleştirmesi'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                    <Globe className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <Link
                to="/yurt-disi-egitim"
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1.5 transition"
              >
                <span>Yurt Dışı Eğitim Yol Haritası</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <a
                href="https://www.academix.com.tr/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-bold text-slate-500 hover:text-slate-800 flex items-center gap-1"
              >
                <span>academix.com.tr</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default StrategicPartnershipsSection;
