import React, { useState } from 'react';
import { 
  Heart, Users, ShieldCheck, ChevronDown, 
  HelpCircle, Sparkles, BookOpen, ArrowRight, CheckCircle2, Globe
} from 'lucide-react';
import AcademixLogo from '../AcademixLogo';

export interface FamilyGuideTopic {
  id: string;
  question: string;
  shortSummary: string;
  detailedContent: string[];
  keyAdvice: string;
}

const FAMILY_TOPICS: FamilyGuideTopic[] = [
  {
    id: 'ilgi-alanlari-kesif',
    question: 'Çocuğumun ilgi alanlarını nasıl keşfedebilirim?',
    shortSummary: 'Sürekli yönlendirmek yerine; serbest zaman tercihlerini, merak ettiği konuları ve enerjisinin yükseldiği anları gözlemleyin.',
    detailedContent: [
      'Gençler genellikle doğrudan yöneltilen "Büyüyünce ne olmak istiyorsun?" sorularına savunmacı veya ezber yanıtlar verirler. Bunun yerine gün içinde hangi konuları konuşmaktan keyif aldıklarını, internette hangi içerikleri araştırdıklarını ve hangi aktivitelerde zaman kavramını unuttuklarını izleyin.',
      'Farklı deneyim alanlarına (kitaplar, atölyeler, doğa yürüyüşleri, sergiler, kodlama veya spor) baskısız katılım imkânı sunun. Bir aktiviteyi beğenmediğinde bunu bir başarısızlık değil, neyi istemediğini öğrenme fırsatı olarak değerlendirin.',
      'BNO Karakter ve Mizaç Analizi gibi bilimsel araçlardan destek alarak gencin bilişsel yatkınlıklarını tarafsız bir dille birlikte inceleyin.'
    ],
    keyAdvice: 'En etkili keşif yöntemi: Sorgulayan değil, merakla dinleyen ve yeni deneyimler için güvenli alan açan bir ebeveyn tutumu sergilemektir.'
  },
  {
    id: 'meslek-secimi-rol',
    question: 'Meslek seçiminde ailelerin rolü nedir?',
    shortSummary: 'Ailelerin rolü karar verici olmak değil; seçenekleri aydınlatan, duygusal güven sağlayan bir yol arkadaşı olmaktır.',
    detailedContent: [
      'Günümüz iş dünyası, ebeveynlerin mezun olduğu dönemden çok daha hızlı değişmektedir. Birçok yeni disiplin ortaya çıkmakta ve tek bir meslek yerine çok yönlü yetkinlikler önem kazanmaktadır.',
      'Kendi gerçekleşmemiş gençlik hayallerimizi veya dönemsel popüler meslek algılarını gencin üzerine yansıtmaktan kaçınmalıyız. Önemli olan mesleğin adı değil, öğrencinin o meslekteki günlük çalışma temposuna ve problem çözme biçimine uygunluğudur.',
      'Kariyer danışmanlığı süreçlerinde tarafsız bir uzman desteği (BNO koçluğu) almak, aile içi çatışmaları önler ve profesyonel bir zemin sağlar.'
    ],
    keyAdvice: 'Unutmayın: Gençler sevdikleri ve mizacına uygun bir alanda çalıştıklarında başarı ve finansal doyum doğal olarak takip eder.'
  },
  {
    id: 'sinav-donemi-destek',
    question: 'Sınav döneminde nasıl destek olabilirim?',
    shortSummary: 'Sevgi ve değerin deneme sınavı netlerine bağlı olmadığını hissettirmek, gencin üzerindeki en büyük sınav kaygısını yok eder.',
    detailedContent: [
      'Ev ortamında sürekli sınav, sıralama ve rakip öğrencilerin konuşulması stres hormonunu yükseltir ve odaklanmayı bozar. Ev bir deneme sınavı merkezi değil, gencin dinlendiği güvenli bir sığınak olmalıdır.',
      'Sonuç odaklı değil ("Kaç net yaptın?"), süreç ve çaba odaklı ("Bugünkü planını tamamlayabildin mi? Sana nasıl yardımcı olabilirim?") sorular sorun.',
      'Düzenli uyku ritmi, sağlıklı beslenme ve ders aralarında kısa açık hava yürüyüşleri gibi fiziksel yaşam dengesini destekleyin.'
    ],
    keyAdvice: 'Gencin ihtiyacı olan şey bir denetmen değil; arkasında duran, hatayı telafi edilebilir gören anlayışlı bir ebeveyndir.'
  },
  {
    id: 'akademik-kisisel-denge',
    question: 'Akademik başarı ile kişisel gelişim arasındaki denge',
    shortSummary: 'Sadece test çözen bir genç değil; duygusal, sosyal ve fiziksel kasları güçlü, hayat boyu öğrenebilen bireyler yetiştirmek esastır.',
    detailedContent: [
      'Birçok ebeveyn sporun veya sanatın ders çalışmayı engellediğini düşünür. Oysa bilimsel araştırmalar; haftada 2-3 saat spor veya enstrümanla ilgilenen gençlerin odaklanma sürelerinin ve sınav dirençlerinin çok daha yüksek olduğunu göstermektedir.',
      'Sosyal sorumluluk projeleri, okul kulüpleri veya kişisel hobiler ders çalışmanın düşmanı değil; zihni dinlendiren ve özgüven aşılayan katalizörlerdir.',
      'Üniversiteler ve iş dünyası artık sadece transkript notlarına değil; öğrencinin iletişim, kriz yönetimi ve takım çalışması becerilerine de bakar.'
    ],
    keyAdvice: 'Gelişimi tek bir karne notuna hapsetmeyin; çok yönlü gelişen gençler üniversite ve iş hayatında çok daha dayanıklı olurlar.'
  },
  {
    id: 'yurtdisi-universite-zamanlama',
    question: 'Yurtdışında üniversite planlamasına ne zaman başlanmalı?',
    shortSummary: '9. ve 10. sınıflar dil gelişimi ve akademik altyapı için en ideal zamandır. 11. sınıfta sınavlar ve ülke tercihleri netleştirilir.',
    detailedContent: [
      'Yurt dışı üniversite başvuruları tek bir sınavla değil; 4 yıllık lise not ortalaması (GPA/OBP), uluslararası sınavlar (AP, IB, SAT, IELTS/TOEFL) ve portfolyo bütünlüğü ile değerlendirilir.',
      '9. ve 10. sınıfta yabancı dili akıcı seviyeye getirmek ve okul ders notlarını yüksek tutmak en sağlam temeli oluşturur.',
      '11. sınıfta AP sınavları (Mayıs oturumları) ve SAT takvimi planlanır; çözüm ortağımız Academix ile birlikte bütçe, ülke, burs ve kabul stratejisi profesyonelce yönetilir.'
    ],
    keyAdvice: 'Son sınıfta başlayan süreçler gereksiz aceleye yol açar; 9 veya 10. sınıfta atılan küçük adımlar kabul şansını katlar.'
  },
  {
    id: 'saglikli-iletisim-yollari',
    question: 'Gençlerle sağlıklı iletişim kurmanın yolları',
    shortSummary: 'Yargılamadan ve nasihat diline saplanmadan dinlemek, gencin kendi duygu ve düşüncelerini özgürce ifade etmesini sağlar.',
    detailedContent: [
      'Gencin fikirlerini dile getirdiği anda sözünü kesip tecrübelerimizden örnekler vererek "Bizim zamanımızda..." ile başlayan cümleler kurmak iletişimi koparır. Önce sonuna kadar aktif dinleyin.',
      'Açık uçlu ve gencin düşüncesini derinleştiren sorular sorun: "Bu konuda sen ne hissediyorsun?", "Bu kararı alırken seni en çok ne motive etti?", "Bunu denemek sana ne kazandırabilir?".',
      'Fikir ayrılıklarında öfkelenmek yerine farklı bakış açılarına saygı gösterin; ebeveyn olarak görevinizin her şeyi kontrol etmek değil, ihtiyaç duyduğunda sığınabileceği güvenli liman olmak olduğunu unutmayın.'
    ],
    keyAdvice: 'Etkili iletişim çok konuşmak değil; gencin konuşmak isteyeceği sakin, anlayışlı ve güven verici bir ortam oluşturmaktır.'
  }
];

