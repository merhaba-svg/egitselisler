
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { GoogleGenAI } from "@google/genai";
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from 'recharts';
import EnneagramChart from '../components/EnneagramChart';
import { 
  Trophy, Target, Zap, Brain, Heart, Compass, 
  ChevronRight, Download, Share2, ArrowLeft,
  CheckCircle2, AlertCircle, Sparkles, FileText, User, Calendar
} from 'lucide-react';

// --- YUKA DENGE VE KİMLİK MODELİ™ SORU BANKASI ---
const questions = [
  // Enneagram (24 Soru)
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

const Enneagram: React.FC = () => {
  const location = useLocation();
  const [step, setStep] = useState<'intro' | 'test' | 'loading' | 'results'>('intro');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [aiReport, setAiReport] = useState<any>(null);

  useEffect(() => {
    if (location.state && location.state.studentName) {
      setStudentName(location.state.studentName);
      setStudentEmail(location.state.studentEmail || '');
    }
  }, [location.state]);

  const startTest = () => {
    if (!studentName.trim()) {
      alert("Lütfen devam etmek için adınızı giriniz.");
      return;
    }
    setStep('test');
  };

  const handleAnswer = (val: number) => {
    const updated = { ...answers, [questions[currentIdx].id]: val };
    setAnswers(updated);

    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      generateReport(updated);
    }
  };

  const updateCRMRecord = (report: any) => {
    const existingData = JSON.parse(localStorage.getItem('yuka_crm_students') || '[]');
    const updatedData = existingData.map((s: any) => {
      if (s.studentEmail === studentEmail || s.studentName === studentName) {
        return {
          ...s,
          testStatus: 'Tamamlandı',
          enneagramResult: `Tip ${report.topType}`,
          lastAnalysisDate: report.date,
          fullReport: report // RAPORUN TAMAMINI KAYDET
        };
      }
      return s;
    });
    localStorage.setItem('yuka_crm_students', JSON.stringify(updatedData));
    window.dispatchEvent(new Event('storage'));
  };

  const generateReport = async (finalAnswers: Record<number, number>) => {
    setStep('loading');

    const scores = {
      enneagram: {} as Record<number, number>,
      izotomi: {} as Record<string, number>,
      nlp: { belief: 0, motivation: 0, visual: 0, auditory: 0, kinesthetic: 0 }
    };

    questions.forEach(q => {
      let val = finalAnswers[q.id] || 3;
      if (q.reverse) val = 6 - val;

      if (q.category === 'enneagram') {
        scores.enneagram[q.type!] = (scores.enneagram[q.type!] || 0) + val;
      } else if (q.category === 'izotomi') {
        scores.izotomi[q.segment!] = (scores.izotomi[q.segment!] || 0) + val;
      } else if (q.category === 'nlp') {
        if (q.factor === 'Belief') scores.nlp.belief += val;
        if (q.factor === 'Motivation') scores.nlp.motivation += val;
        if (q.factor === 'LearningStyle') {
          if (q.text.toLowerCase().includes("şema") || q.text.toLowerCase().includes("grafik")) scores.nlp.visual += val;
          else if (q.text.toLowerCase().includes("dinle") || q.text.toLowerCase().includes("seslendirme")) scores.nlp.auditory += val;
          else scores.nlp.kinesthetic += val;
        }
      }
    });

    const sortedEnneagram = Object.entries(scores.enneagram).sort((a, b) => b[1] - a[1]);
    const topType = sortedEnneagram[0]?.[0];
    const secondType = sortedEnneagram[1]?.[0];
    const izotomiData = Object.entries(scores.izotomi).map(([key, val]) => ({ name: key, score: val }));

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Analiz Sistemi: Denge ve Kimlik Modeli™
        Öğrenci: ${studentName}
        Enneagram: Baskın Tip ${topType}, İkincil Tip ${secondType}
        İzotomi: ${JSON.stringify(scores.izotomi)}
        NLP: İnanç (${scores.nlp.belief}), Motivasyon (${scores.nlp.motivation}), Görsel:${scores.nlp.visual}, İşitsel:${scores.nlp.auditory}, Kinestetik:${scores.nlp.kinesthetic}
        Lütfen sonucu şu JSON formatında döndür. ÖNEMLİ: "beliefStructure" ve "motivationType" alanlarında kesinlikle numaralandırma yapma, sadece akıcı metin kullan:
        {
          "beliefStructure": "Kısa analiz (numarasız)",
          "motivationType": "Kısa analiz (numarasız)",
          "learningStyle": "Stil ve tavsiye",
          "suggestions": ["meslek1", "meslek2", "meslek3", "meslek4", "meslek5"],
          "strengths": ["güçlü 1", "güçlü 2", "güçlü 3"],
          "growthAreas": ["gelişim 1", "gelişim 2", "gelişim 3"],
          "actionPlan": "30 günlük strateji planı"
        }`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const reportData = JSON.parse(response.text || "{}");
      
      const enneagramScores = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(type => ({
        type: `Tip ${type}`,
        score: scores.enneagram[type] || 0,
        fullType: type
      }));

      const finalReport = {
        ...reportData,
        topType,
        secondType,
        izotomiData,
        enneagramScores,
        date: new Date().toLocaleDateString('tr-TR')
      };

      setAiReport(finalReport);
      updateCRMRecord(finalReport);
      setStep('results');

    } catch (err) {
      console.error("AI Report Error:", err);
      setStep('intro');
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pt-24 pb-20 selection:bg-brand-purple selection:text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {step === 'intro' && (
          <div className="bg-white rounded-[3.5rem] p-12 md:p-20 shadow-2xl border border-purple-50 text-center animate-fade-in-up">
            <div className="w-24 h-24 bg-brand-purple text-white rounded-3xl flex items-center justify-center text-4xl mx-auto mb-10 shadow-xl rotate-3">💎</div>
            <h1 className="text-4xl md:text-5xl font-medium text-purple-950 mb-6 tracking-tighter uppercase">
              Denge ve <br/><span className="text-brand-orange">Kimlik Modeli™</span>
            </h1>
            <p className="text-slate-600 text-lg mb-12 max-w-xl mx-auto font-medium leading-relaxed">
              Hoş geldin! Bilgilerin BNO portalından otomatik olarak aktarıldı. 60 soruluk analize başlamak için hazırsan butonuna tıkla.
            </p>
            
            <div className="max-w-sm mx-auto space-y-6">
              <input 
                type="text" 
                placeholder="Öğrenci Adı Soyadı" 
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-8 py-5 focus:border-brand-purple outline-none transition-all font-bold text-center text-xl"
              />
              <button 
                onClick={startTest}
                className="w-full bg-brand-purple text-white py-6 rounded-2xl font-medium text-xl hover:bg-brand-orange transition-all shadow-2xl active:scale-95 uppercase tracking-widest"
              >
                ANALİZİ BAŞLAT
              </button>
            </div>
            <p className="text-[10px] text-slate-400 font-medium uppercase tracking-[0.4em] mt-12 border-t border-slate-100 pt-6">
              SONUÇLAR CRM SİSTEMİNE OTOMATİK DÜŞECEKTİR
            </p>
          </div>
        )}

        {step === 'test' && (
          <div className="space-y-8 animate-fade-in-up">
            <div className="flex justify-between items-center px-4">
               <span className="text-xs font-medium text-brand-purple uppercase tracking-widest">SORU {currentIdx + 1} / 60</span>
            </div>
            <div className="bg-white rounded-full h-3 shadow-inner overflow-hidden border border-purple-50">
               <div className="bg-gradient-to-r from-brand-purple to-brand-orange h-full rounded-full transition-all duration-300" style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}></div>
            </div>

            <div className="bg-white rounded-[3.5rem] shadow-2xl p-12 md:p-20 text-center border-b-[12px] border-brand-purple min-h-[450px] flex flex-col justify-center relative">
              <h2 className="text-2xl md:text-4xl font-medium text-purple-950 leading-relaxed mb-20">"{questions[currentIdx].text}"</h2>
              <div className="grid grid-cols-5 gap-3 md:gap-6">
                {[1, 2, 3, 4, 5].map((val) => (
                  <button key={val} onClick={() => handleAnswer(val)} className="flex flex-col items-center gap-4 group">
                    <div className="w-14 h-14 md:w-20 md:h-20 rounded-2xl bg-slate-50 border-2 border-slate-100 flex items-center justify-center text-xl font-medium text-slate-400 group-hover:bg-brand-orange group-hover:border-brand-orange group-hover:text-white transition-all shadow-sm transform group-active:scale-90">{val}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 'loading' && (
          <div className="text-center py-32 space-y-12 animate-pulse">
            <div className="w-32 h-32 border-8 border-brand-purple border-t-brand-orange rounded-full animate-spin mx-auto shadow-2xl"></div>
            <h2 className="text-4xl font-medium text-purple-950 uppercase tracking-tighter mb-4">Analiz Sentezleniyor</h2>
          </div>
        )}

        {step === 'results' && aiReport && (
          <div className="space-y-16 animate-fade-in-up pb-32">
            {/* Magazine Style Header */}
            <div className="relative pt-12">
              <div className="absolute top-0 left-0 w-full h-full bg-brand-purple/5 -z-10 rounded-[4rem] transform -rotate-1"></div>
              <div className="text-center px-8 md:px-16">
                <div className="flex justify-center mb-10">
                  <div className="bg-white p-6 rounded-[2.5rem] shadow-2xl border border-purple-50 rotate-3">
                    <Sparkles className="w-12 h-12 text-brand-orange animate-pulse" />
                  </div>
                </div>
                <div className="space-y-4 mb-12">
                  <span className="text-xs font-black text-brand-purple uppercase tracking-[0.5em] block">DENGE VE KİMLİK MODELİ™</span>
                  <h1 className="text-5xl md:text-8xl font-medium text-purple-950 tracking-tighter uppercase leading-none">
                    POTANSİYEL <br/><span className="text-brand-orange italic">HARİTASI</span>
                  </h1>
                </div>
                
                <div className="flex flex-col md:flex-row items-center justify-center gap-8 py-10 border-y border-purple-100">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center">
                      <User className="w-6 h-6 text-slate-400" />
                    </div>
                    <div className="text-left">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">ÖĞRENCİ</span>
                      <p className="font-bold text-purple-950 uppercase">{studentName}</p>
                    </div>
                  </div>
                  <div className="w-px h-12 bg-purple-100 hidden md:block"></div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-slate-400" />
                    </div>
                    <div className="text-left">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">ANALİZ TARİHİ</span>
                      <p className="font-bold text-purple-950 uppercase">{aiReport.date}</p>
                    </div>
                  </div>
                  <div className="w-px h-12 bg-purple-100 hidden md:block"></div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-brand-purple text-white rounded-2xl flex items-center justify-center shadow-lg">
                      <Trophy className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                      <span className="text-[10px] font-black text-brand-purple uppercase tracking-widest block">BASKIN TİP</span>
                      <p className="font-bold text-brand-purple uppercase">TİP {aiReport.topType}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Visualization Section */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Column: Enneagram Symbol */}
              <div className="lg:col-span-7 bg-white rounded-[4rem] p-12 md:p-16 shadow-2xl border border-purple-50 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-purple/5 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-brand-orange/5 transition-colors duration-700"></div>
                <div className="flex items-center justify-between mb-12">
                  <div>
                    <h3 className="text-3xl font-medium text-purple-950 uppercase tracking-tighter">Karakter Geometrisi</h3>
                    <p className="text-slate-400 text-sm font-medium mt-1 uppercase tracking-widest">Enneagram Dinamik Analizi</p>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-3xl">
                    <Brain className="w-8 h-8 text-brand-purple" />
                  </div>
                </div>
                
                <div className="relative py-10">
                  <EnneagramChart scores={aiReport.enneagramScores} size={450} />
                </div>

                <div className="grid grid-cols-3 gap-4 mt-12">
                  <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 text-center">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">ZİHİNSEL</span>
                    <p className="text-xl font-bold text-purple-950 uppercase tracking-tighter italic">5-6-7</p>
                  </div>
                  <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 text-center">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">DUYGUSAL</span>
                    <p className="text-xl font-bold text-purple-950 uppercase tracking-tighter italic">2-3-4</p>
                  </div>
                  <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 text-center">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">İÇGÜDÜSEL</span>
                    <p className="text-xl font-bold text-purple-950 uppercase tracking-tighter italic">8-9-1</p>
                  </div>
                </div>
              </div>

              {/* Right Column: Key Insights */}
              <div className="lg:col-span-5 space-y-8">
                <div className="bg-brand-purple text-white rounded-[3rem] p-10 shadow-2xl relative overflow-hidden group">
                  <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/10 rounded-full -mb-16 -mr-16 blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                  <h4 className="text-xs font-black text-brand-yellow uppercase tracking-[0.4em] mb-6">TEMEL MOTİVASYON</h4>
                  <p className="text-2xl font-medium leading-tight italic">"{aiReport.motivationType}"</p>
                </div>

                <div className="bg-white rounded-[3rem] p-10 shadow-xl border border-purple-50">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="bg-orange-50 p-3 rounded-2xl text-orange-600">
                      <Zap className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-medium text-purple-950 uppercase tracking-tighter">Denge Analizi</h3>
                  </div>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={aiReport.izotomiData} layout="vertical" margin={{ left: 10 }}>
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                        <XAxis type="number" hide />
                        <YAxis dataKey="name" type="category" width={100} tick={{ fill: '#64748b', fontSize: 10, fontWeight: 700 }} axisLine={false} tickLine={false} />
                        <Tooltip 
                          cursor={{ fill: '#f8fafc' }}
                          contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                        />
                        <Bar dataKey="score" fill="#f97316" radius={[0, 10, 10, 0]} barSize={12} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-white rounded-[3rem] p-10 shadow-xl border border-purple-50">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="bg-indigo-50 p-3 rounded-2xl text-indigo-600">
                      <Heart className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-medium text-purple-950 uppercase tracking-tighter">İnanç Yapısı</h3>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed italic font-medium">"{aiReport.beliefStructure}"</p>
                </div>
              </div>
            </div>

            {/* Editorial Content Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-8">
                <div className="flex items-center gap-6 mb-4">
                  <div className="w-16 h-16 bg-emerald-500 text-white rounded-[1.5rem] flex items-center justify-center shadow-xl">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-4xl font-medium text-purple-950 uppercase tracking-tighter">Güçlü <br/><span className="text-emerald-600 italic">Yönlerin</span></h3>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {aiReport.strengths?.map((s: string, i: number) => (
                    <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-slate-50 flex items-start gap-6 group hover:border-emerald-200 transition-all">
                      <div className="bg-emerald-50 text-emerald-600 w-2 h-2 rounded-full mt-2 flex-shrink-0 group-hover:bg-emerald-500 transition-all"></div>
                      <p className="text-slate-700 font-medium text-lg leading-tight">{s}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-8">
                <div className="flex items-center gap-6 mb-4">
                  <div className="w-16 h-16 bg-amber-500 text-white rounded-[1.5rem] flex items-center justify-center shadow-xl">
                    <AlertCircle className="w-8 h-8" />
                  </div>
                  <h3 className="text-4xl font-medium text-purple-950 uppercase tracking-tighter">Gelişim <br/><span className="text-amber-600 italic">Alanların</span></h3>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {aiReport.growthAreas?.map((g: string, i: number) => (
                    <div key={i} className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-slate-50 flex items-start gap-6 group hover:border-amber-200 transition-all">
                      <div className="bg-amber-50 text-amber-600 w-2 h-2 rounded-full mt-2 flex-shrink-0 group-hover:bg-amber-500 transition-all"></div>
                      <p className="text-slate-700 font-medium text-lg leading-tight">{g}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Plan: Full Width Premium Section */}
            <div className="bg-white rounded-[4rem] p-12 md:p-20 shadow-2xl border border-purple-50 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-full h-full bg-brand-purple/[0.02] -z-10"></div>
              <div className="max-w-3xl mx-auto text-center">
                <div className="bg-brand-purple/10 w-20 h-20 rounded-[2rem] flex items-center justify-center text-brand-purple mx-auto mb-10">
                  <Compass className="w-10 h-10" />
                </div>
                <h3 className="text-4xl md:text-5xl font-medium text-purple-950 uppercase tracking-tighter mb-8">30 Günlük <span className="text-brand-purple italic">Strateji Planı</span></h3>
                <div className="bg-slate-50 p-10 md:p-16 rounded-[3.5rem] border border-slate-100 relative">
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-brand-orange text-white px-8 py-2 rounded-full text-xs font-black uppercase tracking-widest shadow-lg">Hemen Başla</div>
                  <p className="text-xl md:text-2xl leading-relaxed text-slate-600 italic font-medium">"{aiReport.actionPlan}"</p>
                </div>
              </div>
            </div>

            {/* Career Rotes: Bento Grid Style */}
            <div className="space-y-10">
              <div className="text-center">
                <h3 className="text-3xl font-medium text-purple-950 uppercase tracking-tighter">Gelecek Tasarımı</h3>
                <p className="text-slate-400 text-sm font-medium mt-1 uppercase tracking-widest">Önerilen Kariyer Rotaları</p>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {aiReport.suggestions?.map((s: string, i: number) => (
                  <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-lg text-center hover:bg-brand-purple hover:text-white transition-all cursor-default group">
                    <div className="bg-slate-50 w-12 h-12 rounded-2xl flex items-center justify-center text-slate-400 mx-auto mb-6 group-hover:bg-white/20 group-hover:text-white transition-all">
                      <Target className="w-6 h-6" />
                    </div>
                    <p className="font-black text-xs uppercase tracking-widest leading-tight">{s}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-col md:flex-row justify-center gap-6 pt-12">
              <Link to="/crm" className="bg-brand-purple text-white px-12 py-6 rounded-[2rem] font-medium uppercase tracking-widest shadow-2xl hover:bg-brand-orange transition-all flex items-center justify-center gap-3 active:scale-95">
                <ArrowLeft className="w-5 h-5" /> CRM PANELİNE DÖN
              </Link>
              <button onClick={() => window.print()} className="bg-white text-brand-purple border-2 border-brand-purple px-12 py-6 rounded-[2rem] font-medium uppercase tracking-widest shadow-xl hover:bg-brand-purple hover:text-white transition-all flex items-center justify-center gap-3 active:scale-95">
                <Download className="w-5 h-5" /> RAPORU İNDİR (PDF)
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Enneagram;
