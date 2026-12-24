import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, Sparkles, ArrowRight, RotateCcw, 
  GraduationCap, Target, Compass, BookOpen, Award, Check
} from 'lucide-react';

export interface RoadmapItem {
  id: string;
  title: string;
  desc: string;
}

export interface GradeRoadmap {
  gradeKey: string;
  badge: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  items: RoadmapItem[];
}

export const ROADMAP_DATA: GradeRoadmap[] = [
  {
    gradeKey: '8',
    badge: '8. Sınıf',
    title: '8. Sınıf – LGS ve Liseye Geçiş',
    subtitle: 'Akademik disiplin, odaklanma ritmi ve doğru lise hedefi belirleme dönemi',
    icon: GraduationCap,
    items: [
      {
        id: '8-1',
        title: 'Öğrenme alışkanlıklarını tanıma',
        desc: 'Bireysel ders çalışma ritmini, verimli saatlerini ve öğrenme stilini (görsel/işitsel/kinestetik) tespit etme.'
      },
      {
        id: '8-2',
        title: 'Dikkat ve odaklanma',
        desc: 'Masa başında bölünmeden kalabilme, dikkat dağınıklığını önleme ve Fixoku hızlı okuma/odaklanma egzersizleri.'
      },
      {
        id: '8-3',
        title: 'Zaman yönetimi',
        desc: 'Haftalık çalışma blokları, ödev ve dinlenme dengesi kurma, deneme sınavlarında zamanı doğru yönetme.'
      },
      {
        id: '8-4',
        title: 'LGS hazırlığı',
        desc: 'Yeni nesil MEB problem analizleri, eksik konu haritası ve her deneme sonrasında 4 boyutlu hata analizi.'
      },
      {
        id: '8-5',
        title: 'Lise seçeneklerini değerlendirme',
        desc: 'Fen liseleri, Anadolu liseleri, IB DP veya AP akreditasyonlu liseler arasındaki farkları ve hedefleri araştırma.'
      }
    ]
  },
  {
    gradeKey: '9',
    badge: '9. Sınıf',
    title: '9. Sınıf – Kendini Tanıma',
    subtitle: 'Lise hayatına uyum sağlama, potansiyelini keşfetme ve güçlü yönleri bulma dönemi',
    icon: Compass,
    items: [
      {
        id: '9-1',
        title: 'İlgi ve yetenekleri keşfetme',
        desc: 'BNO Karakter ve Mizaç Analizi ile içsel motivasyonları, merak duyulan alanları ve yetenek haritasını çıkarma.'
      },
      {
        id: '9-2',
        title: 'Güçlü yönleri belirleme',
        desc: 'Hangi derslerde ve konularda doğal bir kavrayışa sahip olunduğunu fark etme ve bu yönleri öne çıkarma.'
      },
      {
        id: '9-3',
        title: 'Ders çalışma alışkanlıkları',
        desc: 'Lise müfredatının derinleşen yapısına uygun not tutma, düzenli tekrar ve akademik öz disiplin geliştirme.'
      },
      {
        id: '9-4',
        title: 'Kulüp ve sosyal etkinlikler',
        desc: 'Okul kulüpleri (münazara, robotik, tiyatro, spor, sanat) aracılığıyla sosyal becerileri ve liderliği güçlendirme.'
      },
      {
        id: '9-5',
        title: 'Farklı meslek alanlarını tanıma',
        desc: 'BNO Kariyer Keşif Merkezi ile mesleklerin günlük pratiklerini ve geleceğin yükselen disiplinlerini inceleme.'
      }
    ]
  },
  {
    gradeKey: '10',
    badge: '10. Sınıf',
    title: '10. Sınıf – Kariyer Keşfi',
    subtitle: 'Alan seçimi, kariyer rotalarını netleştirme ve uluslararası programları tanıma dönemi',
    icon: Target,
    items: [
      {
        id: '10-1',
        title: 'Meslek ve bölüm araştırmaları',
        desc: 'Üniversite lisans bölümleri, taban başarı sıralamaları, ders programları ve çalışma ortamlarını derinlemesine inceleme.'
      },
      {
        id: '10-2',
        title: 'Akademik hedef belirleme',
        desc: '11. sınıf için Alan Seçimi (Sayısal, Eşit Ağırlık, Sözel, Dil) kararını veri odaklı ve bilinçli olarak verme.'
      },
      {
        id: '10-3',
        title: 'Türkiye ve yurtdışı üniversite seçenekleri',
        desc: 'YKS ile yurt içi üniversiteler ve yurt dışı eğitim modellerinin kabul koşullarını, bütçelerini karşılaştırma.'
      },
      {
        id: '10-4',
        title: 'IB, AP ve A Level gibi akademik programları tanıma',
        desc: 'Uluslararası diploma ve sınav programlarının (Advanced Placement, IB, A Level) avantajlarını öğrenme.'
      },
      {
        id: '10-5',
        title: 'Dil gelişimi ve kişisel projeler',
        desc: 'İngilizce seviyesini CEFR C1 düzeyine taşıma (IELTS/TOEFL) ve ilgi alanına uygun ilk kişisel projeyi başlatma.'
      }
    ]
  },
  {
    gradeKey: '11',
    badge: '11. Sınıf',
    title: '11. Sınıf – Hedefleri Netleştirme',
    subtitle: 'Sınav hazırlığını hızlandırma, portfolyoyu olgunlaştırma ve net hedefler koyma dönemi',
    icon: BookOpen,
    items: [
      {
        id: '11-1',
        title: 'Üniversite ve bölüm araştırması',
        desc: 'Hedeflenen ilk 3 üniversite ve bölümü netleştirme, kampüs ziyaretleri ve bölüm akademisyenleriyle görüşme.'
      },
      {
        id: '11-2',
        title: 'Akademik performans takibi',
        desc: 'Okul yazılı notlarını ve OBP (Ortaöğretim Başarı Puanı) ortalamasını en yüksek seviyede tutma stratejisi.'
      },
      {
        id: '11-3',
        title: 'Sınav hazırlık planı',
        desc: 'TYT konularını 11. sınıfın sonuna kadar büyük oranda tamamlama ve 11. sınıf AYT konularını günü gününe öğrenme.'
      },
      {
        id: '11-4',
        title: 'Portfolyo ve sosyal faaliyetler',
        desc: 'Sosyal sorumluluk projeleri, kulüp liderlikleri, araştırma makalesi veya yarışma katılımlarını belgelendirme.'
      },
      {
        id: '11-5',
        title: 'Gerekli uluslararası sınavları değerlendirme',
        desc: 'AP sınavları (Mayıs dönemi), SAT sınav takvimi ve dil yeterlilik skorlarını (IELTS/TOEFL) alma takvimi.'
      }
    ]
  },
  {
    gradeKey: '12',
    badge: '12. Sınıf',
    title: '12. Sınıf – Üniversiteye Hazırlık',
    subtitle: 'Sınav stratejisi, başvuru süreçleri ve geleceğe güvenle adım atma final dönemi',
    icon: Award,
    items: [
      {
        id: '12-1',
        title: 'Üniversite ve bölüm tercihleri',
        desc: 'Gerçekçi ve idealist hedefleri dengeleyen tercih listesi taslağını oluşturma ve kariyer hedefleriyle uyumunu denetleme.'
      },
      {
        id: '12-2',
        title: 'YKS ve yurtdışı başvuru hazırlığı',
        desc: 'Haftalık genel TYT/AYT denemeleri, net analizleri; yurt dışı için Common App / UCAS niyet mektuplarını hazırlama (Academix).'
      },
      {
        id: '12-3',
        title: 'Başvuru takvimlerini takip etme',
        desc: 'ÖSYM başvuru, sınav ve tercih takvimleri ile yurt dışı erken başvuru (Early Decision/Action) sürelerini kaçırmama.'
      },
      {
        id: '12-4',
        title: 'Belgeler ve akademik hazırlık',
        desc: 'Transkript, referans mektupları, portfolyo sunumu ve denklik belgelerini eksiksiz tamamlama.'
      },
      {
        id: '12-5',
        title: 'Üniversite hayatına geçiş',
        desc: 'Akademik özgürlük, bütçe yönetimi, barınma ve üniversite ders seçimi oryantasyonuna zihinsel olarak hazırlanma.'
      }
    ]
  }
];

