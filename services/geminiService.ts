
import { GoogleGenAI } from "@google/genai";
import { WeeklyTracking, Goal, AIAnalysis, CareerDiscovery, CareerAIAnalysis } from "../types";

// Initialize only when an AI feature is used; missing keys must not blank the entire site.
const getAiClient = (): GoogleGenAI => {
  const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured.");
  }
  return new GoogleGenAI({ apiKey });
};

export const analyzeWeeklyProgress = async (
  currentTracking: WeeklyTracking,
  previousTrackings: WeeklyTracking[],
  goals: Goal[]
): Promise<AIAnalysis> => {
  const model = "gemini-3.1-flash-lite-preview";
  
  const prompt = `
    Sen "YUKA Denge ve Kimlik Modeli™" temelinde çalışan profesyonel bir öğrenci koçusun.
    Aşağıdaki haftalık takip verilerini, geçmiş verileri ve hedefleri analiz et.
    Dili pozitif, yapıcı ve koçluk tonunda olsun. Olumsuz kelimelerden kaçın.
    
    Güncel Veri: ${JSON.stringify(currentTracking)}
    Geçmiş Veriler: ${JSON.stringify(previousTrackings)}
    Hedefler: ${JSON.stringify(goals)}
    
    Analiz sonucunu şu JSON formatında ver:
    {
      "summary": "Haftanın genel özeti",
      "keyRisks": ["Risk alanları"],
      "strengths": ["Güçlü yönler"],
      "weakAreas": ["Gelişim alanları"],
      "nextSessionFocus": "Gelecek seans odak noktası",
      "actionPlan": "Haftalık aksiyon planı",
      "coachQuestions": ["Koçun öğrenciye sorması gereken sorular"],
      "parentSummary": "Veli için kısa özet",
      "progressScore": 1-100 arası puan,
      "alertNeeded": boolean,
      "alertLevel": "low" | "medium" | "high"
    }
    
    Risk Kuralları:
    - Duygusal skor <= 4 ise orta risk.
    - Duygusal skor <= 3 VE Özgüven <= 4 ise yüksek risk.
    - Hedef 2 hafta üst üste tamamlanmadıysa takip uyarısı.
    - 3 ve üzeri alan 5'in altındaysa alarm.
  `;

  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model,
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json",
      },
    });

    const result = JSON.parse(response.text || "{}");
    return {
      ...result,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString()
    };
  } catch (error) {
    console.error("AI Analysis Error:", error);
    throw error;
  }
};

export const analyzeCareerDiscovery = async (
  data: CareerDiscovery
): Promise<CareerAIAnalysis> => {
  const model = "gemini-3.1-flash-lite-preview";
  
  const prompt = `
    Sen "YUKA Denge ve Kimlik Modeli™" kapsamında çalışan bir "Meslek Netlik ve Strateji" uzmanısın.
    Aşağıdaki Venn Diyagramı (İlgi, Yetenek, Değer), SWOT Analizi ve İzotomi Denge verilerini analiz et.
    
    Veriler: ${JSON.stringify(data)}
    
    Analiz sonucunu şu JSON formatında ver:
    {
      "careerDirections": [{"title": "Meslek Adı", "description": "Neden uygun olduğuna dair açıklama"}],
      "strongAreas": ["Öğrencinin en güçlü olduğu 3-5 alan"],
      "developmentAreas": ["Geliştirilmesi gereken kritik alanlar"],
      "strategicAdvantages": ["Fırsatları nasıl kullanabileceğine dair öneriler"],
      "riskFactors": ["Tehditlere karşı alınacak önlemler"],
      "recommendedActions": ["Kısa vadeli somut adımlar"],
      "nextStepPlan": ["30 günlük yol haritası maddeleri"],
      "motivationMessage": "Öğrenciyi harekete geçirecek güçlü bir kapanış mesajı",
      "powerfulQuestions": ["Öğrencinin farkındalığını artıracak 3 güçlü soru"]
    }
    
    Kurallar:
    - Dil motive edici, yapıcı ve profesyonel olsun.
    - Etiketleyici olma, öğrenciyi sınırlama.
    - Öneriler net ve uygulanabilir olsun.
    - Venn kesişimlerini (İlgi + Yetenek + Değer) baz alarak 3 ana meslek yönü öner.
    - SWOT sonuçlarını stratejik önerilere dönüştür.
    - İzotomi skorlarını (en düşük gelişim, en yüksek güç) analize entegre et.
  `;

  try {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
      model,
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json",
      },
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Career AI Analysis Error:", error);
    throw error;
  }
};
