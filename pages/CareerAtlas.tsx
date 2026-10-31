
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { GoogleGenAI } from "@google/genai";

const CareerAtlas: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<{ text: string; links: any[] } | null>(null);

  const handleAtlasSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsLoading(true);
    setResults(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Sen YUKA'sın (Eğitsel İşler Akademisi'nin vizyoner rehberisin). 
        Sorgu için YÖK Atlas verilerini temel alarak, profesyonel, vizyoner bir 'BÖLÜM ANALİZ RAPORU' hazırla.
        Sorgu: ${searchQuery}`,
        config: {
          tools: [{ googleSearch: {} }],
        },
      });

      const text = response.text || "Veriye ulaşılamadı.";
      const links = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      
      setResults({ text, links });
    } catch (error) {
      console.error("Search error:", error);
      setResults({ text: "Hata oluştu.", links: [] });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="py-24 bg-slate-50 min-h-screen selection:bg-purple-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation & Header */}
        <div className="text-center mb-16">
          <Link to="/bno-basari-akademisi" className="text-slate-400 font-bold text-[10px] tracking-[0.4em] hover:text-purple-600 transition-colors mb-4 inline-flex items-center gap-2 group uppercase">
            <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" /></svg>
            BNO'YA DÖN (BÜYÜYÜNCE NE OLACAKSIN?)
          </Link>
          <h1 className="text-5xl md:text-6xl font-medium text-purple-950 mb-2 tracking-tighter uppercase">Kariyer Atlası</h1>
          <p className="text-orange-600 max-w-2xl mx-auto text-[10px] font-medium uppercase tracking-[0.4em] flex items-center justify-center gap-4">
            <span className="w-8 h-px bg-orange-200"></span>
            Stratejik Karar Destek Sistemi
            <span className="w-8 h-px bg-orange-200"></span>
          </p>
        </div>

        {/* Search Interface */}
        <section className="mb-20">
          <div className="bg-white rounded-[3rem] border border-purple-100 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-purple-900 via-orange-500 to-yellow-400"></div>
            
            <div className="p-10 md:p-16 relative z-10">
              <form onSubmit={handleAtlasSearch} className="flex flex-col md:flex-row gap-5 mb-10">
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Üniversite veya bölüm giriniz..."
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-8 py-6 outline-none focus:border-purple-500 focus:bg-white transition-all text-xl font-bold text-purple-950"
                />
                <button 
                  disabled={isLoading}
                  className="bg-purple-950 text-white px-14 py-6 rounded-2xl font-black text-sm tracking-widest hover:bg-orange-500 transition-all disabled:opacity-50 shadow-xl active:scale-95 uppercase"
                >
                  {isLoading ? 'ANALİZ EDİLİYOR...' : 'RAPORU OLUŞTUR'}
                </button>
              </form>

              {results && (
                <div className="mt-16 bg-white border border-purple-100 rounded-[3rem] p-10 md:p-16 shadow-2xl relative overflow-hidden animate-fade-in-up">
                  <div className="absolute top-10 right-10 opacity-[0.03] pointer-events-none text-8xl font-medium text-purple-900 uppercase">YUKA</div>
                  <div className="prose prose-purple max-w-none text-slate-800 leading-relaxed font-medium whitespace-pre-wrap">
                    {results.text}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default CareerAtlas;