interface FamilyGuideSectionProps {
  onOpenConsultation?: () => void;
}

export const FamilyGuideSection: React.FC<FamilyGuideSectionProps> = ({ onOpenConsultation }) => {
  const [openTopicId, setOpenTopicId] = useState<string | null>('ilgi-alanlari-kesif');

  const toggleTopic = (id: string) => {
    setOpenTopicId(prev => prev === id ? null : id);
  };

  return (
    <section id="aile-rehberi" className="py-20 md:py-24 bg-white border-b border-slate-100 scroll-mt-20 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Bölüm Başlığı */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-brand-orange text-xs font-black uppercase tracking-wider border border-orange-200">
            <Heart className="w-3.5 h-3.5" />
            <span>BNO Aile Rehberi</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Geleceğe Hazırlanırken <br />
            <span className="text-brand-orange underline decoration-orange-300">Yanında Olun</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
            Gençlerin kendilerini tanıma ve geleceklerini planlama süreçlerinde ailelerin desteği çok değerlidir. Önemli olan onlar adına karar vermek değil, kendi yollarını keşfederken yanlarında olmaktır.
          </p>
        </div>

        {/* 5 Bilgilendirme Kartı - Açılır / Kapanır Akordeon Yapı */}
        <div className="space-y-4 text-left">
          {FAMILY_TOPICS.map((topic, index) => {
            const isOpen = openTopicId === topic.id;
            return (
              <div
                key={topic.id}
                className={`rounded-3xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-purple-50/40 border-purple-200 shadow-md ring-1 ring-purple-100'
                    : 'bg-white hover:bg-slate-50/70 border-slate-200 shadow-2xs'
                }`}
              >
                {/* Kart Başlığı / Tetikleyici */}
                <button
                  type="button"
                  onClick={() => toggleTopic(topic.id)}
                  className="w-full p-5 sm:p-6 text-left flex items-start sm:items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-start sm:items-center gap-3.5">
                    <span className="w-8 h-8 rounded-xl bg-purple-100 text-brand-purple flex items-center justify-center font-black text-xs shrink-0 mt-0.5 sm:mt-0">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-base sm:text-lg font-black text-slate-900">
                        {topic.question}
                      </h3>
                      {!isOpen && (
                        <p className="text-xs text-slate-500 font-medium mt-0.5 line-clamp-1">
                          {topic.shortSummary}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 ${
                    isOpen ? 'bg-brand-purple text-white rotate-180' : 'bg-slate-100 text-slate-500'
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Açılan Detay Paneli */}
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-2 space-y-4 border-t border-purple-100/80 animate-in fade-in duration-200">
                    
                    {/* Kısa Vurgu Özeti */}
                    <div className="p-3.5 rounded-2xl bg-white border border-purple-100 text-xs font-bold text-brand-purple">
                      {topic.shortSummary}
                    </div>

                    {/* Detay Maddeleri */}
                    <div className="space-y-2.5">
                      {topic.detailedContent.map((paragraph, pIdx) => (
                        <div key={pIdx} className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed font-medium">
                          <div className="w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0 mt-1.5"></div>
                          <span>{paragraph}</span>
                        </div>
                      ))}
                    </div>

                    {/* Academix Entegrasyonu (Yurtdışı başlığı için) */}
                    {topic.id === 'yurtdisi-universite-zamanlama' && (
                      <div className="p-4 rounded-2xl bg-indigo-50/80 border border-indigo-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="space-y-1 text-xs">
                          <strong className="text-indigo-950 block">Yurt Dışı Üniversite Danışmanlığı İş Birliği:</strong>
                          <p className="text-indigo-900/80 font-medium">
                            Öğrencimizin profil değerlendirmesi ve akademik hazırlık hedefleri BNO kapsamında planlanır; ülke, okul başvuruları ve vize süreçleri <strong>ACADEMIX</strong> iş birliğiyle güvenle tamamlanır.
                          </p>
                        </div>
                        <div className="h-6 flex items-center bg-white px-3 py-1.5 rounded-xl border border-indigo-200 shrink-0">
                          <AcademixLogo size="sm" showSubtitle={false} />
                        </div>
                      </div>
                    )}

                    {/* Altın Tavsiye */}
                    <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/80 space-y-1">
                      <span className="text-[10px] font-black uppercase tracking-wider text-amber-950 block">
                        Ebeveynler İçin BNO Hatırlatması:
                      </span>
                      <p className="text-xs text-amber-900 font-bold leading-relaxed">
                        {topic.keyAdvice}
                      </p>
                    </div>

                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Ebeveyn Danışmanlığı & Ön Görüşme Kutusu */}
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-6 text-left shadow-xl">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-brand-orange text-xs font-black uppercase">
              <Users className="w-3.5 h-3.5" />
              <span>Birebir Veli Danışmanlığı</span>
            </div>
            <h4 className="text-lg font-black text-white">
              Çocuğunuzun Gelecek Planını Birlikte Konuşalım
            </h4>
            <p className="text-xs text-slate-300 font-medium max-w-xl">
              Uzman eğitim danışmanlarımızla ücretsiz bir tanışma seansı gerçekleştirerek öğrencinizin mizaç özelliklerine ve akademik hedeflerine en uygun yol haritasını netleştirebilirsiniz.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              if (onOpenConsultation) {
                onOpenConsultation('BNO Veli Danışmanlığı');
              } else {
                const el = document.getElementById('bno-icerikler-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="px-6 py-3.5 rounded-2xl bg-brand-orange hover:bg-orange-600 text-white font-black text-xs uppercase tracking-wider transition whitespace-nowrap cursor-pointer shadow-lg shrink-0 flex items-center gap-2"
          >
            <span>Veli Bilgilendirme Seansı Talep Et</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};

export default FamilyGuideSection;
