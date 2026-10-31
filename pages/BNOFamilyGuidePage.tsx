import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, ChevronDown, Sparkles, ArrowRight, CheckCircle2, 
  HelpCircle, BookOpen, ShieldCheck, X, Phone 
} from 'lucide-react';
import AcademixLogo from '../components/AcademixLogo';
import { LeadCrmService } from '../services/leadCrmService';

interface FamilyTopicItem {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  recommendations: string[];
  goldenRule: string;
}

const FAMILY_TOPICS: FamilyTopicItem[] = [
  {
    id: '1',
    num: '01',
    title: 'Çocuğumun ilgi alanlarını nasıl keşfedebilirim?',
    subtitle: 'Doğrudan yönlendirmek yerine; serbest zaman tercihlerini ve enerjisinin yükseldiği anları gözlemleyin.',
    recommendations: [
      'Gence doğrudan "Büyüyünce ne olmak istiyorsun?" sorusu yerine, "Bugün seni en çok ne heyecanlandırdı?", "Hangi konuda saatlerce video izleyebilir veya okuyabilirsin?" gibi merak odaklı sorular sorun.',
      'Farklı deneyim alanlarına (atölyeler, sergiler, kodlama, spor, tiyatro vb.) baskısız katılım imkânı sunun. Bir aktiviteden hoşlanmadığında bunu başarısızlık değil, neyi istemediğini öğrenme deneyimi olarak kabul edin.',
      'BNO Karakter ve Mizaç Analizi gibi bilimsel ölçeklerden destek alarak, gencin bilişsel yatkınlıklarını tarafsız ve yargılamayan bir dille birlikte değerlendirin.'
    ],
    goldenRule: 'En etkili keşif yöntemi: Sorgulayan bir denetmen değil, merakla dinleyen ve yeni deneyimler için alan açan bir yol arkadaşı olmaktır.'
  },
  {
    id: '2',
    num: '02',
    title: 'Meslek seçiminde ailelerin rolü nedir?',
    subtitle: 'Ailenin görevi karar verici olmak değil; seçenekleri aydınlatan ve duygusal güven veren bir destekçi olmaktır.',
    recommendations: [
      'Kendi gerçekleşmemiş gençlik hayallerinizi veya geçmişin popüler meslek algılarını gencin üzerine yansıtmaktan kaçının.',
      'Günümüz çalışma dünyasında tek bir meslek unvanından çok, problem çözme, iletişim ve esneklik gibi aktarılabilir beceriler belirleyicidir.',
      'Kariyer danışmanlığı süreçlerinde profesyonel ve tarafsız bir BNO koçluk desteği almak, ev içi çatışmaları engeller ve objektif bir zemin oluşturur.'
    ],
    goldenRule: 'Gençler sevdikleri ve mizaçlarına uygun bir çalışma rutinine sahip olduklarında, başarı ve tatmin doğal olarak takip eder.'
  },
  {
    id: '3',
    num: '03',
    title: 'Sınav döneminde nasıl destek olabilirim?',
    subtitle: 'Koşulsuz sevgi ve değer hissi, gencin üzerindeki sınav kaygısını en aza indiren en güçlü kalkandır.',
    recommendations: [
      'Evi bir deneme sınavı merkezine dönüştürmeyin. Sürekli sıralamalar, rakip öğrenciler ve netler konuşulduğunda gencin stres seviyesi tırmanır.',
      'Sonuç odaklı sorular ("Kaç net yaptın?") yerine, çaba ve süreç odaklı sorular ("Bugünkü planın nasıldı? Dinlenmeye vaktin kaldı mı?") yöneltin.',
      'Düzenli uyku, sağlıklı beslenme ve ders aralarında kısa yürüyüşler gibi fiziksel yaşam dengesini korumasına yardımcı olun.'
    ],
    goldenRule: 'Gencin ihtiyacı olan şey bir kontrolör değil; arkasında duran, telafiyi mümkün gören anlayışlı bir ebeveyndir.'
  },
  {
    id: '4',
    num: '04',
    title: 'Akademik başarı ve kişisel gelişim dengesi',
    subtitle: 'Yalnızca test çözen değil; duygusal, sosyal ve zihinsel kasları dengeli gelişen bireyler yetiştirmek esastır.',
    recommendations: [
      'Sanat veya sporun ders başarısını engellediği yanılgısından uzak durun; haftada 2-3 saat spor veya enstrümanla ilgilenen gençlerin odaklanma ve sınav direnci daha yüksektir.',
      'Sosyal sorumluluk ve kulüp çalışmaları, öğrencinin stres yönetimi ve iletişim becerilerini güçlendiren katalizörlerdir.',
      'Üniversiteler ve iş hayatı yalnızca transkript notlarına değil; öğrencinin kriz yönetimi ve takım çalışması becerilerine de bakar.'
    ],
    goldenRule: 'Gelişimi tek bir karne notuna hapsetmeyin; çok yönlü gelişen gençler gelecekte çok daha dayanıklı olurlar.'
  },
  {
    id: '5',
    num: '05',
    title: 'Yurtdışında üniversite planlamasına ne zaman başlanmalı?',
    subtitle: '9. ve 10. sınıflar yabancı dil ve akademik temel için idealdir; 11. sınıfta sınavlar ve ülke hedefleri netleştirilir.',
    recommendations: [
      'Yurtdışı kabulleri tek bir sınavla değil; 4 yıllık lise not ortalaması (GPA), AP/IB dersleri, SAT, dil sınavları (IELTS/TOEFL) ve portfolyo bütünüyle değerlendirilir.',
      '9 ve 10. sınıfta İngilizceyi akıcı hale getirmek ve okul ders notlarını yüksek tutmak en kritik yatırımdır.',
      '11. sınıfta AP ve SAT takvimi planlanır; çözüm ortağımız Academix ile bütçe, ülke, burs ve kabul stratejisi profesyonelce yönetilir.'
    ],
    goldenRule: 'Son sınıfta başlayan süreçler gereksiz telaşa yol açar; 9-10. sınıfta atılan düzenli adımlar kabul şansını katlar.'
  },
  {
    id: '6',
    num: '06',
    title: 'Gençlerle sağlıklı iletişim kurmanın yolları',
    subtitle: 'Yargılamadan ve nasihat diline saplanmadan dinlemek, gencin kendi duygu ve düşüncelerini özgürce paylaşmasını sağlar.',
    recommendations: [
      'Genç bir konu açtığında sözünü kesip "Bizim zamanımızda..." ile başlayan karşılaştırmalardan uzak durun; önce sonuna kadar aktif dinleyin.',
      'Düşünmeye sevk eden açık uçlu sorular yöneltin: "Bu konuda sen ne hissediyorsun?", "Bu kararı alırken seni en çok ne motive etti?", "Bunu denemek sana ne kazandırabilir?".',
      'Fikir ayrılıklarında öfkelenmek yerine farklı bakış açılarına alan tanıyın; görevinizin kontrol etmek değil, güvenli liman olmak olduğunu unutmayın.'
    ],
    goldenRule: 'Etkili iletişim çok konuşmak veya nasihat vermek değil; gencin konuşmak isteyeceği sakin, anlayışlı ve güvenli bir ortam oluşturmaktır.'
  }
];

