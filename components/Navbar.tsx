import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import Logo from './Logo';
import './Navbar.css';

const bnoLinks = [
  { label: 'BNO Programı', path: '/bno' },
  { label: 'Yol Haritam', path: '/bno/yol-haritam' },
  { label: 'Uluslararası Programlar', path: '/bno/uluslararasi-programlar' },
  { label: 'Portfolyo Rehberi', path: '/bno/portfolyo-rehberi' },
  { label: 'Aile Rehberi', path: '/bno/aile-rehberi' },
  { label: 'Meslek ve Yönelim Testi', path: '/bno/meslek-ve-yonelim-testi' },
];

const workshopLinks = [
  { label: 'BNO Atölyeleri', path: '/atolyeler-ve-workshop#bno-atolyeleri' },
  { label: 'Bir Gün Bir Meslek', path: '/atolyeler-ve-workshop#bir-gun-bir-meslek' },
  { label: 'Drama Atölyeleri', path: '/programlar/bno/drama-atolyeleri' },
  { label: 'Oku • Düşün • Konuş', path: '/oku-dusun-konus' },
  { label: 'Tüm Atölyeler', path: '/atolyeler-ve-workshop' },
];

const Navbar: React.FC = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [submenu, setSubmenu] = useState<'bno' | 'workshops' | null>(null);
  const [activeStudent, setActiveStudent] = useState(false);

  useEffect(() => {
    setOpen(false);
    setSubmenu(null);
    setActiveStudent(Boolean(sessionStorage.getItem('yuka_active_student')));
  }, [location]);

  const logout = () => {
    sessionStorage.removeItem('yuka_active_student');
    setActiveStudent(false);
    setOpen(false);
  };

  return (
    <nav className="site-nav" aria-label="Ana menü">
      <div className="site-nav-inner">
        <Link to="/" className="site-nav-logo" aria-label="Eğitsel İşler Akademisi ana sayfa"><Logo /></Link>
        <div className="site-nav-desktop">
          <div className="site-nav-group">
            <Link to="/bno" className="site-nav-item">BNO Programı</Link>
            <button type="button" className="site-nav-dropdown-toggle" aria-label="BNO alt menüsünü aç" aria-expanded={submenu === 'bno'} onClick={() => setSubmenu(submenu === 'bno' ? null : 'bno')}><ChevronDown size={15} /></button>
            <div className={`site-nav-dropdown ${submenu === 'bno' ? 'is-open' : ''}`}>
              {bnoLinks.map(item => <Link to={item.path} key={item.path}>{item.label}<ArrowUpRight size={15} /></Link>)}
            </div>
          </div>
          <div className="site-nav-group">
            <Link to="/atolyeler-ve-workshop" className="site-nav-item">Atölyeler</Link>
            <button type="button" className="site-nav-dropdown-toggle" aria-label="Atölyeler alt menüsünü aç" aria-expanded={submenu === 'workshops'} onClick={() => setSubmenu(submenu === 'workshops' ? null : 'workshops')}><ChevronDown size={15} /></button>
            <div className={`site-nav-dropdown ${submenu === 'workshops' ? 'is-open' : ''}`}>
              {workshopLinks.map(item => <Link to={item.path} key={item.path}>{item.label}<ArrowUpRight size={15} /></Link>)}
            </div>
          </div>
          <Link to="/blog" className="site-nav-item">Blog</Link>
          <Link to="/iletisim" className="site-nav-item">İletişim</Link>
        </div>
        <div className="site-nav-account">
          {activeStudent ? <><Link className="site-nav-login" to="/ogrenci-portali">Panelim</Link><button className="site-nav-logout" type="button" onClick={logout}>Çıkış</button></> : <Link className="site-nav-login" to="/bno-basari-akademisi?login=true">Giriş Yap <ArrowUpRight size={15} /></Link>}
        </div>
        <button type="button" className="site-nav-mobile-toggle" aria-label={open ? 'Menüyü kapat' : 'Menüyü aç'} aria-expanded={open} aria-controls="site-mobile-menu" onClick={() => setOpen(!open)}>{open ? <X size={26} /> : <Menu size={26} />}</button>
      </div>
      {open && <div id="site-mobile-menu" className="site-nav-mobile">
        <Link to="/bno" className="site-nav-mobile-primary">BNO Programı</Link>
        <button type="button" aria-expanded={submenu === 'bno'} onClick={() => setSubmenu(submenu === 'bno' ? null : 'bno')}>BNO alt sayfaları <ChevronDown size={16} /></button>
        {submenu === 'bno' && <div className="site-nav-mobile-sub">{bnoLinks.slice(1).map(item => <Link to={item.path} key={item.path}>{item.label}</Link>)}</div>}
        <Link to="/atolyeler-ve-workshop" className="site-nav-mobile-primary">Atölyeler</Link>
        <button type="button" aria-expanded={submenu === 'workshops'} onClick={() => setSubmenu(submenu === 'workshops' ? null : 'workshops')}>Atölye alt sayfaları <ChevronDown size={16} /></button>
        {submenu === 'workshops' && <div className="site-nav-mobile-sub">{workshopLinks.slice(0, -1).map(item => <Link to={item.path} key={item.path}>{item.label}</Link>)}</div>}
        <Link to="/blog" className="site-nav-mobile-primary">Blog</Link>
        <Link to="/iletisim" className="site-nav-mobile-primary">İletişim</Link>
        {activeStudent ? <><Link to="/ogrenci-portali" className="site-nav-mobile-primary">Panelim</Link><button type="button" onClick={logout}>Çıkış</button></> : <Link className="site-nav-login" to="/bno-basari-akademisi?login=true">Giriş Yap <ArrowUpRight size={15} /></Link>}
      </div>}
    </nav>
  );
};

export default Navbar;