const STORAGE_KEY = 'bno_roadmap_progress';

interface PersonalRoadmapSectionProps {
  onOpenConsultation?: (gradeText?: string) => void;
}

export const PersonalRoadmapSection: React.FC<PersonalRoadmapSectionProps> = ({ onOpenConsultation }) => {
  const [selectedGradeKey, setSelectedGradeKey] = useState<string>('9');
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  // localStorage'dan kaydedilmiş kontrol listesi verilerini çekme
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setCheckedItems(JSON.parse(saved));
      }
    } catch {
      // sessiz fallback
    }
  }, []);

  // Checkbox tıklama işlemi
  const toggleItem = (itemId: string) => {
    const updated = {
      ...checkedItems,
      [itemId]: !checkedItems[itemId]
    };
    setCheckedItems(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // sessiz fallback
    }
  };

  const handleResetGrade = (gradeKey: string) => {
    const currentGrade = ROADMAP_DATA.find(g => g.gradeKey === gradeKey);
    if (!currentGrade) return;

    const updated = { ...checkedItems };
    currentGrade.items.forEach(item => {
      delete updated[item.id];
    });
    setCheckedItems(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // sessiz fallback
    }
  };

  const currentGrade = ROADMAP_DATA.find(g => g.gradeKey === selectedGradeKey) || ROADMAP_DATA[1];
  const totalItems = currentGrade.items.length;
  const completedCount = currentGrade.items.filter(item => checkedItems[item.id]).length;
  const progressPercent = Math.round((completedCount / totalItems) * 100);

  return (
    <section id="kisisel-yol-haritam" className="py-20 md:py-24 bg-slate-50/70 border-b border-slate-200/80 scroll-mt-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Bölüm Başlığı */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-brand-orange text-xs font-black uppercase tracking-wider border border-orange-200">
            <Target className="w-3.5 h-3.5" />
            <span>BNO Kişisel Yol Haritam</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Geleceğin İçin <br />
            <span className="text-brand-orange underline decoration-orange-300">Bugünden Bir Adım At</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
            Her sınıfın farklı hedefleri, her öğrencinin farklı bir yolculuğu var. Bulunduğun sınıfı seç, akademik ve kariyer gelişimin için hangi adımları atabileceğini keşfet.
          </p>
        </div>

        {/* Sınıf Seçim Sekmeleri */}
        <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 bg-white rounded-2xl max-w-3xl mx-auto border border-slate-200 shadow-xs">
          {ROADMAP_DATA.map((grade) => {
            const isSelected = selectedGradeKey === grade.gradeKey;
            const gradeCompleted = grade.items.filter(it => checkedItems[it.id]).length;
            return (
              <button
                key={grade.gradeKey}
                type="button"
                onClick={() => setSelectedGradeKey(grade.gradeKey)}
                className={`py-3 px-4 sm:px-5 rounded-xl font-bold text-xs transition-all flex items-center gap-2 cursor-pointer ${
                  isSelected
                    ? 'bg-brand-purple text-white shadow-md'
                    : 'text-slate-600 hover:text-brand-purple hover:bg-slate-50'
                }`}
              >
                <span>{grade.badge}</span>
                {gradeCompleted > 0 && (
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-black ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-purple-100 text-brand-purple'
                  }`}>
                    {gradeCompleted}/{grade.items.length}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Aktif Sınıf Kontrol Listesi Kartı */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-10 text-left space-y-8 relative overflow-hidden">
          
          {/* Üst Başlık & İlerleme Çubuğu */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-purple-50 text-brand-purple border border-purple-200">
                  {currentGrade.badge} Hedefleri
                </span>
                <span className="text-xs text-slate-400 font-medium">Bireysel Gelişim Çeklisti</span>
              </div>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                {currentGrade.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
                {currentGrade.subtitle}
              </p>
            </div>

            {/* İlerleme Göstergesi */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:min-w-[240px] shrink-0 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-700">İlerleme Durumu:</span>
                <span className="text-brand-purple font-black">{progressPercent}%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-brand-purple to-brand-orange transition-all duration-300 rounded-full"
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium pt-0.5">
                <span>{completedCount} / {totalItems} Adım Tamamlandı</span>
                {completedCount > 0 && (
                  <button
                    type="button"
                    onClick={() => handleResetGrade(currentGrade.gradeKey)}
                    className="text-[10px] text-slate-400 hover:text-slate-700 font-bold flex items-center gap-0.5 cursor-pointer"
                    title="İşaretleri Temizle"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Sıfırla</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Kontrol Maddeleri Listesi */}
          <div className="space-y-3.5">
            {currentGrade.items.map((item, index) => {
              const isChecked = !!checkedItems[item.id];
              return (
                <div
                  key={item.id}
                  onClick={() => toggleItem(item.id)}
                  className={`p-4 sm:p-5 rounded-2xl border transition-all duration-200 cursor-pointer flex items-start gap-4 select-none ${
                    isChecked
                      ? 'bg-purple-50/50 border-purple-200 text-slate-900 shadow-2xs'
                      : 'bg-white hover:bg-slate-50/80 border-slate-200/90 text-slate-700'
                  }`}
                >
                  {/* Checkbox Kutusu */}
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                    isChecked 
                      ? 'bg-brand-purple text-white shadow-xs' 
                      : 'border-2 border-slate-300 bg-white hover:border-brand-purple'
                  }`}>
                    {isChecked && <Check className="w-4 h-4 stroke-[3]" />}
                  </div>

                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-black uppercase text-slate-400">
                        Adım {index + 1}
                      </span>
                      <h4 className={`text-sm sm:text-base font-black transition-colors ${
                        isChecked ? 'text-brand-purple line-through decoration-brand-purple/40' : 'text-slate-900'
                      }`}>
                        {item.title}
                      </h4>
                    </div>
                    <p className={`text-xs leading-relaxed font-medium transition-colors ${
                      isChecked ? 'text-slate-500' : 'text-slate-600'
                    }`}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bölüm Sonu Eylem Çağrısı */}
          <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-500 font-medium text-center sm:text-left">
              İşaretlediğiniz adımlar tarayıcınızda otomatik olarak saklanır.
            </div>

            <button
              type="button"
              onClick={() => {
                if (onOpenConsultation) {
                  onOpenConsultation(currentGrade.badge);
                } else {
                   const el = document.getElementById('bno-icerikler-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-brand-purple to-purple-800 hover:opacity-95 text-white font-black text-xs uppercase tracking-wider transition shadow-lg shadow-brand-purple/20 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>BNO ile Kişisel Gelişim Planımı Oluştur</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};

export default PersonalRoadmapSection;
