import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, Award, Heart, Users, Sparkles, 
  ArrowRight, Check, Compass, BookOpen, Lightbulb, ShieldCheck, CheckCircle2, X, Phone 
} from 'lucide-react';
import AcademixLogo from '../components/AcademixLogo';
import { LeadCrmService } from '../services/leadCrmService';

interface PortfolioSectionItem {
  title: string;
  items: string[];
}

const PORTFOLIO_FOUR_PILLARS = [
  {
    id: 'akademik-gelisim',
    pillarNum: '1',
    title: 'Akademik Gelişim',
    subtitle: 'Ders notlarının ötesinde entelektüel merak ve derinleşme kanıtları',
    icon: Award,
    color: 'text-purple-600',
    badgeBg: 'bg-purple-100 text-purple-800 border-purple-200',
    topics: [
      {
        title: 'Akademik Hedefler',
        desc: 'Öğrencinin lise boyunca ulaşmak istediği somut akademik kazanımları ve alan hedeflerini belirlemesi.'
      },
      {
        title: 'Yarışmalar ve Projeler',
        desc: 'TÜBİTAK, Kanguru Matematik, Teknofest veya ulusal/uluslararası bilim ve inovasyon yarışmaları.'
      },
      {
        title: 'Araştırma Çalışmaları',
        desc: 'Merak edilen bir problem üzerine literatür taraması, mini makale veya deney raporu hazırlama.'
      },
      {
        title: 'Akademik Başarıların Kaydedilmesi',
        desc: 'Sertifikalar, olimpiyat dereceleri, AP veya IB ders başarılarının düzenli olarak arşivlenmesi.'
      }
    ],
    advice: 'Yalnızca sonuç odaklı değil; zorlandığın bir konuyu araştırırken gösterdiğin çabayı ve metodolojik disiplini belgele.'
  },
  {
    id: 'sosyal-sorumluluk',
    pillarNum: '2',
    title: 'Sosyal Sorumluluk ve Gönüllülük',
    subtitle: 'Topluma, çevreye ve canlılara fayda üreten duyarlı vatandaşlık bilinci',
    icon: Heart,
    color: 'text-rose-600',
    badgeBg: 'bg-rose-100 text-rose-800 border-rose-200',
    topics: [
      {
        title: 'Gönüllülük Faaliyetleri',
        desc: 'STK\'larda (TEGV, TEMA, Kızılay vb.) düzenli, sürdürülebilir ve aktif görev alma.'
      },
      {
        title: 'Toplumsal Fayda Projeleri',
        desc: 'Akran desteği, kırsal okul kütüphaneleri kurma veya dezavantajlı gruplara yönelik çalışmalar.'
      },
      {
        title: 'Çevre ve Sürdürülebilirlik Çalışmaları',
        desc: 'Geri dönüşüm, karbon ayak izi farkındalığı veya yerel ekolojik dayanışma kampanyaları.'
      },
      {
        title: 'Sosyal Girişimler',
        desc: 'Toplumsal bir soruna yönelik sürdürülebilir çözüm üreten gençlik inisiyatifleri tasarlama.'
      }
    ],
    advice: 'Onlarca projede birer gün yer almaktansa, tek bir alanda en az 6 ay boyunca düzenli emek vermek çok daha değerlidir.'
  },
  {
    id: 'sanat-spor-kulup',
    pillarNum: '3',
    title: 'Sanat, Spor ve Kulüp Çalışmaları',
    subtitle: 'Takım ruhu, disiplin, yaratıcılık ve çok boyutlu karakter inşası',
    icon: Users,
    color: 'text-blue-600',
    badgeBg: 'bg-blue-100 text-blue-800 border-blue-200',
    topics: [
      {
        title: 'Okul Kulüpleri',
        desc: 'Münazara, MUN (Model United Nations), felsefe veya robotik kulüplerinde aktif katılım ve liderlik.'
      },
      {
        title: 'Sanatsal Faaliyetler',
        desc: 'Resim, fotoğrafçılık, enstrüman icrası, koro veya sahne sanatları çalışmaları.'
      },
      {
        title: 'Spor Çalışmaları',
        desc: 'Lisanslı sporculuk, okul takımı veya düzenli fiziksel dayanıklılık disiplini kazanma.'
      },
      {
        title: 'Organizasyon ve Ekip Deneyimleri',
        desc: 'Okul festivali, konferans veya yardım kermesi gibi etkinliklerin organizasyon komitesinde görev alma.'
      }
    ],
    advice: 'Sadece pasif katılımcı olmakla yetinmeyin; bir etkinlik tasarlayın, ekip yönetin veya kulüp temsilciliği üstlenin.'
  },
  {
    id: 'kisisel-projeler',
    pillarNum: '4',
    title: 'Kişisel Projeler',
    subtitle: 'Öğrencinin kendi inisiyatifiyle hayata geçirdiği özgün ürün ve fikirler',
    icon: Sparkles,
    color: 'text-amber-600',
    badgeBg: 'bg-amber-100 text-amber-800 border-amber-200',
    topics: [
      {
        title: 'Araştırma Projeleri',
        desc: 'İlgi duyulan spesifik bir bilimsel veya sosyal konuda yürütülen bağımsız araştırma dosyası.'
      },
      {
        title: 'Girişimcilik Fikirleri',
        desc: 'Bir problemi çözen iş modeli, ürün prototipi veya okul içi mini girişim denemeleri.'
      },
      {
        title: 'Dijital Projeler',
        desc: 'Web sitesi kodlama, mobil uygulama geliştirme, veri analizi veya dijital içerik üretimi.'
      },
      {
        title: 'Yaratıcı Çalışmalar',
        desc: 'Öykü kitabı, çizgi roman, fanzin, belgesel veya özgün podcast yayın serisi hazırlama.'
      }
    ],
    advice: 'Seni heyecanlandıran bir fikrin peşinden git; kimse senden ödev istemezken yaptığın işler senin en güçlü hikâyendir.'
  }
];

