import React, { useEffect, useState } from 'react';
import { 
  Compass, Brain, Target, Sparkles, CheckCircle2, AlertCircle, 
  ArrowRight, ArrowLeft, RotateCcw, Check, Zap, Download, Award, 
  ShieldCheck, Heart, User, Phone, Mail, Printer, MessageCircle, 
  Copy, CheckCheck, X, ExternalLink, Share2, FileText
} from 'lucide-react';
import { 
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid 
} from 'recharts';
import EnneagramChart from './EnneagramChart';
import { StudentRecord } from '../types/studentCrm';
import { studentCrmClient } from '../services/studentCrmClient';

// --- EĞİTSEL İŞLER AKADEMİSİ: MESLEK VE ÖĞRENCİ YÖNELİMLERİ TESTİ (DENGE VE KİMLİK MODELİ™) ---
export interface QuestionItem {
  id: number;
  text: string;
  category: 'enneagram' | 'izotomi' | 'nlp';
  type?: number;
  segment?: string;
  factor?: string;
  reverse?: boolean;
}

const QUESTIONS: QuestionItem[] = [
  // Enneagram Mizaç Boyutu (24 Soru)
  { id: 1, text: "Hata yapmamak için her detayı kontrol etmeye çalışırım.", category: "enneagram", type: 1 },
  { id: 2, text: "Başkalarına yardım etmek, kendi ihtiyaçlarımdan önce gelir.", category: "enneagram", type: 2 },
  { id: 3, text: "Hedeflerime ulaşmak için verimlilik ve hız benim için çok önemlidir.", category: "enneagram", type: 3 },
  { id: 4, text: "Duygularımı derinlemesine yaşamayı ve özgün olmayı tercih ederim.", category: "enneagram", type: 4 },
  { id: 5, text: "Bir konuyu tam anlamadan harekete geçmekten hoşlanmam.", category: "enneagram", type: 5 },
  { id: 6, text: "Gelecekteki riskleri önceden görüp önlem almayı severim.", category: "enneagram", type: 6 },
  { id: 7, text: "Yeni ve heyecan verici seçenekler her zaman ilgimi çeker.", category: "enneagram", type: 7 },
  { id: 8, text: "Haksızlık karşısında sesimi yükseltmekten çekinmem.", category: "enneagram", type: 8 },
  { id: 9, text: "Çevremdeki huzuru korumak için bazen kendi isteğimden vazgeçerim.", category: "enneagram", type: 9 },
  { id: 10, text: "Disiplinli olmak ve kurallara uymak bana güven verir.", category: "enneagram", type: 1 },
  { id: 11, text: "İnsanlar bana danıştığında kendimi değerli hissederim.", category: "enneagram", type: 2 },
  { id: 12, text: "Başarılarımın takdir edilmesi beni çok motive eder.", category: "enneagram", type: 3 },
  { id: 13, text: "Sıradan olmaktansa, anlaşılmamış olmayı göze alırım.", category: "enneagram", type: 4 },
  { id: 14, text: "Yalnız kalıp düşüncelerimi organize etmeye ihtiyaç duyarım.", category: "enneagram", type: 5 },
  { id: 15, text: "Güvendiğim bir grubun parçası olmak benim için kritiktir.", category: "enneagram", type: 6 },
  { id: 16, text: "Hayatın tadını çıkarmak ve acıdan kaçınmak önceliğimdir.", category: "enneagram", type: 7 },
  { id: 17, text: "Bağımsızlığımı korumak ve kimseden emir almamak isterim.", category: "enneagram", type: 8 },
  { id: 18, text: "Karmaşık durumlarda herkesin sakinleşmesini sağlarım.", category: "enneagram", type: 9 },
  { id: 19, text: "Doğru ve yanlış çizgilerim oldukça nettir.", category: "enneagram", type: 1 },
  { id: 20, text: "Sevdiklerimin mutluluğu için fedakarlık yapmaktan kaçınmam.", category: "enneagram", type: 2 },
  { id: 21, text: "Zamanımı boşa harcamaktan nefret ederim.", category: "enneagram", type: 3 },
  { id: 22, text: "İç dünyamdaki melankoli bana yaratıcılık katar.", category: "enneagram", type: 4 },
  { id: 23, text: "Bilgi, dünyadaki en güçlü savunma aracıdır.", category: "enneagram", type: 5 },
  { id: 24, text: "Belirsizlik anlarında endişelenmek yerine strateji kurarım.", category: "enneagram", type: 6 },

  // İzotomi Denge Analizi (18 Soru)
  { id: 25, text: "Ders çalışma alışkanlıklarım ve akademik disiplinim yüksektir.", category: "izotomi", segment: "Akademik Performans" },
  { id: 26, text: "Sosyal çevremde kendimi rahat ve ifade edebilir hissediyorum.", category: "izotomi", segment: "Sosyal Uyum" },
  { id: 27, text: "Duygusal iniş çıkışlarımı yönetebiliyorum.", category: "izotomi", segment: "Duygusal Denge" },
  { id: 28, text: "Fiziksel sağlığıma, uyku ve beslenmeme özen gösteririm.", category: "izotomi", segment: "Fiziksel Sağlık" },
  { id: 29, text: "Gelecek hedeflerim net ve bu hedeflere bağlıyım.", category: "izotomi", segment: "Gelecek Tasarımı" },
  { id: 30, text: "Kendime ayırdığım vaktin kalitesi beni mutlu ediyor.", category: "izotomi", segment: "Öz Farkındalık" },
  { id: 31, text: "Okul projelerimde sorumluluk almaktan keyif alırım.", category: "izotomi", segment: "Akademik Performans" },
  { id: 32, text: "Yeni insanlarla tanışmak benim için heyecan vericidir.", category: "izotomi", segment: "Sosyal Uyum" },
  { id: 33, text: "Stresli anlarda sakin kalmayı başarabilirim.", category: "izotomi", segment: "Duygusal Denge" },
  { id: 34, text: "Spor veya hareketli bir yaşam tarzını benimsiyorum.", category: "izotomi", segment: "Fiziksel Sağlık" },
  { id: 35, text: "Kariyer yolculuğumda ne istediğimi biliyorum.", category: "izotomi", segment: "Gelecek Tasarımı" },
  { id: 36, text: "Hatalarımdan ders çıkarıp kendimi geliştirebilirim.", category: "izotomi", segment: "Öz Farkındalık" },
  { id: 37, text: "Zorlandığım derslerde pes etmek yerine çözüm ararım.", category: "izotomi", segment: "Akademik Performans" },
  { id: 38, text: "Arkadaş grubumda fikirlerime saygı duyulur.", category: "izotomi", segment: "Sosyal Uyum" },
  { id: 39, text: "Kendime olan güvenim çoğu durumda istikrarlıdır.", category: "izotomi", segment: "Duygusal Denge" },
  { id: 40, text: "Yorgun olduğumda dinlenmeyi ihmal etmem.", category: "izotomi", segment: "Fiziksel Sağlık" },
  { id: 41, text: "Yeteneklerimin farkındayım ve onları kullanıyorum.", category: "izotomi", segment: "Gelecek Tasarımı" },
  { id: 42, text: "Kendi başıma vakit geçirmekten sıkılmam.", category: "izotomi", segment: "Öz Farkındalık" },

  // NLP Potansiyel Analizi (18 Soru)
  { id: 43, text: "Yeteneklerin çabayla gelişebileceğine gönülden inanıyorum.", category: "nlp", factor: "Belief" },
  { id: 44, text: "Bir işe başlarken başarısızlıktan kaçınmak için değil, başarıya ulaşmak için başlarım.", category: "nlp", factor: "Motivation" },
  { id: 45, text: "Şemalar, resimler ve renkli notlar öğrenmemi çok kolaylaştırır.", category: "nlp", factor: "LearningStyle" },
  { id: 46, text: "Zorluklar benim için öğrenme fırsatıdır.", category: "nlp", factor: "Belief" },
  { id: 47, text: "Kendi koyduğum hedefler, başkalarının beklentilerinden daha önemlidir.", category: "nlp", factor: "Motivation" },
  { id: 48, text: "Bir konuyu dinleyerek öğrenmek, okumaktan daha etkilidir.", category: "nlp", factor: "LearningStyle" },
  { id: 49, text: "Başarısızlık yoktur, sadece geri bildirim vardır.", category: "nlp", factor: "Belief" },
  { id: 50, text: "Hedeflerime ulaşma heyecanı beni yataktan kaldırır.", category: "nlp", factor: "Motivation" },
  { id: 51, text: "Bir şeyi uygulayarak ve yaparak öğrenmek en iyi yöntemimdir.", category: "nlp", factor: "LearningStyle" },
  { id: 52, text: "Geçmişteki hatalarım beni sınırlar.", category: "nlp", factor: "Belief", reverse: true },
  { id: 53, text: "Sorun çıkmasın diye çalışırım.", category: "nlp", factor: "Motivation", reverse: true },
  { id: 54, text: "Grafikler ve tablolar olmadan konuyu anlamakta zorlanırım.", category: "nlp", factor: "LearningStyle" },
  { id: 55, text: "Herkesin her şeyi öğrenebileceğine inanıyorum.", category: "nlp", factor: "Belief" },
  { id: 56, text: "Sürecin kendisinden keyif almak sonuç kadar değerlidir.", category: "nlp", factor: "Motivation" },
  { id: 57, text: "Okuduğum metni seslendirmek aklımda kalmasını sağlar.", category: "nlp", factor: "LearningStyle" },
  { id: 58, text: "Gelecek bugünden tasarlanabilir.", category: "nlp", factor: "Belief" },
  { id: 59, text: "Kendi gelişimimi takip etmek beni hırslandırır.", category: "nlp", factor: "Motivation" },
  { id: 60, text: "El becerisi gerektiren işlerde çok daha hızlı kavrarım.", category: "nlp", factor: "LearningStyle" },
];

