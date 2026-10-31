
import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-purple-950 text-purple-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="col-span-1 md:col-span-1">
             <Link to="/" className="inline-block mb-6 bg-white px-3 py-2 rounded-2xl shadow-xs">
                <Logo className="h-9 md:h-10" />
             </Link>
             <p className="text-sm leading-relaxed mb-4 text-purple-300 pr-4">
                Geleceğin dünyasında fark yaratmak isteyen bireyler ve kurumlar için bilinçli gelişim yolculukları tasarlıyoruz.
             </p>
          </div>
          
          <div>
            <h4 className="text-orange-400 font-semibold mb-4 text-sm uppercase tracking-wider">Hızlı Erişim</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-yellow-400">Anasayfa</Link></li>
              <li><Link to="/bno" className="hover:text-yellow-400 font-semibold text-yellow-300">BNO (Büyüyünce Ne Olacaksın?)</Link></li>
              <li className="pl-3 border-l border-purple-800"><Link to="/hizli-okuma-fixoku" className="hover:text-yellow-400 text-orange-300">↳ Hızlı Okuma & Fixoku</Link></li>
              <li className="pl-3 border-l border-purple-800"><Link to="/bilim-steam" className="hover:text-yellow-400 text-amber-300">↳ Bilim & STEAM</Link></li>
              <li className="pl-3 border-l border-purple-800"><Link to="/yurt-disi-egitim" className="hover:text-yellow-400 text-purple-300">↳ Yurt Dışı Eğitim</Link></li>
              <li><Link to="/oku-dusun-konus" className="hover:text-yellow-400 text-yellow-300 font-bold">✨ Oku • Düşün • Konuş</Link></li>
              <li><Link to="/is-ortaklarimiz" className="hover:text-yellow-400 font-semibold text-orange-300">🤝 İş Ortaklarımız & Partnerlerimiz</Link></li>
              <li><Link to="/seminerler" className="hover:text-yellow-400">Seminerler & Workshoplar</Link></li>
              <li><Link to="/blog" className="hover:text-yellow-400">BLOG YAZILARI</Link></li>
              <li><Link to="/iletisim" className="hover:text-yellow-400">İletişim</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-orange-400 font-semibold mb-4 text-sm uppercase tracking-wider">BNO & Hizmetlerimiz</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/bno" className="hover:text-yellow-400 font-semibold text-yellow-300">BNO Kariyer & Gelişim</Link></li>
              <li><Link to="/hizli-okuma-fixoku" className="hover:text-yellow-400 text-orange-300">Eğitsel İşler × Fixoku</Link></li>
              <li><Link to="/bilim-steam" className="hover:text-yellow-400 text-amber-300">Eğitsel İşler × Nutty Scientists</Link></li>
              <li><Link to="/yurt-disi-egitim" className="hover:text-yellow-400 text-purple-300 font-semibold">Yurt Dışı Eğitim & Danışmanlık</Link></li>
              <li><Link to="/programlar/bno/kariyer-atlasi" className="hover:text-yellow-400">Kariyer Atlası</Link></li>
              <li><Link to="/crm" className="hover:text-yellow-400">Öğrenci Takip Sistemi (Admin)</Link></li>
              <li><Link to="/aday-crm" className="hover:text-yellow-400">Aday / Görüşme CRM</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-orange-400 font-semibold mb-4 text-sm uppercase tracking-wider">İletişim</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center">
                <svg className="w-4 h-4 mr-2 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                bilgi@egitselisler.com
              </li>
              <li className="flex items-center">
                 <svg className="w-4 h-4 mr-2 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                 İstanbul, Türkiye
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-purple-900 text-center text-xs text-purple-400">
          <p>&copy; {new Date().getFullYear()} Eğitsel İşler Akademisi. Tüm Hakları Saklıdır.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
