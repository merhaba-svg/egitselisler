import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Sparkles } from 'lucide-react';
import { BNO_FAQ_ITEMS } from '../data';

export const BnoFaqAccordion: React.FC = () => {
  const [openId, setOpenId] = useState<number | null>(1); // Open the first question by default

  const toggle = (id: number) => {
    setOpenId(prev => (prev === id ? null : id));
  };

  return (
    <div className="space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-brand-purple text-xs font-black uppercase tracking-widest">
          <HelpCircle className="w-3.5 h-3.5 text-brand-purple" />
          MERAK EDİLENLER
        </div>
        <h3 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight">
          Sık Sorulan Sorular
        </h3>
        <p className="text-slate-600 text-sm">
          BNO Koçluk Programları, işleyiş, veli iletişimi ve metodoloji hakkında aklınıza takılabilecek tüm sorular.
        </p>
      </div>

      <div className="max-w-4xl mx-auto space-y-3">
        {BNO_FAQ_ITEMS.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                isOpen 
                  ? 'bg-white border-brand-purple/40 shadow-md ring-1 ring-brand-purple/20' 
                  : 'bg-white hover:bg-slate-50 border-slate-200'
              }`}
            >
              <button
                type="button"
                onClick={() => toggle(faq.id)}
                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
              >
                <div className="flex items-center gap-3.5">
                  <span className={`w-7 h-7 rounded-lg text-xs font-black flex items-center justify-center shrink-0 border ${
                    isOpen 
                      ? 'bg-purple-100 text-brand-purple border-purple-200' 
                      : 'bg-slate-100 text-slate-500 border-slate-200'
                  }`}>
                    {faq.id}
                  </span>
                  <span className={`text-base font-black transition-colors ${
                    isOpen ? 'text-brand-purple' : 'text-slate-900'
                  }`}>
                    {faq.question}
                  </span>
                </div>
                <ChevronDown className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-brand-purple' : 'text-slate-400'
                }`} />
              </button>

              {isOpen && (
                <div className="px-6 pb-6 pt-1 border-t border-slate-100 text-slate-600 text-sm sm:text-base leading-relaxed pl-16 font-normal">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