const BNOFamilyGuidePage: React.FC = () => {
  const [openCardId, setOpenCardId] = useState<string>('1');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [parentName, setParentName] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [studentGrade, setStudentGrade] = useState('Lise');
  const [submitted, setSubmitted] = useState(false);

  const toggleCard = (id: string) => {
    setOpenCardId(prev => (prev === id ? '' : id));
  };

  const handleConsultationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentName || !parentPhone) return;

    try {
      const nameParts = parentName.trim().split(' ');
      const firstName = nameParts[0] || parentName.trim();
      const lastName = nameParts.slice(1).join(' ') || '';

      LeadCrmService.createLead({
        studentFirstName: 'Öğrenci',
        studentLastName: '',
        parentName: parentName.trim(),
        parentRelation: 'Diğer',
        parentPhone: parentPhone.trim(),
        classLevel: '9. Sınıf',
        studentNeeds: ['Hedef belirleme sorunu', 'Üniversite bölümü konusunda kararsız'],
        preferredContactChannel: 'Telefon',
        interestedPrograms: ['Kariyer Danışmanlığı', 'Öğrenci Koçluğu'],
        leadSource: 'Web Sitesi',
        initialContactDate: new Date().toISOString().split('T')[0],
        initialContactChannel: 'Web Sitesi Formu',
        initialContactInitiator: 'Web Formu Geldi',
        leadStatus: 'Yeni Aday',
        leadTemperature: 'Sıcak',
        lastCallNote: `[BNO AİLE REHBERİ VELİ TALEBİ]\nVeli: ${parentName}\nKademe: ${studentGrade}`
      });
    } catch {
      // ignore
    }

    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
          <Link to="/" className="hover:text-brand-purple transition">Ana Sayfa</Link>
          <span>/</span>
          <Link to="/bno" className="hover:text-brand-purple transition">BNO – Büyüyünce Ne Olacaksın?</Link>
          <span>/</span>
          <span className="text-brand-purple">Aile Rehberi</span>
        </div>

        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-100 text-brand-orange text-xs font-black uppercase tracking-widest border border-orange-200">
            <Heart className="w-3.5 h-3.5" />
            <span>BNO Aile Rehberi</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Geleceğe Hazırlanırken <br />
            <span className="text-brand-orange underline decoration-orange-300">Yanında Olun</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed max-w-2xl mx-auto">
            "Gençlerin geleceklerini planlama sürecinde ailelerin desteği çok değerlidir. Önemli olan onlar adına karar vermek değil, kendilerini keşfetmelerine yardımcı olmaktır."
          </p>
        </div>

        {/* 6 Tıklanabilir Bilgi Kartı */}
        <div className="space-y-4">
          {FAMILY_TOPICS.map((topic) => {
            const isOpen = openCardId === topic.id;
            return (
              <div
                key={topic.id}
                className={`bg-white rounded-3xl border transition-all overflow-hidden ${
                  isOpen 
                    ? 'border-brand-purple/40 shadow-lg ring-1 ring-purple-100' 
                    : 'border-slate-200 hover:border-slate-300 shadow-2xs'
                }`}
              >
                {/* Header (Clickable) */}
                <button
                  type="button"
                  onClick={() => toggleCard(topic.id)}
                  className="w-full p-6 sm:p-7 text-left flex items-start justify-between gap-4 cursor-pointer group"
                >
                  <div className="flex items-start gap-4">
                    <span className={`w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm shrink-0 transition-colors ${
                      isOpen 
                        ? 'bg-brand-purple text-white shadow-xs' 
                        : 'bg-slate-100 text-slate-600 group-hover:bg-purple-50 group-hover:text-brand-purple'
                    }`}>
                      {topic.num}
                    </span>

                    <div className="space-y-1">
                      <h2 className="text-base sm:text-lg font-black text-slate-900 group-hover:text-brand-purple transition-colors">
                        {topic.title}
                      </h2>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed">
                        {topic.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className={`p-2 rounded-xl transition-all shrink-0 ${
                    isOpen ? 'bg-purple-100 text-brand-purple rotate-180' : 'bg-slate-100 text-slate-400 group-hover:text-slate-700'
                  }`}>
                    <ChevronDown className="w-5 h-5 transition-transform" />
                  </div>
                </button>

                {/* Açılır Gövde (Detaylı Öneriler & Altın Kural) */}
                {isOpen && (
                  <div className="px-6 sm:px-7 pb-7 pt-2 border-t border-slate-100 space-y-5 animate-in fade-in duration-200">
                    <div className="space-y-2.5">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
                        Uygulanabilir Ebeveyn Önerileri:
                      </span>
                      {topic.recommendations.map((rec, i) => (
                        <div key={i} className="flex items-start gap-3 text-xs text-slate-700 leading-relaxed font-medium">
                          <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                            <span className="text-[10px] font-black">✓</span>
                          </div>
                          <span>{rec}</span>
                        </div>
                      ))}
                    </div>

                    <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200/90 text-xs text-amber-950 font-medium">
                      <strong className="text-amber-800 font-black block mb-0.5">Özet İlke:</strong>
                      {topic.goldenRule}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Sayfa Sonu CTA Alanı */}
        <div className="bg-gradient-to-br from-purple-900 via-brand-purple to-orange-900 rounded-3xl p-8 sm:p-12 text-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="space-y-2 max-w-xl">
            <span className="text-brand-yellow font-bold uppercase tracking-widest text-xs">
              Ebeveyn Destek & Rehberlik Seansı
            </span>
            <h2 className="text-2xl sm:text-3xl font-black">
              BNO Programları Hakkında Bilgi Alın
            </h2>
            <p className="text-xs sm:text-sm text-purple-100/90 leading-relaxed">
              Uzman eğitim koçlarımız ve danışmanlarımızla yapacağınız ücretsiz ön görüşmede, öğrencinizin potansiyelini ve aile içi destek yol haritasını birlikte değerlendirelim.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="px-8 py-4 rounded-2xl bg-brand-orange hover:bg-orange-600 text-white font-black text-xs uppercase tracking-wider transition-all shadow-xl shadow-orange-500/20 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>BNO Programları Hakkında Bilgi Al</span>
            </button>
            <Link
              to="/bno"
              className="px-6 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider transition border border-white/20 text-center"
            >
              Tüm Paketleri İncele
            </Link>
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
                    Eğitim koordinatörümüz 24 saat içinde veli bilgilendirme randevusu için sizinle iletişime geçecektir.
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
                <form onSubmit={handleConsultationSubmit} className="space-y-4 text-left">
                  <div className="space-y-1">
                    <span className="text-[10px] font-black text-brand-purple uppercase tracking-wider">
                      Veli Bilgilendirme & Danışmanlık
                    </span>
                    <h3 className="text-xl font-black text-slate-900">
                      BNO Programları Hakkında Bilgi Al
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">
                      Öğrencinizin sınıf seviyesi ve akademik hedefleri doğrultusunda en uygun BNO programını birlikte belirleyelim.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Veli Adı Soyadı *
                    </label>
                    <input
                      type="text"
                      required
                      value={parentName}
                      onChange={(e) => setParentName(e.target.value)}
                      placeholder="Örn: Ahmet Demir"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 outline-none focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      İletişim Telefon Numarası *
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

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Öğrencinin Sınıf Seviyesi
                    </label>
                    <select
                      value={studentGrade}
                      onChange={(e) => setStudentGrade(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 outline-none bg-white"
                    >
                      <option value="6-8. Sınıf (Ortaokul / LGS)">6-8. Sınıf (Ortaokul / LGS)</option>
                      <option value="9. Sınıf">9. Sınıf</option>
                      <option value="10. Sınıf">10. Sınıf</option>
                      <option value="11. Sınıf">11. Sınıf</option>
                      <option value="12. Sınıf / Mezun (YKS & Yurt Dışı)">12. Sınıf / Mezun (YKS & Yurt Dışı)</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-brand-orange hover:bg-orange-600 text-white font-black text-xs uppercase tracking-wider transition-all shadow-md"
                  >
                    Bilgi ve Ön Görüşme Randevusu Talep Et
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

export default BNOFamilyGuidePage;
