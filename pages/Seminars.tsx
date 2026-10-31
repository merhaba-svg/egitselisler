
import React from 'react';
import { Link } from 'react-router-dom';

const Seminars: React.FC = () => {
  const events = [
    {
      title: 'Kariyer Farkındalığı ve Yeni Nesil Meslekler',
      date: '15 Haziran 2024',
      type: 'Seminer',
      audience: 'Öğrenciler & Veliler',
      desc: 'Yapay zeka çağında hangi yetkinlikler ön plana çıkacak? Geleceğin dünyasında yerinizi nasıl alırsınız?',
      icon: '🎤'
    },
    {
      title: 'NLP ile Etkili Ebeveynlik Atölyesi',
      date: '22 Haziran 2024',
      type: 'Workshop',
      audience: 'Veliler',
      desc: 'Çocuğunuzla çatışmak yerine uzlaşmayı sağlayan pratik dil kalıpları ve iletişim teknikleri.',
      icon: '🧩'
    },
    {
      title: 'Sınav Kaygısını Yönetme ve Odaklanma',
      date: '29 Haziran 2024',
      type: 'Workshop',
      audience: 'Öğrenciler',
      desc: 'Zihinsel çapa teknikleri ve nefes egzersizleri ile sınav anında maksimum performans.',
      icon: '⚡'
    }
  ];

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative py-24 bg-purple-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&q=80&w=1920" className="w-full h-full object-cover" alt="Seminar Hall" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <span className="inline-block bg-orange-500 text-[10px] font-bold uppercase tracking-[0.2em] px-4 py-1.5 rounded-full mb-6">Etkinlikler & Atölyeler</span>
          <h1 className="text-4xl md:text-6xl font-black mb-6">İlham Veren <span className="text-yellow-400">Buluşmalar</span></h1>
          <p className="text-xl text-purple-100 max-w-2xl mx-auto font-light">
            Bilgiyi deneyime, farkındalığı eyleme dönüştüren interaktif seminer ve workshop programlarımızla tanışın.
          </p>
        </div>
      </section>

      {/* Featured Workshop: Oku • Düşün • Konuş */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
        <div className="bg-gradient-to-br from-purple-950 via-brand-purple to-orange-900 rounded-[2.5rem] p-8 sm:p-12 text-white shadow-2xl border-2 border-amber-400/30 overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-black uppercase tracking-widest border border-amber-400/30">
                <span>📚 Öne Çıkan Yeni Workshop Programı</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white">
                Oku <span className="text-orange-400">•</span> Düşün <span className="text-amber-400">•</span> Konuş
              </h2>
              <p className="text-lg font-bold text-amber-200">
                Ortaokul ve Lise Öğrencileri İçin Kitap & Fikir Kulübü
              </p>
              <p className="text-sm sm:text-base text-purple-100/90 leading-relaxed max-w-2xl">
                Gençlerimizin düzenli okuma alışkanlığı kazanmalarını, karakterleri ve fikirleri sorgulamalarını, topluluk önünde rahatça konuşabilmelerini sağlayan 3 aylık interaktif kulüp programı.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {['6.–8. Sınıf Ortaokul Grubu', '9.–12. Sınıf Lise Grubu', 'Okuma Pasaportu', 'Genç Moderatör'].map((tag, i) => (
                  <span key={i} className="px-3 py-1 rounded-xl bg-white/10 text-white text-xs font-bold border border-white/15">
                    ✓ {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center space-y-4">
              <Link
                to="/oku-dusun-konus"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-purple-950 font-black text-sm uppercase tracking-wider transition-all shadow-xl shadow-orange-500/20 text-center"
              >
                Kulüp Sayfasını İncele →
              </Link>
              <Link
                to="/oku-dusun-konus#on-kayit"
                className="text-xs font-bold text-amber-300 hover:text-white underline underline-offset-4"
              >
                Hemen Ön Kayıt Oluştur
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-purple-950">Yaklaşan Etkinlikler</h2>
            <p className="text-slate-600 mt-2">Takviminize eklemeyi unutmayın!</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {events.map((event, idx) => (
            <div key={idx} className="bg-white rounded-3xl border border-purple-50 shadow-sm hover:shadow-xl transition-all overflow-hidden group">
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className="text-4xl">{event.icon}</div>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    event.type === 'Seminer' ? 'bg-blue-100 text-blue-600' : 'bg-orange-100 text-orange-600'
                  }`}>
                    {event.type}
                  </span>
                </div>
                <h3 className="text-xl font-medium text-purple-900 mb-2 group-hover:text-purple-600 transition-colors">{event.title}</h3>
                <div className="flex items-center text-sm text-slate-400 mb-4 font-medium uppercase tracking-widest">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  {event.date}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">{event.desc}</p>
                <div className="text-xs font-medium text-purple-900 bg-purple-50 inline-block px-3 py-1 rounded-lg mb-8">
                  Hedef Kitle: {event.audience}
                </div>
                <Link to="/iletisim" className="block w-full text-center py-3 bg-purple-600 text-white rounded-xl font-medium hover:bg-purple-700 transition-colors shadow-lg shadow-purple-100">
                  Kayıt Ol / Bilgi Al
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Institutional Requests */}
      <section className="bg-orange-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800" className="rounded-3xl shadow-2xl" alt="Corporate Workshop" />
              <div className="absolute -bottom-6 -right-6 bg-white p-8 rounded-2xl shadow-xl border border-orange-100 max-w-[240px]">
                <p className="text-orange-600 font-black text-3xl">500+</p>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-2">Gerçekleştirilen Kurumsal Etkinlik</p>
              </div>
            </div>
            <div>
              <span className="text-orange-600 font-bold uppercase tracking-widest text-sm">Kurumsal & Okullar İçin</span>
              <h2 className="text-3xl md:text-4xl font-bold text-purple-950 mt-4 mb-6 leading-tight">Kurumunuza Özel <span className="text-purple-600">İçerikler</span></h2>
              <p className="text-slate-600 leading-relaxed mb-8">
                Okullar, dernekler ve şirketler için ihtiyaca yönelik özel seminerler tasarlıyoruz. Kariyer günlerinden motivasyon konuşmalarına, ekip ruhu atölyelerinden NLP temelli yetkinlik eğitimlerine kadar yanınızdayız.
              </p>
              <div className="space-y-4 mb-10">
                {['Okul Kariyer Günleri', 'Öğretmenler İçin NLP Atölyeleri', 'Kurumsal İletişim & Motivasyon', 'Veli Seminer Dizileri'].map((item, i) => (
                  <div key={i} className="flex items-center">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                    <span className="text-purple-900 font-semibold">{item}</span>
                  </div>
                ))}
              </div>
              <Link to="/iletisim" className="bg-purple-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-purple-700 transition-all inline-block shadow-xl">
                Kurumsal Teklif Alın
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Past Events / Gallery Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-purple-950 mb-4">Akademiden Kareler</h2>
        <p className="text-slate-600 mb-12">Birlikte büyüdüğümüz, öğrendiğimiz ve dönüştüğümüz anlar.</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=400',
            'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=400',
            'https://images.unsplash.com/photo-1475721027187-402ad2989a3b?auto=format&fit=crop&q=80&w=400',
            'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&q=80&w=400'
          ].map((img, i) => (
            <div key={i} className="aspect-square rounded-2xl overflow-hidden shadow-md">
              <img src={img} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" alt="Academy Moment" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Seminars;
