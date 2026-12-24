
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Program } from '../types';
import Logo from '../components/Logo';

export const programsData: Program[] = [
  {
    id: 'bno-kocluk-gelisim',
    title: 'BNO Koçluk Gelişim Programları (Lise • Global • LGS)',
    category: 'student',
    description: 'Büyüyünce Ne Olacaksın? bünyesinde sunulan 3 ana gelişim paketi: BNO Lise (9-12), BNO Global (Yurt Dışı Hazırlık) ve BNO LGS (7-8). 6 adımlı BNO modeli, 11 boyutlu karne ve veli raporuyla bütünsel koçluk.',
    whoIsItFor: '7, 8, 9, 10, 11, 12. sınıf öğrencileri ve mezunlar; hedef lise veya üniversiteye stratejik hazırlık isteyenler.',
    gains: [
      'Karakter, mizaç ve yetenek odaklı meslek & bölüm seçimi',
      'Fixoku hızlı okuma ve odaklanma entegrasyonu',
      'Haftalık birebir seans ve görev takibi',
      '11 temel boyutta BNO Öğrenci Gelişim Karnesi',
      'Aylık resmi PDF veli gelişim raporları'
    ],
    content: [
      '1. Tanı & Başlangıç Analizi (Karakter & Yetenek)',
      '2. Yol Haritası & Hedef Netleştirme',
      '3. Akademik & Sınav Stratejisi (TYT-AYT, LGS, IELTS)',
      '4. Hızlı Okuma, Anlama & Odak Gelişimi (Fixoku)',
      '5. Öz Disiplin, Erteleme & Zaman Yönetimi',
      '6. Ölçme, Karne & Veli Raporlama'
    ],
    format: 'Haftalık 40-50 dk Bireysel Seans + Hafta İçi Görev Takibi + Aylık Veli Raporu',
    outputs: [
      'Kişisel BNO Gelişim Karnesi',
      'Sınıf Bazlı Yol Haritası',
      'Haftalık Görev & Seans Günlüğü',
      'PDF Veli Değerlendirme Raporu'
    ],
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'lgs-fixoku-kocluk',
    title: 'LGS + FIXOKU Eğitim Koçluğu Programı',
    category: 'student',
    description: 'Oku. Anla. Planla. Uygula. Gelişimini Gör. 8. sınıf öğrencileri için ders anlatımı değil; öğrenme, okuma, dikkat ve sınav sürecini 6 adımla yöneten bütünsel koçluk sistemi.',
    whoIsItFor: 'LGS hazırlık sürecindeki 8. sınıf (ve 7. sınıf ön hazırlık) öğrencileri, süre ve odaklanma problemi yaşayanlar.',
    gains: [
      'Doğru çalışma alışkanlığı ve haftalık plan disiplini',
      'Fixoku ile paragraf sorularında 2x okuma ve anlama hızı',
      'Dikkat hatalarını ve süre kaybını en aza indirme',
      '4 boyutlu deneme analizi ile net artışı sağlama',
      'Kişisel LGS yol haritası ve motivasyon sürekliliği'
    ],
    content: [
      'Tanı & Analiz: Başlangıç Akademik ve Fixoku Değerlendirmesi',
      'Haftalık Bireysel Koçluk Görüşmeleri (40-50 Dk)',
      '5 Aşamalı Günlük Çalışma Bloğu & Soru Çözüm Rutini',
      '4 Hata Türü (Bilgi, Uygulama, Dikkat, Zaman) Deneme Analizi',
      'Fixoku Okuma, Anlama ve Odaklanma Egzersizleri',
      'Aylık Veli Gelişim Bülteni & Stratejik Yol Haritası'
    ],
    format: 'Haftada 1 Bireysel Seans (40-50 dk) + Hafta İçi Düzenli Takip + Ayda 1 Veli Bülteni',
    outputs: [
      'Kişisel LGS Yol Haritası',
      'Haftalık Çalışma & Soru Çözüm Çizelgesi',
      '4 Tür Hata & Net Gelişim Analiz Raporları',
      'Aylık Veli Bilgilendirme Raporu'
    ],
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'buyuyunce-ne-olacaksin',
    title: 'Büyüyünce Ne Olacaksın? (BNO)',
    category: 'student',
    description: '8-12. sınıf öğrencileri için kariyer farkındalığı ve meslek seçimi programı.',
    whoIsItFor: 'Meslek seçimi aşamasındaki 8-12. sınıf öğrencileri ve mezunlar.',
    gains: [
      'Kişisel yetenek ve ilgi alanlarının keşfi',
      'Geleceğin meslekleri hakkında güncel bilgi',
      'Doğru hedef belirleme stratejileri',
      'Akademik motivasyon artışı'
    ],
    content: [
      'Kişilik ve Yetenek Envanteri Uygulaması',
      'Meslekler Atlası ve Gelecek Projeksiyonu',
      'Karar Verme Becerileri Atölyesi',
      'Bireysel Kariyer Yol Haritası Oluşturma'
    ],
    format: '4 Hafta Sonu Seansı / Online veya Yüz Yüze Seçenekleriyle',
    outputs: [
      'Kapsamlı Kariyer Analiz Raporu',
      'Eğitim ve Meslek Yol Haritası',
      'Katılım Sertifikası'
    ],
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'drama-atolyeleri',
    title: 'Meslek Sahnesi: Drama Atölyeleri',
    category: 'student',
    description: 'Yaratıcı drama teknikleri ile meslekleri deneyimleyerek meslek seçiminde netlik kazanan interaktif gelişim programı.',
    whoIsItFor: 'Kariyer yolunda kararsızlık yaşayan ortaokul ve lise öğrencileri.',
    gains: [
      'Meslekleri rol yaparak bizzat deneyimleme',
      'Özgüven ve topluluk önünde kendini ifade etme',
      'Mülakat ve profesyonel iletişim becerileri',
      'Empati ve kriz yönetimi yetenekleri'
    ],
    content: [
      'Kariyer Kaşifleri Modülü (10-13 Yaş): Sektörel Keşif Oyunları',
      'Kariyer Stratejistleri Modülü (14-18 Yaş): Profesyonel Rol Simülasyonları',
      'Doğaçlama ile Kriz Yönetimi',
      'Meslek Sahnesi Final Performansı'
    ],
    format: 'Yaş gruplarına özel 6 Hafta / Cumartesi Atölyeleri',
    outputs: ['Yaratıcı Drama & Kariyer Farkındalık Sertifikası', 'Kişisel Yetkinlik Gözlem Raporu'],
    image: 'https://images.unsplash.com/photo-1503091900741-99bc43f6c34c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'nlp-temelli-liderlik',
    title: 'NLP Temelli Liderlik',
    category: 'personal',
    description: 'Kendi hayatının lideri olmak isteyenler için nöro-linguistik programlama temelli gelişim.',
    whoIsItFor: 'Yöneticiler, girişimciler and kişisel gelişimine yatırım yapmak isteyen yetişkinler.',
    gains: [
      'Etkili iletişim ve ikna becerileri',
      'Duygu yönetimi ve özgüven gelişimi',
      'Sınırlayıcı inançların dönüştürülmesi'
    ],
    content: [
      'NLP Temel Prensipleri',
      'Uyum ve Güven İnşası',
      'Temsil Sistemleri ve Dil Kalıpları',
      'Meta-Programlar ve Motivasyon'
    ],
    format: '8 Modül / Hibrit Eğitim',
    outputs: ['NLP Uygulayıcı Belgesi', 'Kişisel Liderlik Planı'],
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'nlp-ozguven-ve-iletisim',
    title: 'NLP Temelli Özgüven ve İletişim',
    category: 'personal',
    description: 'Kendini ifade etme gücünü artırmak ve sosyal ilişkilerde ustalaşmak isteyenler için özel atölye.',
    whoIsItFor: 'Sosyal kaygı yaşayanlar, kariyerinde iletişim odaklı ilerlemek isteyenler and bireyler.',
    gains: [
      'Topluluk önünde konuşma rahatlığı',
      'Hayır diyebilme ve sınır çizme becerisi',
      'Beden dili ve ses tonu hakimiyeti'
    ],
    content: [
      'Zihinsel Çapa Teknikleri ile Özgüven İnşası',
      'Etkili Dinleme ve Kalibrasyon',
      'Hipnotik Dil Kalıpları ve Etki Yaratma',
      'Çatışma Yönetimi ve Empati Kurma'
    ],
    format: '4 Hafta / Canlı İnteraktif Atölye',
    outputs: ['İletişim Yetkinlik Belgesi', 'Kişisel Gelişim Takip Formu'],
    image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'inanc-donusumu-atolyesi',
    title: 'Sınırlarını Yeniden Tanımla: İnanç Dönüşümü',
    category: 'personal',
    description: 'Sizi durduran iç sesleri susturun ve potansiyelinizi engelleyen inançları başarı odaklı düşüncelerle değiştirin.',
    whoIsItFor: 'Sürekli erteleme sorunu yaşayanlar, kendini yetersiz hissedenler and zihinsel dönüşüm isteyenler.',
    gains: [
      'Sınırlayıcı inançların fark edilmesi ve iptali',
      'Yeni ve destekleyici düşünce kalıpları inşası',
      'Eyleme geçme motivasyonunun sürekliliği'
    ],
    content: [
      'Bilinçaltı Çalışma Prensipleri',
      'Dilin Düşünce Üzerindeki Gücü',
      'Zaman Çizgisi (Timeline) ile Geçmişi Şifalandırma',
      'Gelecek Tasarımı ve Hedef Programlama'
    ],
    format: '1 Tam Gün / Yoğunlaştırılmış Deneyim Atölyesi',
    outputs: ['İnanç Dönüşümü Uygulama Rehberi', 'Günlük Motivasyon Ses Kayıtları'],
    image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'nlp-duygu-yonetimi',
    title: 'NLP ile Duygu Yönetimi ve Dayanıklılık',
    category: 'personal',
    description: 'Stresli anlarda kontrolü ele almayı ve duygusal dayanıklılığı (resilience) artırmayı hedefleyen program.',
    whoIsItFor: 'Yoğun iş temposunda çalışanlar, sınav sürecindeki öğrenciler and duygusal denge arayanlar.',
    gains: [
      'Anlık öfke ve kaygı kontrolü',
      'Olumlu ruh haline hızlı geçiş teknikleri',
      'Duygu yönetimi ve dayanıklılık stratejileri'
    ],
    content: [
      'Duygusal Durum Yönetimi (State Management)',
      'Çerçeveleme ve Yeniden Çerçeveleme (Reframing)',
      'Zihinsel Esneklik Egzersizleri',
      'Öz Şefkat ve Motivasyon Çapaları'
    ],
    format: '3 Hafta / Online Grup Çalışması',
    outputs: ['Duygu Günlüğü Şablonu', 'Acil Durum Zihinsel Teknikler Rehberi'],
    image: 'https://images.unsplash.com/photo-1474418397713-7ede21d49118?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'hizli-okuma',
    title: 'Hızlı Okuma ve Süper Odak',
    category: 'student',
    description: 'İlkokul ve ortaokul öğrencileri için anlayarak hızlı okuma, odaklanma ve öğrenme özgüveni programı.',
    whoIsItFor: 'Okurken çabuk sıkılan ve dikkati kolay dağılan ilkokul/ortaokul öğrencileri.',
    gains: [
      'Daha akıcı okuma ve güçlü anlama',
      'Uzun odak süreleri',
      'Sınav zamanı yönetimi',
      'Kitap okuma sevgisi'
    ],
    content: [
      'Göz Takibi ve Kas Eğitimi',
      'Odaklanma Egzersizleri',
      'Anlama Becerisi Geliştirme',
      'Dikkat Yönetimi Teknikleri'
    ],
    format: '4 Hafta / Birebir veya Grup Koçluğu',
    outputs: ['Başlangıç-Okuma Analizi', 'Haftalık Ev Egzersizleri', 'Gelişim Raporu'],
    image: 'https://images.unsplash.com/photo-1544648151-5153556c5741?auto=format&fit=crop&q=80&w=800'
  }
];

