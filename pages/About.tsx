
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-24">
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-blue-600 font-bold uppercase tracking-widest text-sm">Biz Kimiz?</span>
          <h1 className="text-4xl md:text-5xl font-bold text-blue-950 mt-4 mb-8 leading-tight">Gelişimi Bir <span className="text-blue-500">Mühendislik</span> Hassasiyetiyle Tasarlıyoruz.</h1>
          <div className="space-y-6 text-slate-600 leading-relaxed">
            <p>
              Eğitsel İşler Akademisi, sadece ders notlarını değil, bireyin yaşam yolculuğunu iyileştirmeyi hedefleyen bir vizyonla kuruldu. 
              Modern eğitim sisteminin standartları ile bireyin özgün yetenekleri arasındaki köprüyü inşa ediyoruz.
            </p>
            <p>
              NLP (Nöro-Linguistik Programlama) temelli yaklaşımımızla, zihinsel süreçleri analiz ediyor ve değişimin içeriden dışarıya doğru gerçekleşmesini sağlıyoruz. 
              Kariyer planlama, motivasyon ve iletişim odaklı programlarımızla, geleceği "belirsiz bir bekleyiş" olmaktan çıkarıp "bilinçli bir tasarım" haline dönüştürüyoruz.
            </p>
          </div>
        </div>
        <div className="relative">
          <img src="https://picsum.photos/seed/about/800/800" className="rounded-3xl shadow-2xl" alt="About Us" />
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-50 max-w-[200px]">
            <span className="text-4xl font-bold text-blue-600">10+</span>
            <p className="text-xs text-slate-500 font-semibold uppercase mt-2">Yıllık Eğitim Tecrübesi</p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 px-8 rounded-3xl border border-slate-100 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div>
            <h3 className="text-xl font-bold text-blue-900 mb-4">Misyonumuz</h3>
            <p className="text-slate-600 text-sm">Bireylerin kendi potansiyellerini fark ederek, mutlu ve başarılı bir gelecek inşa etmelerine rehberlik etmek.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-blue-900 mb-4">Vizyonumuz</h3>
            <p className="text-slate-600 text-sm">Türkiye’de NLP temelli kariyer farkındalığı ve gelişim programları denince akla gelen ilk ve en güvenilir akademi olmak.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold text-blue-900 mb-4">Değerlerimiz</h3>
            <p className="text-slate-600 text-sm">Bilimsellik, Samimiyet, Sonuç Odaklılık, Bireysel Farklılıklara Saygı.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