const STARTER_CHECKLIST = [
  { id: 'c1', text: 'Merak Envanteri Çıkar: Seni saatlerce okumaya veya araştırmaya sevk eden 3 temel ilgi alanını listele.' },
  { id: 'c2', text: 'Küçük Bir Adımla Başla: Haftada 2 saat ayırabileceğin bir kulüp, proje veya gönüllülük alanı seç.' },
  { id: 'c3', text: 'Düzenli Belgeleme Yap: Çektiğin fotoğrafları, hazırladığın sunumları veya yazdığın metinleri dijital bir klasörde topla.' },
  { id: 'c4', text: 'Yansıtıcı Düşünce Yaz: "Bu deneyim bana ne öğretti? Hangi engeli nasıl aştım?" sorularına kısa notlar al.' },
  { id: 'c5', text: 'BNO Danışmanı ile Gözden Geçir: Portfolyonun hedef üniversite ve bölümlerin beklentileriyle örtüşmesini sağla.' }
];

const BNOPortfolioGuidePage: React.FC = () => {
  const [checkedList, setCheckedList] = useState<Record<string, boolean>>({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [studentName, setStudentName] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleCheck = (id: string) => {
    setCheckedList(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName || !parentPhone) return;

    try {
      const nameParts = studentName.trim().split(' ');
      const firstName = nameParts[0] || studentName.trim();
      const lastName = nameParts.slice(1).join(' ') || '';

      LeadCrmService.createLead({
        studentFirstName: firstName,
        studentLastName: lastName,
        parentName: `${firstName} Velisi`,
        parentRelation: 'Diğer',
        parentPhone: parentPhone.trim(),
        classLevel: '10. Sınıf',
        studentNeeds: ['Portfolyo hazırlaması gerekiyor', 'Yurtdışında eğitim araştırıyor'],
        preferredContactChannel: 'WhatsApp',
        interestedPrograms: ['Portfolyo Hazırlığı', 'Yurt Dışı Eğitim'],
        leadSource: 'Web Sitesi',
        initialContactDate: new Date().toISOString().split('T')[0],
        initialContactChannel: 'Web Sitesi Formu',
        initialContactInitiator: 'Web Formu Geldi',
        leadStatus: 'Yeni Aday',
        leadTemperature: 'Sıcak',
        lastCallNote: '[BNO PORTFOLYO VE GELİŞİM REHBERİ]\nÖğrenci portfolyo ve kişisel proje planlaması talep etti.'
      });
    } catch {
      // ignore
    }

    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
          <Link to="/" className="hover:text-brand-purple transition">Ana Sayfa</Link>
          <span>/</span>
          <Link to="/bno" className="hover:text-brand-purple transition">BNO – Büyüyünce Ne Olacaksın?</Link>
          <span>/</span>
          <span className="text-brand-purple">Portfolyo ve Gelişim Rehberi</span>
        </div>

        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 text-brand-purple text-xs font-black uppercase tracking-widest border border-purple-200">
            <FileText className="w-3.5 h-3.5 text-brand-orange" />
            <span>BNO Portfolyo ve Gelişim Rehberi</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Notlarının Ötesinde <br />
            <span className="text-brand-purple underline decoration-purple-300">Seni Anlatan Bir Hikâyen Var</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed max-w-2xl mx-auto">
            "Üniversiteye hazırlanırken yalnızca akademik başarı değil; ilgi alanların, katıldığın etkinlikler, geliştirdiğin projeler ve kazandığın deneyimler de kişisel gelişiminin önemli parçalarıdır."
          </p>
        </div>

        {/* 4 Ana Başlık Kartları */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PORTFOLIO_FOUR_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div 
                key={pillar.id}
                className="bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all p-6 sm:p-8 space-y-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-black px-2.5 py-0.5 rounded-full border ${pillar.badgeBg}`}>
                      {pillar.pillarNum}. Alan
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-100">
                      <Icon className={`w-5 h-5 ${pillar.color}`} />
                    </div>
                  </div>

                  <div>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                      {pillar.title}
                    </h2>
                    <p className="text-xs text-slate-500 font-medium mt-1">
                      {pillar.subtitle}
                    </p>
                  </div>

                  <div className="space-y-3 pt-2">
                    {pillar.topics.map((t, idx) => (
                      <div key={idx} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-brand-purple"></div>
                          <h3 className="text-xs font-black text-slate-900">{t.title}</h3>
                        </div>
                        <p className="text-[11px] text-slate-600 font-medium leading-relaxed pl-3.5">
                          {t.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/80 text-[11px] text-amber-900 font-medium leading-relaxed">
                  <strong className="block text-amber-800 font-black mb-0.5">BNO Rehberlik Notu:</strong>
                  {pillar.advice}
                </div>
              </div>
            );
          })}
        </div>

        {/* EK BÖLÜM: Portfolyo Geliştirmeye Nereden Başlamalıyım? */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-lg p-6 sm:p-10 space-y-8">
          <div className="border-b border-slate-100 pb-5 space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-black text-brand-orange uppercase tracking-wider">
              <Compass className="w-4 h-4" />
              <span>Lise Öğrencileri İçin Pratik Adımlar</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Portfolyo Geliştirmeye Nereden Başlamalıyım?
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              Aşağıdaki kontrol listesini uygulayarak portfolyo oluşturma sürecine bugünden sistematik bir başlangıç yapabilirsin.
            </p>
          </div>

          <div className="space-y-3">
            {STARTER_CHECKLIST.map((item, idx) => {
              const isChecked = !!checkedList[item.id];
              return (
                <div
                  key={item.id}
                  onClick={() => toggleCheck(item.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center gap-3.5 ${
                    isChecked
                      ? 'bg-purple-50/70 border-purple-200 shadow-2xs'
                      : 'bg-slate-50/60 hover:bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 border transition-all ${
                    isChecked ? 'bg-brand-purple border-brand-purple text-white' : 'bg-white border-slate-300 text-transparent'
                  }`}>
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span className={`text-xs font-bold leading-relaxed ${
                    isChecked ? 'text-brand-purple line-through decoration-purple-300' : 'text-slate-800'
                  }`}>
                    <span className="text-slate-400 mr-2 font-black">0{idx + 1}.</span>
                    {item.text}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Yurtdışı Üniversiteler ve Dengeli Çerçeve Notu */}
          <div className="p-6 rounded-2xl bg-slate-900 text-white space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-brand-orange text-xs font-black uppercase tracking-wider">
                Yurt Dışı ve Yurt İçi Başvurularda Portfolyonun Rolü
              </span>
              <div className="bg-white/10 px-2.5 py-1 rounded-lg">
                <AcademixLogo size="sm" showSubtitle={false} />
              </div>
            </div>
            <p className="text-xs text-slate-300 font-medium leading-relaxed">
              İngiltere (UCAS), ABD (Common App), Hollanda ve diğer global üniversiteler motivasyon mektubu ve portfolyo üzerinden adayın entelektüel merakını ve tutarlılığını değerlendirir. 
              Ancak <strong>her üniversite veya her bölüm portfolyo istemez;</strong> Türkiye'de merkezi YKS sistemiyle öğrenci alan bölümler için en belirleyici unsur sınav sıralamasıdır. Portfolyo; öğrencinin yalnızca kabul alması için değil, üniversite ve kariyer hayatında kendini özgüvenle ifade edebilmesi için inşa edilir.
            </p>
          </div>

          {/* CTA Buton */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-500 font-medium">
              Öğrencinizin ilgi alanlarına en uygun portfolyo stratejisini BNO danışmanlarımızla birlikte tasarlayın.
            </p>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-brand-purple hover:bg-purple-700 text-white font-black text-xs uppercase tracking-wider transition-all shadow-lg shadow-purple-500/20 flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <Sparkles className="w-4 h-4 text-brand-yellow" />
              <span>BNO ile Portfolyonu Planla</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl p-6 sm:p-8 relative">
              <button
                type="button"
                onClick={() => { setIsModalOpen(false); setSubmitted(false); }}
                className="absolute right-5 top-5 p-2 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>

              {submitted ? (
                <div className="text-center py-6 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900">Talebiniz Alındı!</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    BNO Kariyer ve Portfolyo danışmanımız en kısa sürede sizinle iletişime geçecektir.
                  </p>
                  <button
                    type="button"
                    onClick={() => { setIsModalOpen(false); setSubmitted(false); }}
                    className="px-6 py-2.5 rounded-xl bg-brand-purple text-white text-xs font-bold uppercase tracking-wider"
                  >
                    Tamam
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                  <div className="space-y-1">
                    <span className="text-[10px] font-black text-brand-purple uppercase tracking-wider">
                      BNO Portfolyo Planlama
                    </span>
                    <h3 className="text-xl font-black text-slate-900">
                      BNO ile Portfolyonu Planla
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      Lise boyunca edindiğin deneyimleri güçlü bir kabul dosyasına dönüştürmek için ücretsiz ön görüşme planla.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Öğrencinin Adı Soyadı *
                    </label>
                    <input
                      type="text"
                      required
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Örn: Selin Kaya"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 outline-none focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Veli Telefon Numarası *
                    </label>
                    <input
                      type="tel"
                      required
                      value={parentPhone}
                      onChange={(e) => setParentPhone(e.target.value)}
                      placeholder="05XX XXX XX XX"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 outline-none focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-brand-purple hover:bg-purple-700 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md"
                  >
                    Ön Görüşme Randevusu Talep Et
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default BNOPortfolioGuidePage;
