import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import './Home.css';

// Görsel değişikliği için yalnızca bu kaynakları güncellemek yeterlidir.
const heroPhoto = 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=85';
const materialPhoto = 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&q=85';
const workshopPhoto = 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=85';

const steps = [
  { title: 'Kendini Tanı', description: 'İlgi alanlarını ve güçlü yönlerini keşfet.' },
  { title: 'Meslekleri Keşfet', description: 'Meslekleri ve eğitim seçeneklerini karşılaştır.' },
  { title: 'Hedefini Planla', description: 'Bir sonraki adımını belirle ve planını oluştur.' },
];

const workshops = [
  { title: 'Kendini İfade Atölyesi', audience: 'Ortaokul ve lise grupları', href: '/atolyeler-ve-workshop#bno-atolyeleri' },
  { title: 'Zaman Yönetimi ve Verimli Öğrenme', audience: 'LGS ve YKS hazırlık grupları', href: '/atolyeler-ve-workshop#bno-atolyeleri' },
  { title: 'Bir Gün Mimar', audience: '9–12. sınıf öğrencileri', href: '/atolyeler-ve-workshop#bir-gun-bir-meslek' },
];

const Home: React.FC = () => (
  <div className="editorial-home">
    <section className="home-hero" aria-labelledby="home-title">
      <div className="home-hero-copy">
        <p className="home-eyebrow">Eğitsel İşler Akademisi <span aria-hidden="true">/</span> BNO Programı</p>
        <h1 id="home-title">Büyüyünce ne olacaksın?</h1>
        <span className="home-accent-line" aria-hidden="true" />
        <p className="home-intro">
          İlgi alanlarını ve güçlü yönlerini keşfet. Sana uygun meslekleri ve eğitim seçeneklerini birlikte araştıralım.
        </p>
        <div className="home-actions">
          <Link className="home-primary-link" to="/bno">BNO Programını Keşfet <ArrowUpRight size={19} aria-hidden="true" /></Link>
          <Link className="home-text-link" to="/iletisim">İlk Görüşmeyi Planla <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
        <div className="home-hero-footnote"><span>01 / 03</span><span>Geleceğe kendinden başla.</span></div>
      </div>
      <div className="home-hero-visual">
        <img src={heroPhoto} alt="Birlikte çalışan öğrenciler kariyer ve eğitim seçeneklerini değerlendiriyor" fetchPriority="high" />
        <span className="home-photo-caption">Merak et. Keşfet. Yolunu çiz.</span>
      </div>
    </section>

    <section className="home-section home-bno" aria-labelledby="bno-steps-title">
      <div className="home-section-heading">
        <span className="home-section-index">01 — Yaklaşımımız</span>
        <h2 id="bno-steps-title">BNO’da neler yapıyoruz?</h2>
        <p>Bir cevap vermek yerine, doğru soruları birlikte soruyoruz.</p>
        <Link className="home-inline-link" to="/bno">Programı incele <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </div>
      <figure className="home-material">
        <img src={materialPhoto} alt="BNO keşif çalışması için notlar ve çalışma materyalleri" loading="lazy" />
        <figcaption>Keşif, bir soruyla başlar.</figcaption>
      </figure>
      <div className="home-steps">
        {steps.map((step, index) => (
          <div className="home-step" key={step.title}>
            <span className="home-step-number">0{index + 1}</span>
            <div><h3>{step.title}</h3><p>{step.description}</p></div>
          </div>
        ))}
      </div>
    </section>

    <section className="home-section home-workshops" aria-labelledby="workshops-title">
      <div className="home-workshops-top">
        <div><span className="home-section-index">02 — Birlikte deneyelim</span><h2 id="workshops-title">Atölyeler</h2></div>
        <Link className="home-inline-link" to="/atolyeler-ve-workshop">Tüm atölyeleri gör <ArrowUpRight size={18} aria-hidden="true" /></Link>
      </div>
      <div className="home-workshop-layout">
        <Link className="home-featured-workshop" to="/atolyeler-ve-workshop#bno-atolyeleri">
          <div className="home-workshop-photo"><img src={workshopPhoto} alt="Öğrenciler birlikte bir atölye çalışmasına katılıyor" loading="lazy" /></div>
          <div className="home-featured-details"><div><span>Öne çıkan atölye / 8–12. sınıf öğrencileri</span><h3>BNO Meslek Keşif Atölyesi</h3><p>İlgi alanlarını, güçlü yönlerini ve farklı meslekleri birlikte keşfet.</p></div><ArrowUpRight size={25} aria-hidden="true" /></div>
        </Link>
        <div className="home-workshop-list">
          <p className="home-list-label">Diğer çalışmalar</p>
          {workshops.map((workshop, index) => (
            <Link to={workshop.href} key={workshop.title} className="home-workshop-row">
              <span className="home-step-number">0{index + 2}</span>
              <span className="home-workshop-row-text"><strong>{workshop.title}</strong><small>{workshop.audience}</small></span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </Link>
          ))}
          <p className="home-workshop-note">Atölyeler için ön başvuru ve ayrıntılar atölye sayfasında.</p>
        </div>
      </div>
    </section>

    <section className="home-closing">
      <span className="home-section-index">Birlikte başlayalım</span>
      <h2>İlk adım, bir konuşma.</h2>
      <Link to="/iletisim" className="home-inline-link">Bizimle iletişime geç <ArrowUpRight size={20} aria-hidden="true" /></Link>
    </section>
  </div>
);

export default Home;