// Tip tanımları ve kariyer öneri veri kütüphanesi
const TYPE_DETAILS: Record<number, {
  name: string;
  tag: string;
  desc: string;
  strengths: string[];
  growth: string[];
  careers: string[];
  motivation: string;
}> = {
  1: {
    name: "Akılcı / Kusursuzluk Odaklı",
    tag: "Reformist & Düzen Kurucu",
    desc: "Yüksek etik standartlar, güçlü öz denetim ve mükemmellik arayışı. Hataları anında fark etme ve sistemi kusursuzlaştırma kabiliyeti çok yüksektir.",
    strengths: ["Detay hakimiyeti ve titizlik", "Etik ilkeler ve adalet duygusu", "Metodik ve planlı çalışma"],
    growth: ["Aşırı özeleştiri yapmaktan kaçınma", "Esneklik payı bırakma", "Sürecin akışına güvenme"],
    careers: ["Yazılım Mimarisi & Kod Kalite Uzmanlığı", "Hukuk & Yargı", "Tıp & Cerrahi", "Kalite Güvence & Denetim", "Biyomedikal Mühendisliği", "Veri Bilimi", "Mimarlık", "Finansal Denetim", "Akademisyenlik", "Çevre Mühendisliği"],
    motivation: "Doğru, adil ve hatasız olanı inşa etmek; sistemleri kusursuz çalıştırmak."
  },
  2: {
    name: "Yardımsever / Destekleyici",
    tag: "Rehber & Empatik Danışman",
    desc: "İnsan ilişkilerinde derin sezgi, empati ve koşulsuz destek isteği. Başkalarının ihtiyaçlarını önceden hissedip köprü kurar.",
    strengths: ["Yüksek empati ve iletişim zekası", "Grup dinamiklerini birleştirme", "İkna ve motivasyon gücü"],
    growth: ["Kendi kişisel sınırlarını koyabilme", "Hayır diyebilme cesareti", "Kendi akademik hedeflerini önceleme"],
    careers: ["Psikoloji & Rehberlik", "İnsan Kaynakları Yönetimi", "Tıp & Hemşirelik", "Eğitim Yönetimi & Pedagoji", "Uluslararası İlişkiler & Diplomasi", "Halkla İlişkiler", "Sosyal Girişimcilik", "İletişim Danışmanlığı", "Müşteri Deneyimi Mimarisi", "Çocuk Gelişimi"],
    motivation: "İnsanların hayatında anlamlı bir iz bırakmak, değer görmek ve sevgiyi paylaşmak."
  },
  3: {
    name: "Başarı & Hedef Odaklı",
    tag: "Stratejist & Performans Lideri",
    desc: "Hedeflere odaklanma, sonuç alma ve yüksek verimlilik. Zamanı etkin yönetir, vizyonu gerçeğe dönüştürme konusunda benzersiz bir azme sahiptir.",
    strengths: ["Hedef belirleme ve sonuca ulaşma hızı", "Krizlerde pratik çözüm üretme", "Liderlik ve temsil kabiliyeti"],
    growth: ["Sürecin kendisine de değer verme", "Tükenmişlikten kaçınmak için dinlenme", "Duygusal ihtiyaçları göz ardı etmeme"],
    careers: ["Yönetim Bilişim Sistemleri (YBS)", "Girişimcilik & Startup Liderliği", "Endüstri Mühendisliği", "Finans & Yatırım Bankacılığı", "Pazarlama Stratejisi & Marka Yönetimi", "Uluslararası Ticaret", "Proje Yöneticiliği", "Hukuk Danışmanlığı", "Yapay Zeka Ürün Yöneticiliği", "Ekonomi"],
    motivation: "Somut başarılar üretmek, potansiyelini zirveye taşımak ve takdir kazanmak."
  },
  4: {
    name: "Özgün / Bireysel & Sezgisel",
    tag: "Yaratıcı & Vizyoner Tasarımcı",
    desc: "Derin iç dünya, estetik algı ve özgünlük tutkusu. Sıradanlıktan hoşlanmaz, her işe kendi sanatsal veya düşünsel imzasını atar.",
    strengths: ["Sıra dışı yaratıcı düşünme", "Estetik ve tasarım duyarlılığı", "Özgün fikir geliştirme kabiliyeti"],
    growth: ["Duygusal dalgalanmalarda disiplini koruma", "Sıradan gibi görünen temel görevleri tamamlama", "Kendini dış dünyayla kıyaslamaktan uzaklaşma"],
    careers: ["Grafik & Dijital Tasarım (UI/UX)", "Sinema & Yeni Medya", "Endüstriyel Tasarım", "Yaratıcı Yazarlık & İçerik Stratejisi", "Psikoterapi & Sanat Terapisi", "Mimarlık", "Oyun Tasarımı (Game Design)", "Felsefe & Kültürel Çalışmalar", "Moda & Trend Analizi", "Müzik Teknolojileri"],
    motivation: "Özgün kimliğini ortaya koymak, anlam dolu eserler ve fikirler üretmek."
  },
  5: {
    name: "Araştırmacı / Analitik Zihin",
    tag: "Bilim İnsanı & Derin Düşünür",
    desc: "Derin gözlem yeteneği, nesnel analiz ve bilgi açlığı. Olayları soğukkanlılıkla inceler, karmaşık teorileri çözmekten haz duyar.",
    strengths: ["Üst düzey analitik problem çözme", "Odaklanma ve derin uzmanlaşma", "Tarafsız ve kanıta dayalı düşünme"],
    growth: ["Bilgiyi aksiyona ve pratiğe dönüştürme", "Sosyal paylaşımlara açık olma", "Duygusal ifadelerden çekinmeme"],
    careers: ["Yapay Zeka & Veri Bilimi", "Bilgisayar Mühendisliği & Siber Güvenlik", "Teorik Fizik & Astronomi", "Moleküler Biyoloji & Genetik", "Nörobilim Araştırmacılığı", "Matematik & Kriptografi", "Finansal Modelleme", "Havacılık ve Uzay Mühendisliği", "Robotik Kodlama", "Akademik Araştırma"],
    motivation: "Dünyanın işleyiş mekanizmasını kavramak, yetkinlik ve zihinsel bağımsızlık kazanmak."
  },
  6: {
    name: "Sadık / Stratejik Sorgulayıcı",
    tag: "Risk Yöneticisi & Güven Mimarı",
    desc: "Geleceğe dönük riskleri öngörme, hazırlıklı olma ve güçlü aidiyet. Olası krizleri önceden sezer ve her zaman bir B planına sahiptir.",
    strengths: ["Risk analizi ve güvenlik kurgusu", "Yüksek güvenilirlik ve takım sadakati", "Stratejik ihtiyat ve hazırlık"],
    growth: ["Gereksiz evham ve felaket senaryolarını bırakma", "Kendi kararlarına güvenme", "Hızlı inisiyatif alma"],
    careers: ["Siber Güvenlik & Bilgi Güvenliği", "Hukuk & Uyuşmazlık Çözümü", "Risk Yönetimi & Sigortacılık", "Sistem Mühendisliği", "Finansal Denetim & Compliance", "Lojistik & Tedarik Zinciri", "Sağlık Yönetimi", "Yazılım Test & QA Mühendisliği", "Halk Sağlığı", "Adli Bilişim"],
    motivation: "Güvenli bir zemin oluşturmak, desteklediği toplulukla dayanışma içinde olmak."
  },
  7: {
    name: "Coşkulu / Deneyim Odaklı",
    tag: "İnovatör & Çok Yönlü Girişimci",
    desc: "Yüksek enerji, pozitif bakış açısı ve çok yönlü merak. Yeni fikirleri hızla birleştirir, öğrenirken eğlenmeyi ve eğlendirmeyi sever.",
    strengths: ["Geniş vizyon ve inovasyon", "Hızlı adaptasyon ve enerji", "Farklı disiplinleri harmanlama (Multidisipliner)"],
    growth: ["Başlanan işi sonuna kadar sabırla götürme", "Derinleşme ve odaklanma disiplini", "Zorluklardan kaçmama"],
    careers: ["Girişimcilik & İnovasyon Yönetimi", "Halkla İlişkiler & Medya İletişimi", "Etkinlik & Deneyim Tasarımı", "Yazılım Ürün Geliştirme (Product Owner)", "Pazarlama & Büyüme (Growth Hacking)", "Uluslararası Turizm & Otelcilik", "Havacılık (Pilotluk)", "İçerik Üreticiliği", "Reklamcılık", "Dış Ticaret"],
    motivation: "Hayatı tüm zenginliğiyle keşfetmek, özgür olmak ve heyecan verici projeler üretmek."
  },
  8: {
    name: "Meydan Okuyan / Doğal Lider",
    tag: "Öncü & Karar Verici Güç",
    desc: "Yüksek cesaret, kararlılık ve inisiyatif alma gücü. Haksızlığa tahammül edemez, zorlu engellerin üzerine doğrudan gitmekten çekinmez.",
    strengths: ["Liderlik ve cesur kararlar", "Kriz anında kontrolü ele alma", "Ekibini ve adaletini savunma"],
    growth: ["Başkalarının hassasiyetlerini gözetme", "Sabırlı dinleme kültürü", "Yetki devretmeyi öğrenme"],
    careers: ["Ceza Hukuku & Dava Avukatlığı", "Üst Düzey Yöneticilik (CEO/COO)", "İnşaat & Altyapı Proje Yönetimi", "Politika & Kamu Yönetimi", "Yatırım & Varlık Yönetimi", "Savunma Sanayii & Güvenlik Stratejisi", "Büyük Çaplı Operasyon Yönetimi", "Girişimci / İş İnsanı", "Makine Mühendisliği", "Kriz Yönetimi Danışmanlığı"],
    motivation: "Kendi kaderini kendi belirlemek, güçlü olmak ve inandığı değerleri korumak."
  },
  9: {
    name: "Barışçı / Dengeleyici",
    tag: "Diplomat & Uyum Tasarımcısı",
    desc: "Sakinlik, kapsayıcılık ve çatışmaları uzlaştırma dehası. Ortamdaki gerilimleri düşürür, herkesin kendini güvende hissettiği bir ahenk yaratır.",
    strengths: ["Uzlaştırma ve arabuluculuk", "Farklı görüşleri tarafsız dinleme", "Sabır ve sürdürülebilir çalışma ritmi"],
    growth: ["Kendi önceliklerini ertelememe", "Fikrini net ve açık ifade etme", "Zaman yönetiminde proaktif olma"],
    careers: ["Uluslararası İlişkiler & Arabuluculuk", "Klinik & Gelişim Psikolojisi", "İnsan Kaynakları & İç İletişim", "Kütüphanecilik & Bilgi Belge Yönetimi", "Veterinerlik & Hayvan Sağlığı", "Çevre Bilimleri & Ekoloji", "Şehir ve Bölge Planlama", "Sosyal Hizmetler", "Öğretmenlik", "Müze ve Arşiv Uzmanlığı"],
    motivation: "İçsel huzuru ve çevresel ahengi korumak, herkes için kapsayıcı bir düzen sağlamak."
  }
};