const Programs: React.FC = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<'all' | Program['category']>('all');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const cat = params.get('cat');
    if (cat && ['student', 'personal', 'corporate', 'parent'].includes(cat)) {
      setActiveTab(cat as Program['category']);
    } else {
      setActiveTab('all');
    }
  }, [location]);

  const filteredPrograms = activeTab === 'all' 
    ? programsData 
    : programsData.filter(p => p.category === activeTab);

  const tabs = [
    { id: 'all', label: 'Tümü' },
    { id: 'student', label: 'Öğrenci Programları' },
    { id: 'personal', label: 'NLP & Kişisel Gelişim' },
    { id: 'parent', label: 'Veli Programları' },
    { id: 'corporate', label: 'Kurumsal Programlar' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <div className="flex justify-center mb-6">
          <Logo showText={false} className="h-20 w-20" />
        </div>
        <h1 className="text-4xl font-bold text-purple-950 mb-4">Eğitim Programlarımız</h1>
        <p className="text-slate-600 max-w-2xl mx-auto">NLP temelli yaklaşımlar ve bilimsel metodolojilerle tasarlanmış gelişim yolculukları.</p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-6 py-2 rounded-full text-sm font-semibold transition-all flex items-center gap-2 ${
              activeTab === tab.id 
              ? 'bg-purple-600 text-white shadow-lg shadow-purple-200' 
              : 'bg-white text-slate-600 hover:bg-purple-50 border border-purple-100'
            }`}
          >
            <Logo showText={false} className="h-4 w-4" variant={activeTab === tab.id ? 'light' : 'default'} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPrograms.map(program => (
          program.id === 'bno-kocluk-gelisim' ? (
            <Link key={program.id} to="/bno-kocluk-gelisim"
              className="flex min-h-28 items-center justify-between gap-4 rounded-2xl border border-purple-100 bg-white p-6 text-xl font-bold text-purple-900 shadow-sm transition hover:border-brand-purple hover:bg-purple-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple">
              <span>{program.title}</span>
              <span aria-hidden="true">→</span>
            </Link>
          ) : (
          <div key={program.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all flex flex-col group">
            <div className="relative overflow-hidden">
              <img src={program.image} alt={program.title} className="h-48 w-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-brand-purple/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              {(program.category === 'personal' || program.id === 'drama-atolyeleri') && (
                <span className="absolute top-4 right-4 bg-orange-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg flex items-center gap-2">
                   <Logo showText={false} className="h-3 w-3" variant="light" /> Gelişim Odaklı
                </span>
              )}
            </div>
            <div className="p-6 flex-grow flex flex-col border-t-4 border-purple-100">
              <span className="text-[10px] font-bold uppercase tracking-widest text-orange-600 mb-2 flex items-center gap-2">
                <Logo showText={false} className="h-3 w-3" />
                {tabs.find(t => t.id === program.category)?.label}
              </span>
              <h3 className="text-xl font-bold text-purple-900 mb-3 leading-tight">{program.title}</h3>
              <p className="text-slate-600 text-sm mb-6 flex-grow line-clamp-3">{program.description}</p>
              <Link 
                to={
                  program.id === 'bno-kocluk-gelisim' ? '/bno-kocluk-gelisim' :
                  program.id === 'lgs-fixoku-kocluk' ? '/programlar/lgs-fixoku-kocluk' :
                  program.id === 'buyuyunce-ne-olacaksin' ? '/bno-basari-akademisi?view=bno' : 
                  program.id === 'drama-atolyeleri' ? '/programlar/bno/drama-atolyeleri' : 
                  program.id === 'hizli-okuma' ? '/bno-basari-akademisi?view=basari' : 
                  `/programlar/${program.id}`
                }
                className="inline-flex items-center text-purple-600 font-bold hover:text-orange-600 transition-colors gap-2"
              >
                <Logo showText={false} className="h-4 w-4" />
                Detayları İncele
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </Link>
            </div>
          </div>
          )
        ))}
      </div>
    </div>
  );
};

export default Programs;
