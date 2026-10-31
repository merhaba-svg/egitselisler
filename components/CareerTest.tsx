
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { 
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from 'recharts';
import EnneagramChart from './EnneagramChart';
import { 
  Trophy, Target, Zap, Brain, Heart, Compass, 
  ChevronRight, Download, Share2, ArrowLeft,
  CheckCircle2, AlertCircle, Sparkles, FileText, User, Calendar
} from 'lucide-react';
import { Student } from '../types';

interface CareerTestProps {
  student: Student;
  onComplete: (updatedStudent: Student) => void;
}

// --- DENGE VE KİMLİK MODELİ™ SORU BANKASI ---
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

const CareerTest: React.FC<CareerTestProps> = ({ student, onComplete }) => {
  const [step, setStep] = useState<'intro' | 'test' | 'loading' | 'results'>('intro');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [aiReport, setAiReport] = useState<any>(null);

  useEffect(() => {
    if (student.fullReport) {
      setAiReport(student.fullReport);
      setStep('results');
    }
  }, [student]);

  const startTest = () => {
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
      // In full-stack setup, Gemini API should ideally be server-side, 
      // but Enneagram.tsx uses it client-side with process.env.API_KEY.
      // We will follow that pattern for now to ensure integration matches their "created test".
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      const prompt = `Analiz Sistemi: Denge ve Kimlik Modeli™
        Öğrenci: ${student.studentName}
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

      const updatedStudent: Student = {
        ...student,
        testStatus: 'Tamamlandı',
        enneagramResult: `Tip ${topType}`,
        lastAnalysisDate: finalReport.date,
        fullReport: finalReport
      };

      setAiReport(finalReport);
      onComplete(updatedStudent);
      setStep('results');

    } catch (err) {
      console.error("AI Report Error:", err);
      alert("Analiz sırasında bir hata oluştu. Lütfen tekrar deneyin.");
      setStep('intro');
    }
  };

  return (
    <div className="bg-white rounded-[3.5rem] p-8 md:p-12 shadow-2xl border border-purple-50 animate-fade-in-up">
      {step === 'intro' && (
        <div className="text-center py-20 flex items-center justify-center">
          <button 
            onClick={startTest}
            className="bg-brand-purple text-white px-16 py-6 rounded-3xl font-black uppercase tracking-[0.2em] text-lg hover:bg-brand-orange transition-all shadow-2xl active:scale-95 hover:shadow-brand-purple/20"
          >
            ANALİZİ BAŞLAT
          </button>
        </div>
      )}

      {step === 'test' && (
        <div className="space-y-8">
          <div className="flex justify-between items-center px-4">
             <span className="text-[10px] font-black text-brand-purple uppercase tracking-[0.3em]">SORU {currentIdx + 1} / 60</span>
          </div>
          <div className="bg-slate-100 rounded-full h-2 overflow-hidden">
             <div className="bg-brand-purple h-full transition-all duration-300" style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}></div>
          </div>

          <div className="text-center py-10 min-h-[300px] flex flex-col justify-center">
            <h2 className="text-xl md:text-3xl font-black text-brand-purple italic leading-tight mb-16 tracking-tighter">"{questions[currentIdx].text}"</h2>
            <div className="grid grid-cols-5 gap-4 max-w-lg mx-auto w-full">
              {[1, 2, 3, 4, 5].map((val) => (
                <button 
                  key={val} 
                  onClick={() => handleAnswer(val)} 
                  className="flex flex-col items-center gap-2 group"
                >
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-slate-50 border-2 border-slate-100 flex items-center justify-center text-lg font-black text-slate-400 group-hover:bg-brand-orange group-hover:border-brand-orange group-hover:text-white transition-all shadow-sm">
                    {val}
                  </div>
                </button>
              ))}
            </div>
            <div className="flex justify-between mt-8 text-[8px] font-black text-slate-300 uppercase tracking-widest">
              <span>Hiç Katılmıyorum</span>
              <span>Tamamen Katılıyorum</span>
            </div>
          </div>
        </div>
      )}

      {step === 'loading' && (
        <div className="text-center py-20 animate-pulse">
          <div className="w-20 h-20 border-8 border-brand-purple border-t-brand-orange rounded-full animate-spin mx-auto mb-8 shadow-xl"></div>
          <h2 className="text-2xl font-black text-brand-purple uppercase italic tracking-tighter">Analiz Sentezleniyor...</h2>
        </div>
      )}

      {step === 'results' && aiReport && (
        <div className="space-y-12 animate-fade-in-up">
          <div className="text-center py-6 border-b border-slate-100 mb-8">
            <span className="text-[10px] font-black text-brand-orange uppercase tracking-[0.4em] mb-2 block">ANALİZ SONUCUN</span>
            <h2 className="text-4xl font-black text-brand-purple italic uppercase tracking-tighter">BASKIN TİP: {aiReport.topType}</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
               <h4 className="text-xs font-black text-brand-purple uppercase tracking-widest mb-6 flex items-center gap-2">
                 <Brain className="w-4 h-4" /> Karakter Geometrisi
               </h4>
               <div className="h-[300px]">
                 <EnneagramChart scores={aiReport.enneagramScores} size={300} />
               </div>
            </div>

            <div className="space-y-6">
              <div className="bg-brand-purple text-white p-8 rounded-[2.5rem] shadow-xl">
                <h4 className="text-[10px] font-black text-brand-yellow uppercase tracking-widest mb-4">TEMEL MOTİVASYON</h4>
                <p className="text-lg font-bold italic leading-tight">"{aiReport.motivationType}"</p>
              </div>
              <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
                <h4 className="text-[10px] font-black text-brand-purple uppercase tracking-widest mb-4">DENGELİ GELİŞİM</h4>
                <div className="h-[200px]">
                   <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={aiReport.izotomiData} layout="vertical">
                        <XAxis type="number" hide />
                        <YAxis dataKey="name" type="category" width={80} tick={{ fill: '#64748b', fontSize: 8, fontWeight: 700 }} axisLine={false} tickLine={false} />
                        <Bar dataKey="score" fill="#f97316" radius={[0, 10, 10, 0]} barSize={8} />
                      </BarChart>
                    </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-[2.5rem] border-2 border-emerald-50 shadow-sm">
               <h4 className="text-xs font-black text-emerald-600 uppercase tracking-widest mb-6 flex items-center gap-2">
                 <CheckCircle2 className="w-4 h-4" /> Güçlü Yönler
               </h4>
               <ul className="space-y-3">
                 {aiReport.strengths?.map((s: string, i: number) => (
                   <li key={i} className="text-sm font-bold text-slate-700 flex items-start gap-3">
                     <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-1.5 flex-shrink-0"></span>
                     {s}
                   </li>
                 ))}
               </ul>
            </div>
            <div className="bg-white p-8 rounded-[2.5rem] border-2 border-brand-orange/10 shadow-sm">
               <h4 className="text-xs font-black text-brand-orange uppercase tracking-widest mb-6 flex items-center gap-2">
                 <Target className="w-4 h-4" /> Gelecek Rotaları
               </h4>
               <div className="flex flex-wrap gap-2">
                 {aiReport.suggestions?.map((s: string, i: number) => (
                   <span key={i} className="px-4 py-2 bg-slate-50 text-brand-purple rounded-xl text-[10px] font-black border border-slate-100 uppercase">{s}</span>
                 ))}
               </div>
            </div>
          </div>

          <div className="bg-brand-purple text-white p-10 rounded-[3rem] text-center">
            <Sparkles className="w-10 h-10 text-brand-yellow mx-auto mb-6" />
            <h3 className="text-2xl font-black uppercase italic tracking-tighter mb-4">Analiz Raporun Hazır!</h3>
            <p className="text-white/70 font-medium mb-8 max-w-md mx-auto">Tüm detaylı analizlerini "Analiz Raporlarım" sekmesinden inceleyebilir ve indirebilirsin.</p>
            <button 
              onClick={() => window.print()}
              className="bg-white text-brand-purple px-10 py-4 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-brand-orange hover:text-white transition-all flex items-center justify-center gap-2 mx-auto"
            >
              <Download className="w-4 h-4" /> RAPORU İNDİR
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CareerTest;