export type CareerOrientationReport = {
  topType: number;
  secondType: number;
  izotomiData: { name: string; score: number }[];
  enneagramScores: { type: string; score: number; fullType: number }[];
  learningStyle: string;
  motivationSummary: string;
  beliefSummary: string;
  details: typeof TYPE_DETAILS[1];
  date: string;
};

const CAREER_SUGGESTION_NOTE = 'Not: Bu meslekler yalnızca test sonuçlarına dayalı önerilerdir; kesin bir yönlendirme veya mesleki uygunluk değerlendirmesi değildir. İlgi alanların, deneyimlerin ve uzman görüşüyle birlikte değerlendirilmelidir.';
const CAREER_INTRO = 'Senin mizacına göre uygun olan meslekler aşağıda belirtilmiştir.';

const getStudentSummary = (report: CareerOrientationReport, studentName: string) => {
  const sortedBalance = [...report.izotomiData].sort((a, b) => b.score - a.score);
  const strongest = sortedBalance[0];
  const focus = sortedBalance[sortedBalance.length - 1];
  return `${studentName.trim() || 'Sevgili öğrenci'}, verdiğin yanıtlara göre ${report.details.name} mizacının özellikleri öne çıkıyor. ${report.details.desc} Güçlü yönlerin arasında ${report.details.strengths.slice(0, 2).join(' ve ')} yer alıyor. ${strongest ? `${strongest.name} alanındaki yanıtların dikkat çekiyor. ` : ''}${focus && focus.name !== strongest?.name ? `${focus.name} alanını ise kendi hızında geliştirmeye odaklanabilirsin. ` : ''}Öğrenirken ${report.learningStyle.toLocaleLowerCase('tr-TR')} yöntemler sana yardımcı olabilir. Bu sonuçlar geleceğini belirlemez; kendini tanıman ve farklı alanları deneyerek karar vermen için bir başlangıç noktası sunar. ${CAREER_INTRO}`;
};

type CareerOrientationTestProps = {
  crmStudent?: StudentRecord;
  initialReport?: CareerOrientationReport;
  completionOnly?: boolean;
  initialContact?: {
    studentName: string;
    parentPhone: string;
    studentEmail: string;
    classLevel: string;
    schoolName: string;
  };
  onComplete?: (answers: Record<number, number>, report: CareerOrientationReport) => Promise<void>;
};

