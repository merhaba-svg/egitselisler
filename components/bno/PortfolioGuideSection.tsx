import React, { useState } from 'react';
import { 
  FileText, Award, Heart, Users, Sparkles, 
  ArrowRight, Check, Compass, BookOpen, Lightbulb, ShieldCheck, Globe
} from 'lucide-react';
import AcademixLogo from '../AcademixLogo';

export interface PortfolioArea {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  badgeBg: string;
  examples: string[];
  actionAdvice: string;
  whyMatters: string;
}

const PORTFOLIO_AREAS: PortfolioArea[] = [
  {
    id: 'akademik-gelisim',
    title: '1. Akademik Gelişim ve Başarılar',
    subtitle: 'Ders notlarının ötesinde entelektüel merak ve derinleşme kanıtları',
    icon: Award,
    accentColor: 'text-purple-600',
    badgeBg: 'bg-purple-50 text-purple-700 border-purple-200',
    examples: [
      'Okul ders ortalaması (OBP) ve istikrarlı yükseliş grafiği',
      'Ulusal veya uluslararası olimpiyatlar (TÜBİTAK, Kanguru Matematik)',
      'AP (Advanced Placement) veya IB ders sertifikaları ve sınav skorları',
      'Bilim şenliği projeleri, Teknofest veya akademik makale çalışmaları'
    ],
    actionAdvice: 'Yalnızca sınav sonucunu değil, zorlandığın bir konuda nasıl ilerleme kaydettiğini, hangi kaynaklardan beslendiğini somut kanıtlarla belgele.',
    whyMatters: 'Üniversiteler öğrencinin sadece ezberleyen değil, merak ettiği bir konunun peşine düşüp derinleşebilen bir zihne sahip olduğunu görmek ister.'
  },
  {
    id: 'sosyal-sorumluluk',
    title: '2. Sosyal Sorumluluk ve Gönüllülük',
    subtitle: 'Topluma, çevreye ve canlılara fayda üreten duyarlı vatandaşlık bilinci',
    icon: Heart,
    accentColor: 'text-rose-600',
    badgeBg: 'bg-rose-50 text-rose-700 border-rose-200',
    examples: [
      'Sivil toplum kuruluşlarında (TEGV, TEMA, Kızılay vb.) düzenli gönüllülük',
      'Akran öğrenimi veya dezavantajlı çocuklara yönelik ders desteği projeleri',
      'Çevre temizliği, sokak hayvanlarını koruma veya geri dönüşüm kampanyaları',
      'Okul içinde başlatılan ve sürdürülen bir yardım veya dayanışma kulübü'
    ],
    actionAdvice: 'Onlarca projede birer gün bulunmaktansa, tek bir alanda en az 6 ay boyunca süreklilik göstermek ve somut bir etki yaratmak çok daha değerlidir.',
    whyMatters: 'Sosyal sorumluluk, öğrencinin bencil olmadığını, empati kurabildiğini ve toplumun bir parçası olarak sorumluluk aldığını kanıtlar.'
  },
  {
    id: 'kulupler-sanat-spor',
    title: '3. Kulüpler, Sanat, Spor ve Etkinlikler',
    subtitle: 'Takım ruhu, disiplin, yaratıcılık ve çok boyutlu karakter inşası',
    icon: Users,
    accentColor: 'text-blue-600',
    badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
    examples: [
      'MUN (Model United Nations), münazara veya felsefe kulübü delegelikleri',
      'Lisanslı spor faaliyetleri, okul takımı veya maraton katılımları',
      'Bir müzik enstrümanında ilerleme, koro veya orkestra çalışmaları',
      'Tiyatro, sahne sanatları, resim veya fotoğraf sergisi açma deneyimleri'
    ],
    actionAdvice: 'Sadece pasif bir katılımcı olmakla yetinme; organizasyon komitesinde görev al, bir etkinlik tasarla veya kulüp başkanlığı gibi liderlik rolleri üstlen.',
    whyMatters: 'Spor ve sanat; öğrencinin stres yönetimi, odaklanma süresi ve disiplin gibi kritik yaşam becerilerini geliştirdiğini gösterir.'
  },
  {
    id: 'kisisel-projeler',
    title: '4. Kişisel Projeler ve Araştırmalar',
    subtitle: 'Öğrencinin kendi inisiyatifiyle hayata geçirdiği özgün ürün ve fikirler',
    icon: Sparkles,
    accentColor: 'text-amber-600',
    badgeBg: 'bg-amber-50 text-amber-700 border-amber-200',
    examples: [
      'Kendi yazdığın bir web sitesi, mobil uygulama veya açık kaynak kod projesi',
      'Yazılan bir öykü kitabı, hazırlanan bir fanzin veya podcast yayın serisi',
      'Bir mühendislik prototipi, robotik maket veya deneysel bilim düzeneği',
      'İlgilendiğin bir konuda yürüttüğün bağımsız literatür taraması ve rapor'
    ],
    actionAdvice: 'Seni gerçekten heyecanlandıran bir sorunun peşine düş; onu küçük bir prototip, blog yazısı veya somut bir projeye dönüştürerek arşivle.',
    whyMatters: 'Kişisel projeler, kimseden ödev veya not beklentisi olmadan içsel motivasyonla çalıştığının en saf kanıtıdır.'
  }
];

