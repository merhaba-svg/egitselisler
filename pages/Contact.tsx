
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    program: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Başvurunuz başarıyla alındı. En kısa sürede sizinle iletişime geçeceğiz.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-orange-600 font-black uppercase tracking-[0.4em] text-[10px] mb-4 block">BİZE ULAŞIN</span>
          <h1 className="text-4xl md:text-6xl font-medium text-purple-950 mb-8 uppercase tracking-tighter">Geleceği <br/><span className="text-orange-500">Birlikte</span> Tasarlayalım</h1>
          <p className="text-lg text-slate-600 mb-12 font-medium leading-relaxed">
            Sorularınız mı var? Ya da hangi programın size uygun olduğuna karar mı veremediniz? 
            Uzman eğitim danışmanlarımız sizi arayarak bilgilendirsin.
          </p>

          <div className="space-y-8">
            <div className="flex items-start group">
              <div className="bg-purple-100 text-purple-600 p-4 rounded-2xl mr-6 group-hover:bg-purple-950 group-hover:text-white transition-all shadow-sm">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </div>
              <div>
                <h4 className="font-black text-purple-900 uppercase tracking-widest text-xs mb-1">Merkez Ofis</h4>
                <p className="text-slate-600 text-sm font-medium">İstanbul, Türkiye</p>
              </div>
            </div>
            
            <div className="flex items-start group">
              <div className="bg-orange-100 text-orange-600 p-4 rounded-2xl mr-6 group-hover:bg-orange-500 group-hover:text-white transition-all shadow-sm">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              </div>
              <div>
                <h4 className="font-black text-orange-600 uppercase tracking-widest text-xs mb-1">E-posta</h4>
                <p className="text-slate-600 text-sm font-medium">bilgi@egitselisler.com</p>
              </div>
            </div>

            <div className="flex items-start group">
              <div className="bg-yellow-100 text-yellow-600 p-4 rounded-2xl mr-6 group-hover:bg-yellow-400 group-hover:text-purple-950 transition-all shadow-sm">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
              </div>
              <div>
                <h4 className="font-black text-purple-900 uppercase tracking-widest text-xs mb-1">Destek Hattı</h4>
                <p className="text-slate-600 text-sm font-medium">Bize form üzerinden ulaşın.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[3rem] shadow-2xl p-10 md:p-14 border border-purple-50 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 rounded-full -mr-16 -mt-16"></div>
          <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label className="block text-[10px] font-black text-slate-400 mb-3 uppercase tracking-widest">Ad Soyad</label>
                <input 
                  type="text" 
                  required 
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 focus:ring-4 focus:ring-purple-100 focus:border-purple-500 outline-none transition-all font-bold text-purple-950"
                  placeholder="İsim giriniz"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-400 mb-3 uppercase tracking-widest">Telefon</label>
                <input 
                  type="tel" 
                  required 
                  className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 focus:ring-4 focus:ring-purple-100 focus:border-purple-500 outline-none transition-all font-bold text-purple-950"
                  placeholder="0(5XX) XXX XX XX"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-black text-slate-400 mb-3 uppercase tracking-widest">Program Seçimi</label>
              <select className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 focus:ring-4 focus:ring-purple-100 focus:border-purple-500 outline-none transition-all font-bold text-purple-950 appearance-none">
                <option>Seçiniz...</option>
                <option>Büyüyünce Ne Olacaksın? (BNO)</option>
                <option>NLP & Kişisel Gelişim</option>
                <option>Enneagram Analizi</option>
                <option>Drama Atölyeleri</option>
                <option>Kurumsal Eğitimler</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-black text-slate-400 mb-3 uppercase tracking-widest">Mesajınız</label>
              <textarea 
                rows={4} 
                className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 focus:ring-4 focus:ring-purple-100 focus:border-purple-500 outline-none transition-all font-bold text-purple-950"
                placeholder="Nasıl yardımcı olabiliriz?"
              ></textarea>
            </div>

            <button type="submit" className="w-full bg-purple-950 text-white font-black py-6 rounded-2xl hover:bg-orange-500 transition-all shadow-2xl shadow-purple-950/20 uppercase tracking-widest active:scale-95">
              Randevu Talebi Gönder
            </button>
            <p className="text-[9px] text-center text-slate-400 font-bold uppercase tracking-[0.3em]">KVKK AYDINLATMA METNİNİ KABUL ETMİŞ OLURSUNUZ.</p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