export const CareerOrientationTestSection: React.FC<CareerOrientationTestProps> = ({ crmStudent, initialReport, initialContact, onComplete, completionOnly = false }) => {
  const [step, setStep] = useState<'intro' | 'test' | 'loading' | 'results'>(initialReport ? 'results' : crmStudent ? 'test' : 'intro');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  
  // Öğrenci / İletişim Bilgileri
  const [studentName, setStudentName] = useState(crmStudent ? `${crmStudent.first_name} ${crmStudent.last_name}` : initialContact?.studentName || '');
  const [parentPhone, setParentPhone] = useState(crmStudent?.parent_phone || initialContact?.parentPhone || '');
  const [studentEmail, setStudentEmail] = useState(crmStudent?.email || crmStudent?.parent_email || initialContact?.studentEmail || '');
  const [classLevel, setClassLevel] = useState(initialContact?.classLevel || (crmStudent?.grade ? `${crmStudent.grade}. Sınıf` : 'Belirtilmedi'));
  const [schoolName, setSchoolName] = useState(initialContact?.schoolName || '');
  const [validationError, setValidationError] = useState('');

  // Paylaşım ve Rapor Modalları
  const [shareModal, setShareModal] = useState<'whatsapp' | 'email' | 'print' | null>(null);
  const [copySuccess, setCopySuccess] = useState(false);
  const [customEmail, setCustomEmail] = useState('');

  // Rapor Sonucu
  const [report, setReport] = useState<CareerOrientationReport | null>(initialReport || null);
  const [crmSaveState, setCrmSaveState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [publicSaveState, setPublicSaveState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');

  const savePublicReport = async (finalAnswers: Record<number, number>, finalReport: CareerOrientationReport) => {
    if (crmStudent || initialReport) return;
    setPublicSaveState('saving');
    if (!studentCrmClient) {
      setPublicSaveState('error');
      return;
    }
    try {
      const { error } = await studentCrmClient.from('crm_public_career_tests').insert({
        student_name: studentName.trim(),
        parent_phone: parentPhone.trim(),
        student_email: studentEmail.trim(),
        class_level: classLevel,
        school_name: schoolName.trim(),
        answers: finalAnswers,
        report: finalReport,
      });
      if (error) throw error;
      setPublicSaveState('saved');
    } catch (error) {
      console.error('BNO test raporu kaydedilemedi:', error);
      setPublicSaveState('error');
    }
  };

  useEffect(() => {
    if (!crmStudent) return;
    setAnswers({});
    setCurrentIdx(0);
    setReport(initialReport || null);
    setCrmSaveState('idle');
    setStep(initialReport ? 'results' : 'test');
    setStudentName(`${crmStudent.first_name} ${crmStudent.last_name}`);
    setParentPhone(crmStudent.parent_phone || '');
    setStudentEmail(crmStudent.email || crmStudent.parent_email || '');
    setClassLevel(crmStudent.grade ? `${crmStudent.grade}. Sınıf` : 'Belirtilmedi');
  }, [crmStudent?.id, initialReport]);

  useEffect(() => {
    if (crmStudent || !initialReport || !initialContact) return;
    setStudentName(initialContact.studentName);
    setParentPhone(initialContact.parentPhone);
    setStudentEmail(initialContact.studentEmail);
    setClassLevel(initialContact.classLevel);
    setSchoolName(initialContact.schoolName);
    setReport(initialReport);
    setStep('results');
    setShareModal(null);
  }, [crmStudent, initialReport, initialContact?.studentName, initialContact?.parentPhone,
    initialContact?.studentEmail, initialContact?.classLevel, initialContact?.schoolName]);

  const saveCrmReport = async (finalAnswers: Record<number, number>, finalReport: CareerOrientationReport) => {
    if (!crmStudent || !onComplete) return;
    setCrmSaveState('saving');
    try {
      await onComplete(finalAnswers, finalReport);
      setCrmSaveState('saved');
    } catch (error) {
      console.error('CRM test kaydı başarısız:', error);
      setCrmSaveState('error');
    }
  };

  const startTest = () => {
    if (crmStudent) {
      setStep('test');
      return;
    }
    if (!studentName.trim()) {
      setValidationError('Lütfen devam etmek için öğrencinin adını ve soyadını girin.');
      return;
    }
    if (!parentPhone.trim() || parentPhone.trim().length < 10) {
      setValidationError('Lütfen sonuçların aktarımı ve analiz rehberliği için geçerli bir telefon numarası girin.');
      return;
    }
    setValidationError('');
    setStep('test');
  };

  const handleAnswer = (val: number) => {
    const updated = { ...answers, [QUESTIONS[currentIdx].id]: val };
    setAnswers(updated);

    if (currentIdx < QUESTIONS.length - 1) {
      setCurrentIdx(prev => prev + 1);
    } else {
      calculateAndShowResults(updated);
    }
  };

  const calculateAndShowResults = (finalAnswers: Record<number, number>) => {
    setStep('loading');

    const scores = {
      enneagram: {} as Record<number, number>,
      izotomi: {} as Record<string, number>,
      nlp: { belief: 0, motivation: 0, visual: 0, auditory: 0, kinesthetic: 0 }
    };

    QUESTIONS.forEach(q => {
      let val = finalAnswers[q.id] || 3;
      if (q.reverse) val = 6 - val;

      if (q.category === 'enneagram' && q.type) {
        scores.enneagram[q.type] = (scores.enneagram[q.type] || 0) + val;
      } else if (q.category === 'izotomi' && q.segment) {
        scores.izotomi[q.segment] = (scores.izotomi[q.segment] || 0) + val;
      } else if (q.category === 'nlp') {
        if (q.factor === 'Belief') scores.nlp.belief += val;
        if (q.factor === 'Motivation') scores.nlp.motivation += val;
        if (q.factor === 'LearningStyle') {
          const lower = q.text.toLowerCase();
          if (lower.includes("şema") || lower.includes("grafik")) scores.nlp.visual += val;
          else if (lower.includes("dinle") || lower.includes("seslendirme")) scores.nlp.auditory += val;
          else scores.nlp.kinesthetic += val;
        }
      }
    });

    const sortedEnneagram = Object.entries(scores.enneagram)
      .map(([type, score]) => ({ type: Number(type), score }))
      .sort((a, b) => b.score - a.score);

    const topType = sortedEnneagram[0]?.type || 3;
    const secondType = sortedEnneagram[1]?.type || 1;

    const enneagramScores = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(type => ({
      type: `Tip ${type}`,
      score: scores.enneagram[type] || 0,
      fullType: type
    }));

    const izotomiData = Object.entries(scores.izotomi).map(([name, score]) => ({
      name,
      score
    }));

    // Baskın öğrenme stili belirleme
    let learningStyle = "Görsel & Analitik Ağırlıklı (Şema, grafik ve kavram haritalarıyla yüksek verim)";
    if (scores.nlp.auditory > scores.nlp.visual && scores.nlp.auditory > scores.nlp.kinesthetic) {
      learningStyle = "İşitsel & Tartışma Odaklı (Dinleme, kavramı sesli anlatma ve diyalogla yüksek verim)";
    } else if (scores.nlp.kinesthetic > scores.nlp.visual && scores.nlp.kinesthetic > scores.nlp.auditory) {
      learningStyle = "Kinestetik & Uygulamalı (Yaparak öğrenme, laboratuvar ve pratik egzersizlerle yüksek verim)";
    }

    const typeDetails = TYPE_DETAILS[topType] || TYPE_DETAILS[3];

    const finalReport = {
      topType,
      secondType,
      izotomiData,
      enneagramScores,
      learningStyle,
      motivationSummary: typeDetails.motivation,
      beliefSummary: scores.nlp.belief >= 12 
        ? "Gelişim zihniyeti (Growth Mindset) son derece yüksek; engelleri öğrenme basamağı olarak görüyor."
        : "Sonuç odaklı ancak zaman zaman hata yapma kaygısı hissedebiliyor; mentörlük ile güven artırılabilir.",
      details: typeDetails,
      date: new Date().toLocaleDateString('tr-TR')
    };

    // CRM Lead otomatik kayıt
    setTimeout(() => {
      setReport(finalReport);
      setStep('results');
      void saveCrmReport(finalAnswers, finalReport);
      void savePublicReport(finalAnswers, finalReport);
    }, 800);
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentIdx(0);
    setStep(crmStudent ? 'test' : 'intro');
    setReport(null);
    setShareModal(null);
    setCrmSaveState('idle');
    setPublicSaveState('idle');
  };

  // --- TEMİZ YAZDIRILABİLİR HTML OLUŞTURUCU ---
  const generatePrintableHtml = () => {
    if (!report) return '';
    // Public submissions are untrusted: never interpolate raw values into
    // the document written to the print iframe.
    const escapeHtml = (value: unknown) => String(value ?? '').replace(/[&<>"']/g, char => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[char] || char));
    const dateStr = escapeHtml(report.date || new Date().toLocaleDateString('tr-TR'));
    const refCode = `BNO-${Date.now().toString().slice(-6)}`;

    return `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <title>${escapeHtml(studentName)} - BNO Öğrenci Yönelim & Kariyer Raporu</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 12mm 15mm;
    }
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      color: #0f172a;
      background: #ffffff;
      margin: 0;
      padding: 0;
      font-size: 10.5pt;
      line-height: 1.45;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 2.5px solid #7c3aed;
      padding-bottom: 12px;
      margin-bottom: 14px;
    }
    .logo-box img {
      height: 46px;
      max-width: 220px;
      object-fit: contain;
    }
    .title-box {
      text-align: right;
    }
    .title-box h1 {
      font-size: 15pt;
      font-weight: 900;
      color: #4c1d95;
      margin: 0;
    }
    .title-box p {
      font-size: 8pt;
      font-weight: 800;
      color: #ea580c;
      text-transform: uppercase;
      margin: 2px 0 0 0;
      letter-spacing: 0.5px;
    }
    .meta-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 10px 12px;
      margin-bottom: 14px;
      font-size: 8.5pt;
    }
    .meta-item strong {
      display: block;
      color: #64748b;
      font-size: 7.5pt;
      text-transform: uppercase;
      font-weight: 800;
      margin-bottom: 2px;
    }
    .meta-item span {
      font-weight: 700;
      color: #0f172a;
    }
    .section-title {
      font-size: 10.5pt;
      font-weight: 900;
      color: #4c1d95;
      border-bottom: 1.5px solid #e2e8f0;
      padding-bottom: 4px;
      margin: 12px 0 8px 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .badge {
      display: inline-block;
      padding: 2px 8px;
      background: #f3e8ff;
      color: #6b21a8;
      border-radius: 999px;
      font-size: 7.5pt;
      font-weight: 800;
    }
    .highlight-card {
      background: #faf5ff;
      border: 1.5px solid #e9d5ff;
      border-radius: 8px;
      padding: 10px 14px;
      margin-bottom: 12px;
    }
    .highlight-title {
      font-size: 11pt;
      font-weight: 900;
      color: #581c87;
    }
    .highlight-desc {
      font-size: 8.5pt;
      color: #334155;
      line-height: 1.4;
      margin-top: 3px;
    }
    .two-col {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin-bottom: 12px;
    }
    .table-custom {
      width: 100%;
      border-collapse: collapse;
      font-size: 8.5pt;
    }
    .table-custom th, .table-custom td {
      padding: 4px 6px;
      text-align: left;
      border-bottom: 1px solid #f1f5f9;
    }
    .bar-container {
      width: 100%;
      background: #e2e8f0;
      border-radius: 4px;
      height: 7px;
      overflow: hidden;
    }
    .bar-fill {
      height: 100%;
      background: #ea580c;
      border-radius: 4px;
    }
    .careers-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 5px;
      margin-top: 6px;
    }
    .career-chip {
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      padding: 5px 8px;
      font-size: 8pt;
      font-weight: 800;
      color: #1e293b;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .career-num {
      width: 16px;
      height: 16px;
      background: #7c3aed;
      color: white;
      border-radius: 4px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 7pt;
      font-weight: 900;
      flex-shrink: 0;
    }
    .list-box {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 8px 10px;
    }
    .list-box ul {
      margin: 0;
      padding-left: 14px;
      font-size: 8pt;
      color: #1e293b;
    }
    .list-box li {
      margin-bottom: 2px;
    }
    .footer-note {
      margin-top: 14px;
      border-top: 1.5px solid #cbd5e1;
      padding-top: 8px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 7.5pt;
      color: #64748b;
    }
    .footer-left strong {
      color: #4c1d95;
    }
  </style>
</head>
<body>
  <div class="header">
    <div class="logo-box">
      <img src="/egitselisler-logo-01.png" alt="Eğitsel İşler Akademisi" />
    </div>
    <div class="title-box">
      <h1>EĞİTSEL İŞLER AKADEMİSİ</h1>
      <p>BNO • Öğrenci Yönelim & Kariyer Raporu</p>
    </div>
  </div>

  <div class="meta-grid">
    <div class="meta-item">
      <strong>Öğrenci Adı Soyadı</strong>
       <span>${escapeHtml(studentName)}</span>
    </div>
    <div class="meta-item">
      <strong>Sınıf & Okul</strong>
       <span>${escapeHtml(classLevel)} ${schoolName ? `• ${escapeHtml(schoolName)}` : ''}</span>
    </div>
    <div class="meta-item">
      <strong>İletişim / Tel</strong>
       <span>${escapeHtml(parentPhone)}</span>
    </div>
    <div class="meta-item">
      <strong>Rapor Tarihi / No</strong>
      <span>${dateStr} • ${refCode}</span>
    </div>
  </div>

  <div class="highlight-card">
    <div style="display: flex; justify-content: space-between; align-items: center;">
       <div class="highlight-title">Baskın Mizaç: Tip ${escapeHtml(report.topType)} — ${escapeHtml(report.details.name)}</div>
       <span class="badge">${escapeHtml(report.details.tag)}</span>
    </div>
     <div class="highlight-desc"><strong>Karakter Dinamiği:</strong> ${escapeHtml(report.details.desc)}</div>
     <div class="highlight-desc" style="margin-top: 2px;"><strong>Temel Motivasyon:</strong> ${escapeHtml(report.details.motivation)}</div>
  </div>

  <div class="two-col">
    <!-- İzotomi Yaşam Dengesi -->
    <div>
      <div class="section-title">
        <span>İzotomi Denge Matrisi (6 Boyut)</span>
        <span class="badge">15 Puan Üzerinden</span>
      </div>
      <table class="table-custom">
        <tbody>
          ${report.izotomiData.map(item => `
            <tr>
               <td style="font-weight: 700; width: 45%;">${escapeHtml(item.name)}</td>
              <td style="width: 40%;">
                <div class="bar-container">
                   <div class="bar-fill" style="width: ${Math.max(0, Math.min(100, Math.round((Number(item.score) / 15) * 100) || 0))}%;"></div>
                </div>
              </td>
               <td style="font-weight: 800; text-align: right; width: 15%;">${escapeHtml(item.score)}/15</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
      <div style="margin-top: 6px; font-size: 7.5pt; color: #475569; background: #fff7ed; padding: 6px 8px; border-radius: 6px; border: 1px solid #ffedd5;">
         <strong>Öğrenme Stili:</strong> ${escapeHtml(report.learningStyle)}
      </div>
    </div>

    <!-- Güçlü Yönler & Gelişim Alanları -->
    <div>
      <div class="section-title">
        <span>Güçlü Yönler & Gelişim Odakları</span>
      </div>
      <div class="list-box" style="margin-bottom: 6px;">
        <strong style="color: #047857; font-size: 7.5pt; text-transform: uppercase;">Öne Çıkan Güçlü Yönler:</strong>
        <ul style="margin-top: 3px;">
           ${report.details.strengths.slice(0, 3).map(s => `<li>${escapeHtml(s)}</li>`).join('')}
        </ul>
      </div>
      <div class="list-box">
        <strong style="color: #b45309; font-size: 7.5pt; text-transform: uppercase;">Gelişime Açık Kritik Alanlar:</strong>
        <ul style="margin-top: 3px;">
           ${report.details.growth.slice(0, 3).map(g => `<li>${escapeHtml(g)}</li>`).join('')}
        </ul>
      </div>
    </div>
  </div>

  <div style="margin-top: 8px; padding: 10px 12px; background: #f5f3ff; border: 1px solid #ddd6fe; border-radius: 8px; break-inside: avoid;">
    <strong style="display: block; color: #4c1d95; font-size: 9pt; margin-bottom: 4px;">${escapeHtml(studentName)} • Genel Durum Özeti</strong>
    <p style="font-size: 8pt; line-height: 1.5; margin: 0;">${escapeHtml(getStudentSummary(report, studentName))}</p>
  </div>

  <div class="section-title" style="margin-top: 8px;">
    <span>Mizaca Göre Önerilen Meslek ve Lisans Rotaları</span>
    <span class="badge">Kariyer Atlası Entegrasyonu</span>
  </div>
  <div class="careers-grid">
    ${report.details.careers.map((career, idx) => `
      <div class="career-chip">
        <span class="career-num">${idx + 1}</span>
         <span>${escapeHtml(career)}</span>
      </div>
    `).join('')}
  </div>
  <p style="font-size: 7pt; color: #64748b; line-height: 1.4; margin: 6px 0 0;">${escapeHtml(CAREER_SUGGESTION_NOTE)}</p>

  <div style="margin-top: 12px; background: #0f172a; color: #f8fafc; border-radius: 8px; padding: 10px 14px; font-size: 8pt;">
    <strong style="color: #fb923c; display: block; margin-bottom: 2px; font-size: 8.5pt;">BNO (Büyüyünce Ne Olacaksın?) Akademik Yol Haritası Önerisi:</strong>
    Öğrencimizin mizaç ve yaşam dengesi analizi, erken yaşta hedef belirleme ve uluslararası akademik hazırlık (AP, IB, SAT veya YKS) programlarıyla desteklendiğinde en yüksek başarı potansiyeline ulaşacağını göstermektedir.
  </div>

  <div class="footer-note">
    <div class="footer-left">
      <strong>Eğitsel İşler Akademisi</strong> • BNO Kariyer Gelişim Programı
    </div>
    <div>
      İletişim: info@egitselisler.com | +90 532 111 22 33 | www.egitselisler.com
    </div>
  </div>
</body>
</html>`;
  };

  // --- DOĞRUDAN VE GÜVENİLİR YAZDIRMA TETİKLEYİCİSİ ---
  const handlePrintReport = () => {
    // 1. Yazdırma penceresi / iframe mekanizması
    try {
      const existingFrame = document.getElementById('bno-print-iframe');
      if (existingFrame) existingFrame.remove();

      const iframe = document.createElement('iframe');
      iframe.id = 'bno-print-iframe';
      iframe.style.position = 'fixed';
      iframe.style.right = '0';
      iframe.style.bottom = '0';
      iframe.style.width = '0';
      iframe.style.height = '0';
      iframe.style.border = '0';
      document.body.appendChild(iframe);

      const doc = iframe.contentWindow?.document;
      if (doc) {
        doc.open();
        doc.write(generatePrintableHtml());
        doc.close();

        setTimeout(() => {
          try {
            iframe.contentWindow?.focus();
            iframe.contentWindow?.print();
          } catch (e) {
            console.warn("Iframe print fallback:", e);
            window.print();
          }
        }, 400);
      } else {
        window.print();
      }
    } catch {
      window.print();
    }

    // Kullanıcıya aynı zamanda önizleme ve PDF kaydetme modalını da sun
    setShareModal('print');
  };

  // --- WHATSAPP METNİ VE BAĞLANTILARI ---
  const generateWhatsAppText = () => {
    if (!report) return '';
    return `🎓 *EĞİTSEL İŞLER AKADEMİSİ*
*BNO Öğrenci Yönelim & Kariyer Raporu*
────────────────────────
👤 *Öğrenci:* ${studentName}
🏫 *Sınıf:* ${classLevel} ${schoolName ? `(${schoolName})` : ''}
📅 *Tarih:* ${report.date || new Date().toLocaleDateString('tr-TR')}

🧠 *Baskın Mizaç:* Tip ${report.topType} — ${report.details.name}
📝 *Karakter Özeti:* ${report.details.desc}
🎯 *Temel Motivasyon:* ${report.details.motivation}

📊 *İzotomi Yaşam Dengesi:*
${report.izotomiData.map(item => `• ${item.name}: ${item.score}/15 puan`).join('\n')}

🌟 *Öne Çıkan Güçlü Yönler:*
${report.details.strengths.slice(0, 3).map(s => `✓ ${s}`).join('\n')}

💼 *Önerilen Meslek ve Bölüm Rotaları:*
${report.details.careers.slice(0, 6).map((c, i) => `${i + 1}. ${c}`).join('\n')}

💡 *Öğrenme Stili:* ${report.learningStyle}

────────────
📍 *BNO (Büyüyünce Ne Olacaksın?) Akademik Hazırlık ve Yol Haritası:*
AP, IB, SAT ve üniversite kariyer planlaması randevusu için:
📞 Danışmanlık Hattı: +90 532 111 22 33
🌐 https://egitselisler.com/bno`;
  };

  // WhatsApp Numarasını Temizleme
  const getCleanPhone = (phoneStr: string) => {
    const raw = phoneStr.replace(/[^0-9]/g, '');
    if (raw.startsWith('05')) return '9' + raw;
    if (raw.startsWith('5')) return '90' + raw;
    if (raw.startsWith('90')) return raw;
    return raw;
  };

  const openWhatsAppToParent = () => {
    const clean = getCleanPhone(parentPhone);
    const text = encodeURIComponent(generateWhatsAppText());
    if (clean.length >= 10) {
      window.open(`https://wa.me/${clean}?text=${text}`, '_blank');
    } else {
      window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
    }
  };

  const openWhatsAppToAdvisor = () => {
    const text = encodeURIComponent(generateWhatsAppText());
    window.open(`https://wa.me/905321112233?text=${text}`, '_blank');
  };

  const openWhatsAppShareGeneral = () => {
    const text = encodeURIComponent(generateWhatsAppText());
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  // --- E-POSTA METNİ VE GÖNDERİMİ ---
  const generateEmailSubject = () => {
    return `Eğitsel İşler Akademisi - ${studentName} Öğrenci Yönelim ve Kariyer Raporu`;
  };

  const generateEmailBody = () => {
    if (!report) return '';
    return `Sayın Veli,

Eğitsel İşler Akademisi - BNO (Büyüyünce Ne Olacaksın?) Kariyer Gelişim Programı kapsamında tamamlanan "Meslek ve Öğrenci Yönelimleri Testi (Denge ve Kimlik Modeli™)" sonuç raporu aşağıdadır:

========================================
ÖĞRENCİ BİLGİLERİ
========================================
Öğrenci Adı Soyadı : ${studentName}
Sınıf Seviyesi     : ${classLevel}
Okul               : ${schoolName || 'Belirtilmedi'}
İletişim / Tel     : ${parentPhone}
Rapor Tarihi       : ${report.date || new Date().toLocaleDateString('tr-TR')}

========================================
1. MİZAÇ GEOMETRİSİ (ENNEAGRAM)
========================================
Baskın Mizaç Tipi : Tip ${report.topType} — ${report.details.name}
Rol Tanımı        : ${report.details.tag}
Karakter Özeti    : ${report.details.desc}
Temel Motivasyon  : ${report.details.motivation}

========================================
2. İZOTOMİ YAŞAM DENGESİ ANALİZİ (15 Puan Üzerinden)
========================================
${report.izotomiData.map(item => `• ${item.name.padEnd(22, ' ')} : ${item.score} / 15 Puan`).join('\n')}

Öğrenme Stili  : ${report.learningStyle}
Zihinsel Model : ${report.beliefSummary}

========================================
3. ÖNE ÇIKAN GÜÇLÜ YÖNLER
========================================
${report.details.strengths.map(s => `• ${s}`).join('\n')}

========================================
4. GELİŞİME AÇIK ALANLAR
========================================
${report.details.growth.map(g => `• ${g}`).join('\n')}

========================================
5. ${studentName.toLocaleUpperCase('tr-TR')} - GENEL DURUM ÖZETİ
========================================
${getStudentSummary(report, studentName)}

MİZACA GÖRE ÖNERİLEN MESLEK VE BÖLÜM ROTALARI
${report.details.careers.map((c, i) => `${i + 1}. ${c}`).join('\n')}

${CAREER_SUGGESTION_NOTE}

========================================
BNO AKADEMİK HAZIRLIK VE YOL HARİTASI
========================================
Öğrencimizin güçlü mizaç yönlerini destekleyen lise ve üniversite akademik hedefleri (AP, IB, SAT, YKS) için kişiselleştirilmiş bir hazırlık planı oluşturulabilir.

Detaylı analiz seansı ve ön görüşme randevusu için:
Eğitsel İşler Akademisi
Telefon / WhatsApp: +90 532 111 22 33
E-posta: info@egitselisler.com
Web: https://egitselisler.com/bno
`;
  };

  const openEmailClient = () => {
    const targetEmail = customEmail || studentEmail || '';
    const subject = encodeURIComponent(generateEmailSubject());
    const body = encodeURIComponent(generateEmailBody());
    window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
  };

  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2500);
  };

  if (crmStudent && completionOnly && step === 'results' && report) return (
    <section className="mx-auto max-w-xl px-4 py-20 text-center">
      <div role="status" className="rounded-3xl border border-purple-100 bg-white p-8 shadow-sm">
        <CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-emerald-600" />
        <h2 className="text-3xl font-black text-slate-900">
          {crmSaveState === 'saved' ? 'Test bitti' : 'Test tamamlandı'}
        </h2>
        <p className="mt-3 text-sm text-slate-600">
          {crmSaveState === 'saved'
            ? 'Sonuç kaydedildi. Yönetici öğrenci dosyasındaki Yönelim Testi bölümünden raporu görebilir.'
            : crmSaveState === 'error'
              ? 'Rapor kaydedilemedi. Kaydetmeyi tekrar denemeden bu sayfadan ayrılmayın.'
              : 'Sonuç öğrenci dosyasına kaydediliyor…'}
        </p>
        {crmSaveState === 'error' && (
          <button type="button" onClick={() => { void saveCrmReport(answers, report); }}
            className="mt-5 rounded-xl bg-brand-purple px-5 py-3 text-sm font-bold text-white">
            Kaydetmeyi Tekrar Dene
          </button>
        )}
      </div>
    </section>
  );

  return (
    <section id="meslek-ve-ogrenci-yonelim-testi" className="py-20 bg-gradient-to-b from-slate-50 via-white to-purple-50/40 border-t border-slate-200 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Başlık Alanı */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 text-brand-purple text-xs font-black uppercase tracking-widest border border-purple-200">
            <Compass className="w-4 h-4 text-brand-orange" />
            <span>Eğitsel İşler Akademisi • Bilimsel Envanter</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-purple-950 tracking-tight leading-tight">
            Meslek ve Öğrenci <br />
            <span className="text-brand-orange underline decoration-purple-300">Yönelimleri Testi™</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
            Denge ve Kimlik Modeli™ altyapısıyla geliştirilen bu test; öğrencinin mizacını (Enneagram), yaşam dengesini (İzotomi) ve öğrenme & motivasyon kodlarını (NLP) analiz ederek en uygun meslek rotalarını ve çalışma stratejilerini raporlar.
          </p>
        </div>

        {/* 1. GİRİŞ ADIMI (FORM) */}
        {step === 'intro' && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-8 sm:p-12 max-w-3xl mx-auto text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-purple-100/60 rounded-full blur-3xl pointer-events-none"></div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-brand-purple text-white flex items-center justify-center shrink-0 shadow-md">
                  <Brain className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900">Öğrenci Bilgileri ile Başla</h3>
                  <p className="text-xs text-slate-500 font-medium">Test 60 sorudan oluşur ve ortalama 7-10 dakika sürer.</p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-black border border-emerald-200">
                Ücretsiz & Bireysel Rapor
              </span>
            </div>

            {validationError && (
              <div className="mt-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{validationError}</span>
              </div>
            )}

            <div className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Öğrencinin Adı Soyadı *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Örn: Ece Demir"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    İletişim / Veli Telefon Numarası *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      value={parentPhone}
                      onChange={(e) => setParentPhone(e.target.value)}
                      placeholder="05XX XXX XX XX"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Sınıf Seviyesi
                  </label>
                  <select
                    value={classLevel}
                    onChange={(e) => setClassLevel(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 bg-white focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                  >
                    <option value="8. Sınıf (LGS)">8. Sınıf (LGS)</option>
                    <option value="9. Sınıf">9. Sınıf</option>
                    <option value="10. Sınıf">10. Sınıf</option>
                    <option value="11. Sınıf">11. Sınıf</option>
                    <option value="12. Sınıf (YKS)">12. Sınıf (YKS)</option>
                    <option value="Mezun">Mezun</option>
                    <option value="Üniversite / Yetişkin">Üniversite / Yetişkin</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Okulu (Opsiyonel)
                  </label>
                  <input
                    type="text"
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    placeholder="Örn: Kadıköy Anadolu"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    E-Posta (Rapor Gönderimi İçin)
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={studentEmail}
                      onChange={(e) => {
                        setStudentEmail(e.target.value);
                        setCustomEmail(e.target.value);
                      }}
                      placeholder="veli@gmail.com"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* 3 Temel Boyut Bilgisi */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-3">
                <div className="p-3.5 rounded-2xl bg-purple-50/70 border border-purple-100">
                  <div className="text-[11px] font-black text-brand-purple uppercase">1. Mizaç (Enneagram)</div>
                  <div className="text-[11px] text-slate-600 font-medium mt-1">9 temel mizaç ve karakter geometrisi</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-orange-50/70 border border-orange-100">
                  <div className="text-[11px] font-black text-brand-orange uppercase">2. Yaşam Dengesi (İzotomi)</div>
                  <div className="text-[11px] text-slate-600 font-medium mt-1">Akademik, sosyal & duygusal 6 boyut</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-100">
                  <div className="text-[11px] font-black text-emerald-700 uppercase">3. Zihinsel Kodlar (NLP)</div>
                  <div className="text-[11px] text-slate-600 font-medium mt-1">Öğrenme stili ve gelişim inançları</div>
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="button"
                  onClick={startTest}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-brand-purple via-purple-700 to-brand-orange text-white text-xs font-black uppercase tracking-wider shadow-lg hover:shadow-xl hover:opacity-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>TESTE BAŞLA ({QUESTIONS.length} Soru)</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 2. TEST ÇÖZÜM ADIMI */}
        {step === 'test' && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-10 max-w-3xl mx-auto text-left relative overflow-hidden">
            {/* İlerleme Çubuğu */}
            <div className="mb-6">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-2">
                <span className="flex items-center gap-1.5 text-brand-purple font-black">
                  <Sparkles className="w-3.5 h-3.5" />
                  Soru {currentIdx + 1} / {QUESTIONS.length}
                </span>
                <span>%{Math.round(((currentIdx + 1) / QUESTIONS.length) * 100)} Tamamlandı</span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-brand-purple to-brand-orange transition-all duration-300"
                  style={{ width: `${((currentIdx + 1) / QUESTIONS.length) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Soru Kartı */}
            <div className="min-h-[140px] flex items-center">
              <p className="text-base sm:text-xl font-bold text-slate-900 leading-snug">
                "{QUESTIONS[currentIdx].text}"
              </p>
            </div>

            {/* 5'li Likert Puanlama Butonları */}
            <div className="mt-8 space-y-3">
              <div className="grid grid-cols-5 gap-2 sm:gap-3 text-center">
                {[1, 2, 3, 4, 5].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => handleAnswer(val)}
                    className="py-3 sm:py-4 px-2 rounded-2xl border-2 border-slate-200 hover:border-brand-purple hover:bg-purple-50 text-slate-800 font-black text-sm sm:text-base transition-all hover:scale-105 active:scale-95 cursor-pointer flex flex-col items-center justify-center gap-1 shadow-2xs"
                  >
                    <span>{val}</span>
                    <span className="text-[10px] text-slate-400 font-semibold hidden sm:inline">
                      {val === 1 ? 'Hiç' : val === 2 ? 'Az' : val === 3 ? 'Orta' : val === 4 ? 'Çok' : 'Tamamen'}
                    </span>
                  </button>
                ))}
              </div>
              <div className="flex justify-between text-[11px] font-bold text-slate-400 px-1 pt-1">
                <span>1: Bana Hiç Uymuyor</span>
                <span>5: Bana Tamamen Uyuyor</span>
              </div>
            </div>

            {/* Geri / Kontrol */}
            <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx(prev => Math.max(0, prev - 1))}
                className="text-xs font-bold text-slate-400 hover:text-slate-700 disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Önceki Soru</span>
              </button>
              <div className="text-[11px] font-medium text-slate-400">
                Öğrenci: <strong className="text-slate-700">{studentName}</strong>
              </div>
            </div>
          </div>
        )}

        {/* 3. ANALİZ HESAPLAMA ADIMI */}
        {step === 'loading' && (
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-12 max-w-xl mx-auto text-center space-y-6">
            <div className="w-16 h-16 rounded-3xl bg-purple-100 text-brand-purple flex items-center justify-center mx-auto animate-bounce">
              <Brain className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">
                Denge ve Kimlik Modeli™ Çalışıyor...
              </h3>
              <p className="text-xs text-slate-500 font-medium mt-2">
                Enneagram mizaç geometrisi, İzotomi yaşam dengesi ve NLP algoritmaları üzerinden kişiselleştirilmiş meslek atlası haritalandırılıyor.
              </p>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-gradient-to-r from-brand-purple via-brand-orange to-purple-600 h-full w-full animate-pulse"></div>
            </div>
          </div>
        )}

        {/* 4. DETAYLI SONUÇ RAPORU */}
        {step === 'results' && report && (
          <div className="space-y-8 animate-fade-in-up">
            {!crmStudent && !initialReport && (
              <div role="status" className={`rounded-xl border p-4 text-sm font-bold ${
                publicSaveState === 'error' ? 'border-red-200 bg-red-50 text-red-700' : 'border-emerald-200 bg-emerald-50 text-emerald-800'
              }`}>
                {publicSaveState === 'saving' ? 'Raporunuz kaydediliyor…'
                  : publicSaveState === 'saved' ? 'Raporunuz kaydedildi. Eğitim danışmanınız sonuca ulaşabilir.'
                  : publicSaveState === 'error' ? 'Rapor kaydedilemedi. Sayfadan ayrılmadan tekrar deneyin.'
                  : 'Rapor hazırlanıyor…'}
                {publicSaveState === 'error' && (
                  <button type="button" onClick={() => { void savePublicReport(answers, report); }}
                    className="ml-3 underline">Kaydetmeyi Tekrar Dene</button>
                )}
              </div>
            )}
            {crmStudent && (
              <div role="status" className={`rounded-xl border p-4 text-sm font-bold ${
                crmSaveState === 'error' ? 'border-red-200 bg-red-50 text-red-700' : 'border-emerald-200 bg-emerald-50 text-emerald-800'
              }`}>
                {crmSaveState === 'saving' ? 'Rapor öğrenci kaydına kaydediliyor…'
                  : crmSaveState === 'saved' || initialReport ? 'Rapor öğrenci kaydında saklanıyor.'
                  : crmSaveState === 'error' ? 'Rapor Supabase’e kaydedilemedi. Sayfadan ayrılmadan tekrar deneyin.'
                  : 'Rapor hazırlanıyor…'}
                {crmSaveState === 'error' && (
                  <button type="button" onClick={() => { void saveCrmReport(answers, report); }}
                    className="ml-3 underline">Kaydetmeyi Tekrar Dene</button>
                )}
              </div>
            )}
            
            {/* Üst Tebrik & Eylem Kartı */}
            <div className="bg-gradient-to-br from-purple-950 via-slate-900 to-purple-900 text-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-purple-800 text-left relative overflow-hidden">
              <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-brand-orange text-xs font-black uppercase tracking-wider mb-3 border border-white/10">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Öğrenci Yönelim & Kariyer Raporu</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                    {studentName} için Analiz Sonucu
                  </h3>
                  <p className="text-xs sm:text-sm text-purple-200 font-medium mt-1.5 max-w-2xl">
                    Sınıf: {classLevel} • Baskın Mizaç: <strong className="text-brand-orange font-black">Tip {report.topType} — {report.details.name}</strong>
                  </p>
                </div>

                {/* EYLEM BUTONLARI: YAZDIR, WHATSAPP, E-POSTA */}
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrintReport}
                    className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-black transition flex items-center gap-2 border border-purple-400/40 cursor-pointer shadow-md hover:scale-102"
                    title="Raporu A4 formatında yazdır veya PDF olarak kaydet"
                  >
                    <Printer className="w-4 h-4 text-purple-200" />
                    <span>Raporu Yazdır / PDF</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShareModal('whatsapp')}
                    className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black transition flex items-center gap-2 border border-emerald-400/40 cursor-pointer shadow-md hover:scale-102"
                    title="Raporu WhatsApp üzerinden gönder veya paylaş"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-200" />
                    <span>WhatsApp ile Gönder</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShareModal('email')}
                    className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-black transition flex items-center gap-2 border border-sky-400/40 cursor-pointer shadow-md hover:scale-102"
                    title="Raporu E-Posta ile gönder"
                  >
                    <Mail className="w-4 h-4 text-sky-200" />
                    <span>E-Posta ile Gönder</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition flex items-center gap-1.5 border border-white/20 cursor-pointer"
                    title="Yeniden Test Çöz"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Yenile</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Mizaç Geometrisi & Denge Analizi Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-left">
              
              {/* Enneagram Karakter Geometrisi */}
              <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-xs space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-purple-100 text-brand-purple flex items-center justify-center font-bold">
                      <Brain className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-black text-slate-900">Mizaç Geometrisi (Enneagram)</h4>
                      <p className="text-[11px] text-slate-500 font-medium">9 Temel Mizaç Arasındaki Dağılım</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-purple-50 text-brand-purple text-xs font-black">
                    Baskın Tip {report.topType}
                  </span>
                </div>

                <div className="h-[280px] flex items-center justify-center">
                  <EnneagramChart scores={report.enneagramScores} size={280} />
                </div>

                <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-100 text-xs text-slate-700 leading-relaxed font-medium">
                  <strong>Tip {report.topType} Özeti:</strong> {report.details.desc}
                </div>
              </div>

              {/* İzotomi Denge Analizi */}
              <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-xs space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-orange-100 text-brand-orange flex items-center justify-center font-bold">
                      <Zap className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-black text-slate-900">İzotomi Denge Dağılımı</h4>
                      <p className="text-[11px] text-slate-500 font-medium">6 Kritik Gelişim Segmentinde Doyum</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-orange-50 text-brand-orange text-xs font-black">
                    Denge Matrisi
                  </span>
                </div>

                <div className="h-[240px] w-full pt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={report.izotomiData} layout="vertical" margin={{ left: 10, right: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                      <XAxis type="number" domain={[0, 15]} hide />
                      <YAxis dataKey="name" type="category" width={110} tick={{ fill: '#475569', fontSize: 11, fontWeight: 700 }} axisLine={false} tickLine={false} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px', fontWeight: 'bold' }}
                      />
                      <Bar dataKey="score" fill="#f97316" radius={[0, 8, 8, 0]} barSize={14} name="Puan" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-[11px] text-slate-600 font-medium">
                    <span className="font-bold text-slate-800 block">Baskın Öğrenme Stili:</span>
                    {report.learningStyle}
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-[11px] text-slate-600 font-medium">
                    <span className="font-bold text-slate-800 block">Zihinsel Model:</span>
                    {report.beliefSummary}
                  </div>
                </div>
              </div>

            </div>

            {/* Güçlü Yönler & Gelişim Alanları */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-xs space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-black text-slate-900">Öne Çıkan Güçlü Yönler</h4>
                </div>
                <ul className="space-y-2.5">
                  {report.details.strengths.map((str, idx) => (
                    <li key={idx} className="p-3 rounded-xl bg-emerald-50/50 border border-emerald-100 text-xs font-bold text-slate-800 flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{str}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-xs space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
                    <AlertCircle className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-black text-slate-900">Gelişime Açık Kritik Alanlar</h4>
                </div>
                <ul className="space-y-2.5">
                  {report.details.growth.map((gro, idx) => (
                    <li key={idx} className="p-3 rounded-xl bg-amber-50/50 border border-amber-100 text-xs font-bold text-slate-800 flex items-center gap-2.5">
                      <ArrowRight className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>{gro}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Öğrenciye özel genel değerlendirme */}
            <div className="rounded-3xl border border-purple-200 bg-purple-50/70 p-8 text-left shadow-xs">
              <h4 className="mb-3 text-xl font-black text-brand-purple">{studentName} • Genel Durum Özeti</h4>
              <p className="text-sm leading-7 text-slate-800">{getStudentSummary(report, studentName)}</p>
            </div>

            {/* Önerilen Meslek Rotaları */}
            <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-10 shadow-xs text-left space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-black text-brand-orange uppercase tracking-wider mb-1">
                    <Target className="w-4 h-4" />
                    <span>Kariyer Atlası Entegrasyonu</span>
                  </div>
                  <h4 className="text-xl sm:text-2xl font-black text-slate-900">
                    Mizaca Göre Önerilen Meslek ve Bölüm Rotaları
                  </h4>
                  <p className="text-xs text-slate-500 font-medium mt-1">
                     Test yanıtlarına göre değerlendirebileceğin alanlar:
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
                {report.details.careers.map((career, idx) => (
                  <div 
                    key={idx} 
                    className="p-5 rounded-2xl bg-gradient-to-b from-purple-50/50 to-white border border-purple-100 shadow-2xs hover:shadow-md hover:border-brand-purple transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-8 h-8 rounded-lg bg-brand-purple text-white flex items-center justify-center text-xs font-black mb-3">
                        {idx + 1}
                      </div>
                      <h5 className="font-black text-xs text-slate-900 leading-snug">
                        {career}
                      </h5>
                    </div>
                    <span className="text-[10px] font-bold text-brand-purple uppercase tracking-wider mt-4">
                       Meslek Önerisi
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-[11px] leading-relaxed text-slate-500">{CAREER_SUGGESTION_NOTE}</p>

              {/* BNO Koçluk Çağrısı ve Hızlı Paylaşım Barı */}
              <div className="mt-8 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white flex flex-col lg:flex-row items-center justify-between gap-6 border border-slate-800">
                <div className="space-y-2 text-left">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/20 text-brand-orange text-xs font-black uppercase">
                    <Compass className="w-3.5 h-3.5" />
                    <span>BNO Birebir Hazırlık Planlaması</span>
                  </div>
                  <h5 className="text-base sm:text-lg font-black text-white">
                    Bu Raporu Uzman BNO Koçuyla Değerlendirin
                  </h5>
                  <p className="text-xs text-slate-300 font-medium max-w-xl">
                    Test sonuçları sisteme kaydedilmiştir. Öğrencinin mizaç verileri doğrultusunda AP, IB, A Level, SAT ve üniversite kariyer yol haritasını oluşturmak için eğitim danışmanımızla iletişime geçebilirsiniz.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                  <button
                    type="button"
                    onClick={() => setShareModal('whatsapp')}
                    className="flex-1 lg:flex-initial px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition whitespace-nowrap flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Paylaş</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShareModal('email')}
                    className="flex-1 lg:flex-initial px-5 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs uppercase tracking-wider transition whitespace-nowrap flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Mail ile Gönder</span>
                  </button>
                  <button
                    type="button"
                    onClick={handlePrintReport}
                    className="flex-1 lg:flex-initial px-5 py-3 rounded-xl bg-white text-slate-900 hover:bg-slate-100 font-bold text-xs uppercase tracking-wider transition whitespace-nowrap flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                  >
                    <Printer className="w-4 h-4 text-brand-purple" />
                    <span>Raporu Yazdır</span>
                  </button>
                </div>
              </div>

            </div>

          </div>
        )}

      </div>

      {/* --- MODAL 1: WHATSAPP İLE GÖNDERME --- */}
      {shareModal === 'whatsapp' && report && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full border border-slate-200 shadow-2xl p-6 sm:p-8 text-left space-y-5 animate-scale-in relative">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-black text-slate-900">WhatsApp ile Rapor Paylaşımı</h4>
                  <p className="text-xs text-slate-500 font-medium">{studentName} için hazırlanan sonuçlar</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShareModal(null)}
                className="p-2 text-slate-400 hover:text-slate-700 rounded-xl cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-700 block">
                Gönderim Seçenekleri:
              </label>

              {/* Veli Numarasına Gönder */}
              {parentPhone && (
                <button
                  type="button"
                  onClick={openWhatsAppToParent}
                  className="w-full p-3.5 rounded-2xl bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 text-emerald-900 text-xs font-bold transition flex items-center justify-between cursor-pointer group"
                >
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-emerald-600" />
                    <span>Kayıtlı Numaraya Gönder ({parentPhone})</span>
                  </div>
                  <ExternalLink className="w-4 h-4 text-emerald-600 group-hover:translate-x-0.5 transition" />
                </button>
              )}

              {/* BNO Danışmanına Gönder */}
              <button
                type="button"
                onClick={openWhatsAppToAdvisor}
                className="w-full p-3.5 rounded-2xl bg-purple-50 hover:bg-purple-100/80 border border-purple-200 text-purple-950 text-xs font-bold transition flex items-center justify-between cursor-pointer group"
              >
                <div className="flex items-center gap-2.5">
                  <Compass className="w-4 h-4 text-brand-purple" />
                  <span>BNO Uzman Eğitim Danışmanına İlet (+90 532 111 22 33)</span>
                </div>
                <ExternalLink className="w-4 h-4 text-brand-purple group-hover:translate-x-0.5 transition" />
              </button>

              {/* WhatsApp'ta Herhangi Bir Kişiye Paylaş */}
              <button
                type="button"
                onClick={openWhatsAppShareGeneral}
                className="w-full p-3.5 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold transition flex items-center justify-between cursor-pointer group"
              >
                <div className="flex items-center gap-2.5">
                  <Share2 className="w-4 h-4 text-slate-600" />
                  <span>WhatsApp'ta Kişi Seçerek Paylaş</span>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-600 group-hover:translate-x-0.5 transition" />
              </button>
            </div>

            {/* Metin Önizleme ve Kopyalama */}
            <div className="pt-2">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold text-slate-500">Gönderilecek WhatsApp Metni Önizlemesi:</span>
                <button
                  type="button"
                  onClick={() => handleCopyText(generateWhatsAppText())}
                  className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 cursor-pointer"
                >
                  {copySuccess ? (
                    <>
                      <CheckCheck className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Metin Kopyalandı!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Metni Kopyala</span>
                    </>
                  )}
                </button>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 text-[11px] font-mono text-slate-700 max-h-40 overflow-y-auto whitespace-pre-wrap leading-relaxed">
                {generateWhatsAppText()}
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setShareModal(null)}
                className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- MODAL 2: E-POSTA İLE GÖNDERME --- */}
      {shareModal === 'email' && report && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full border border-slate-200 shadow-2xl p-6 sm:p-8 text-left space-y-5 animate-scale-in relative">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-black text-slate-900">E-Posta ile Rapor Gönderimi</h4>
                  <p className="text-xs text-slate-500 font-medium">{studentName} için hazırlanan sonuçlar</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShareModal(null)}
                className="p-2 text-slate-400 hover:text-slate-700 rounded-xl cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Alıcı E-Posta Adresi
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={customEmail}
                    onChange={(e) => setCustomEmail(e.target.value)}
                    placeholder="ornek@domain.com"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-800 focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Konu
                </label>
                <input
                  type="text"
                  readOnly
                  value={generateEmailSubject()}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-600 outline-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold text-slate-700">
                    E-Posta İçerik Özeti
                  </label>
                  <button
                    type="button"
                    onClick={() => handleCopyText(generateEmailBody())}
                    className="text-xs font-bold text-sky-700 hover:text-sky-800 flex items-center gap-1 cursor-pointer"
                  >
                    {copySuccess ? (
                      <>
                        <CheckCheck className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Kopyalandı!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Metni Kopyala</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 text-[11px] font-mono text-slate-700 max-h-36 overflow-y-auto whitespace-pre-wrap leading-relaxed">
                  {generateEmailBody()}
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="button"
                  onClick={openEmailClient}
                  className="w-full sm:flex-1 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-black uppercase tracking-wider transition flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>E-Posta Uygulamasında Aç</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShareModal(null)}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                >
                  Kapat
                </button>
              </div>
              <p className="text-xs text-slate-500">
                Rapor metniyle bir e-posta taslağı açılır; göndermeden önce alıcıyı kontrol edip Gönder'e basmanız gerekir. PDF eklemek için raporu ayrıca PDF olarak kaydedin.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* --- MODAL 3: YAZDIR / PDF ÖNİZLEME MODALI --- */}
      {shareModal === 'print' && report && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto print:hidden">
          <div className="bg-white rounded-3xl max-w-3xl w-full border border-slate-200 shadow-2xl my-auto max-h-[92vh] flex flex-col overflow-hidden text-left animate-scale-in">
            {/* Modal Header */}
            <div className="bg-slate-900 text-white p-4 sm:p-5 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-purple-600 text-white flex items-center justify-center font-bold">
                  <Printer className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-black tracking-wide text-white">Rapor Yazdırma & PDF Çıktısı</h4>
                  <p className="text-[11px] text-slate-300">{studentName} • BNO Öğrenci Yönelim & Kariyer Raporu</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrintReport}
                  className="px-4 py-2 rounded-xl bg-brand-orange hover:bg-orange-500 text-white text-xs font-black uppercase tracking-wider transition flex items-center gap-1.5 cursor-pointer shadow-md"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Yazdır / PDF Al</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShareModal(null)}
                  className="p-2 text-slate-400 hover:text-white rounded-xl cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Bilgilendirme Notu */}
            <div className="bg-amber-50 border-b border-amber-200 px-6 py-2.5 text-xs font-medium text-amber-900 flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                <span><strong>İpucu:</strong> Açılan yazdırma penceresinde <strong>Hedef: "PDF Olarak Kaydet"</strong> seçerek raporu anında cihazınıza indirebilirsiniz.</span>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setShareModal('whatsapp')}
                  className="text-xs font-bold text-emerald-700 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShareModal('email')}
                  className="text-xs font-bold text-sky-700 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>E-Posta</span>
                </button>
              </div>
            </div>

            {/* A4 Kağıt Önizleme Gövdesi */}
            <div className="p-6 sm:p-8 overflow-y-auto bg-slate-100 flex-1">
              <div className="bg-white rounded-2xl shadow-md border border-slate-200 p-8 sm:p-10 max-w-2xl mx-auto space-y-6">
                
                {/* Antet */}
                <div className="flex items-center justify-between border-b-2 border-purple-600 pb-4">
                  <img src="/egitselisler-logo-01.png" alt="Eğitsel İşler" className="h-10 object-contain" />
                  <div className="text-right">
                    <h5 className="text-sm font-black text-purple-950">EĞİTSEL İŞLER AKADEMİSİ</h5>
                    <p className="text-[10px] font-black text-brand-orange uppercase tracking-wider">BNO • Öğrenci Yönelim & Kariyer Raporu</p>
                  </div>
                </div>

                {/* Öğrenci Bilgi Şeridi */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs">
                  <div>
                    <span className="text-[10px] uppercase font-black text-slate-400 block">Öğrenci</span>
                    <strong className="text-slate-900">{studentName}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-black text-slate-400 block">Sınıf & Okul</span>
                    <strong className="text-slate-900">{classLevel}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-black text-slate-400 block">İletişim</span>
                    <strong className="text-slate-900">{parentPhone}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-black text-slate-400 block">Tarih</span>
                    <strong className="text-slate-900">{report.date}</strong>
                  </div>
                </div>

                {/* Mizaç & Karakter Özeti */}
                <div className="p-4 rounded-xl bg-purple-50/70 border border-purple-200 text-xs text-slate-800 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <strong className="text-sm text-purple-950">Baskın Mizaç: Tip {report.topType} — {report.details.name}</strong>
                    <span className="px-2 py-0.5 rounded-full bg-purple-200 text-purple-900 text-[10px] font-bold">{report.details.tag}</span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">{report.details.desc}</p>
                </div>

                {/* Denge Matrisi */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-1">
                    <span className="text-xs font-black text-purple-950 uppercase">İzotomi Denge Matrisi</span>
                    <span className="text-[10px] font-bold text-slate-400">15 Puan Üzerinden</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {report.izotomiData.map((item, i) => (
                      <div key={i} className="p-2 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-between">
                        <span className="font-semibold text-slate-700 text-[11px]">{item.name}</span>
                        <strong className="text-brand-orange text-[11px]">{item.score} / 15</strong>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-purple-200 bg-purple-50/70 p-3">
                  <strong className="mb-1 block text-xs text-purple-950">{studentName} • Genel Durum Özeti</strong>
                  <p className="text-[11px] leading-relaxed text-slate-700">{getStudentSummary(report, studentName)}</p>
                </div>

                {/* Önerilen Meslekler */}
                <div className="space-y-2">
                  <span className="text-xs font-black text-purple-950 uppercase block border-b border-slate-100 pb-1">
                    Öne Çıkan Meslek ve Disiplin Rotaları
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {report.details.careers.slice(0, 8).map((career, i) => (
                      <div key={i} className="p-2 rounded-lg bg-slate-50 border border-slate-200 text-[11px] font-bold text-slate-800 flex items-center gap-2">
                        <span className="w-4 h-4 rounded bg-brand-purple text-white text-[9px] flex items-center justify-center font-black">{i + 1}</span>
                        <span>{career}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-[10px] leading-relaxed text-slate-500">{CAREER_SUGGESTION_NOTE}</p>
                </div>

                {/* BNO Yol Haritası */}
                <div className="p-3 rounded-xl bg-slate-900 text-white text-[11px] space-y-1">
                  <strong className="text-brand-orange block">BNO Akademik Yol Haritası:</strong>
                  <p className="text-slate-300">Bu test sonucu, lise ders seçimleri ve uluslararası sınav hazırlık sürecinde (AP, IB, SAT vb.) bireysel akademik danışmanlık görüşmesi için temel veri sağlamaktadır.</p>
                </div>

              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-slate-50 p-4 border-t border-slate-200 flex items-center justify-between shrink-0">
              <span className="text-xs text-slate-500 font-medium">
                Eğitsel İşler Akademisi • info@egitselisler.com • 0532 111 22 33
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShareModal(null)}
                  className="px-4 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold cursor-pointer"
                >
                  Kapat
                </button>
                <button
                  type="button"
                  onClick={handlePrintReport}
                  className="px-6 py-2 rounded-xl bg-brand-purple hover:bg-purple-800 text-white text-xs font-black uppercase tracking-wider transition flex items-center gap-1.5 cursor-pointer shadow-md"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Şimdi Yazdır</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};

export default CareerOrientationTestSection;