interface PortfolioGuideSectionProps {
  onOpenConsultation?: () => void;
}

export const PortfolioGuideSection: React.FC<PortfolioGuideSectionProps> = ({ onOpenConsultation }) => {
  const [activeTab, setActiveTab] = useState<string>('akademik-gelisim');

  const currentArea = PORTFOLIO_AREAS.find(a => a.id === activeTab) || PORTFOLIO_AREAS[0];

  return (
    <section id="portfolyo-rehberi" className="py-20 md:py-24 bg-slate-50/60 border-b border-slate-200/80 scroll-mt-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Bölüm Başlığı */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 text-brand-purple text-xs font-black uppercase tracking-wider border border-purple-200">
            <FileText className="w-3.5 h-3.5 text-brand-orange" />
            <span>BNO Portfolyo ve Gelişim Rehberi</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Notlarının Ötesinde <br />
            <span className="text-brand-purple underline decoration-purple-300">Seni Anlatan Bir Hikâyen Var</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed max-w-2xl mx-auto">
            "Üniversiteye hazırlanırken yalnızca akademik başarı değil; ilgi alanların, katıldığın etkinlikler, geliştirdiğin projeler ve kazandığın deneyimler de kişisel gelişiminin önemli parçalarıdır."
          </p>
        </div>

        {/* 4 Ana Alan Sekmeleri ve İnteraktif Vitrin */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sol: 4 Alan Butonları */}
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-black text-slate-400 uppercase tracking-widest block px-2">
              Portfolyo Boyutları:
            </span>

            {PORTFOLIO_AREAS.map((area) => {
              const IconComp = area.icon;
              const isSelected = activeTab === area.id;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => setActiveTab(area.id)}
                  className={`w-full p-4 sm:p-5 rounded-2xl text-left transition-all border cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? 'bg-white border-brand-purple shadow-md ring-2 ring-purple-100'
                      : 'bg-white/80 hover:bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-purple-100' : 'bg-slate-100'
                    }`}>
                      <IconComp className={`w-5 h-5 ${area.accentColor}`} />
                    </div>
                    <div className="truncate">
                      <h4 className={`text-sm font-black truncate ${
                        isSelected ? 'text-brand-purple' : 'text-slate-900'
                      }`}>
                        {area.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 font-medium truncate mt-0.5">
                        {area.subtitle}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className={`w-4 h-4 shrink-0 transition-transform ${
                    isSelected ? 'text-brand-purple translate-x-1' : 'text-slate-300'
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Sağ: Seçilen Alanın Detaylı Rehberi */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-8 text-left space-y-6">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-purple-50 text-brand-purple border border-purple-200">
                  Boyut İncelemesi
                </span>
                <h3 className="text-xl font-black text-slate-900 tracking-tight mt-1.5">
                  {currentArea.title}
                </h3>
              </div>
              <span className="text-xs text-slate-400 font-medium">BNO Önerileri</span>
            </div>

            {/* Örnek Faaliyetler */}
            <div className="space-y-3">
              <span className="text-xs font-black text-slate-900 uppercase tracking-wider block">
                Bu Alanda Neler Yapabilirsin? (Örnekler)
              </span>
              <div className="space-y-2">
                {currentArea.examples.map((ex, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-700 font-medium flex items-start gap-2.5">
                    <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[2.5]" />
                    </div>
                    <span>{ex}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Uygulanabilir Tavsiye Kutusu */}
            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-1">
              <span className="text-[11px] font-black text-amber-950 uppercase tracking-wider block">
                Altın Tavsiye:
              </span>
              <p className="text-xs text-amber-900 font-medium leading-relaxed">
                {currentArea.actionAdvice}
              </p>
            </div>

            {/* Neden Önemli? */}
            <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100 space-y-1">
              <span className="text-[11px] font-black text-brand-purple uppercase tracking-wider block">
                Üniversite Başvurularında Neden Önemli?
              </span>
              <p className="text-xs text-purple-950 font-medium leading-relaxed">
                {currentArea.whyMatters}
              </p>
            </div>

          </div>
        </div>

        {/* REHBER: PORTFOLYO GELİŞTİRMEYE NEREDEN BAŞLAMALIYIM? */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-10 text-left space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-black text-brand-orange uppercase tracking-wider">
                <Compass className="w-4 h-4" />
                <span>Pratik Başlangıç Rehberi</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                Portfolyo Geliştirmeye Nereden Başlamalıyım?
              </h3>
            </div>
            <span className="text-xs text-slate-400 font-medium">4 Adımlı BNO Yolu</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              {
                step: '01',
                title: 'Merak Envanteri Çıkar',
                desc: 'Hangi konular seni saatlerce araştırmaya sürüklüyor? İlgi alanlarını listeleyerek başla.'
              },
              {
                step: '02',
                title: 'Küçük Bir Adımla Başla',
                desc: 'Haftada yalnızca 2 saat ayırabileceğin bir kulüp, araştırma veya gönüllülük projesi seç.'
              },
              {
                step: '03',
                title: 'Düzenli Olarak Belgele',
                desc: 'Yaptığın her çalışmanın fotoğrafını, raporunu veya sertifikasını dijital bir klasörde topla.'
              },
              {
                step: '04',
                title: 'Yansıtıcı Düşün (Reflection)',
                desc: 'Bu deneyim sana ne öğretti? Hangi zorluğu nasıl aştın? Kısa değerlendirme notları yaz.'
              }
            ].map((st) => (
              <div key={st.step} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-2">
                <span className="text-xl font-black text-brand-purple">{st.step}</span>
                <h4 className="text-xs font-black text-slate-900">{st.title}</h4>
                <p className="text-[11px] text-slate-600 font-medium leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>

          {/* DENGELİ & GERÇEKÇİ ÇERÇEVE NOTU */}
          <div className="p-5 rounded-2xl bg-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-xs">
              <strong className="text-brand-orange block text-sm font-black">
                Önemli ve Rahatlatıcı Bilgilendirme:
              </strong>
              <p className="text-slate-300 font-medium leading-relaxed">
                Portfolyo özellikle yurt dışı üniversite kabulleri (İngiltere, ABD, Hollanda vb.) ve burs başvurularında kritik bir fark yaratır. Ancak <strong>portfolyo her üniversite veya her bölüm için zorunlu değildir.</strong> Asıl amaç, öğrencinin kendisini keşfetmesi ve yaşam boyu öğrenme tutkusunu somutlaştırmasıdır.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="h-6 flex items-center bg-white/10 px-3 py-1.5 rounded-xl border border-white/15">
                <AcademixLogo size="sm" showSubtitle={false} />
              </div>
              <button
                type="button"
                onClick={() => {
                  if (onOpenConsultation) {
                    onOpenConsultation();
                  } else {
                     const el = document.getElementById('bno-icerikler-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="px-5 py-2.5 rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider transition whitespace-nowrap cursor-pointer shadow-md"
              >
                Portfolyo Danışmanlığı
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default PortfolioGuideSection;
