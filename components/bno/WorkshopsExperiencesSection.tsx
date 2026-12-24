import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, Compass, Users, Clock, Award, 
  ArrowRight, X, Calendar, MapPin, Check, 
  BookOpen, ShieldCheck, Theater, Zap, HelpCircle
} from 'lucide-react';
import FixokuLogo from '../FixokuLogo';

export interface WorkshopItem {
  id: string;
  title: string;
  subtitle: string;
  desc: string;
  targetGroup: string;
  format: 'Çevrim İçi' | 'Yüz Yüze' | 'Hibrit';
  status: string;
  statusBadgeColor: string;
  icon: React.ComponentType<{ className?: string }>;
  accentColor: string;
  outcomes: string[];
  syllabus: { step: string; detail: string }[];
  isFixokuPartner?: boolean;
}

const WORKSHOPS: WorkshopItem[] = [
  {
    id: 'meslek-kesif-atolyesi',
    title: 'Büyüyünce Ne Olacaksın? – Meslek Keşif Atölyesi',
    subtitle: 'İçsel potansiyeli, mizaç dinamiklerini ve yeni nesil meslek alanlarını keşif kampı',
    desc: 'Öğrencilerin ilgi alanlarını, güçlü yönlerini ve farklı meslek seçeneklerini interaktif grup çalışmaları ve envanter analizleriyle keşfettiği çevrim içi grup çalışması.',
    targetGroup: '8 – 12. Sınıf Öğrencileri (13–18 Yaş)',
    format: 'Çevrim İçi',
    status: 'Program yakında duyurulacak / Ön Talep Açık',
    statusBadgeColor: 'bg-purple-100 text-brand-purple border-purple-200',
    icon: Compass,
    accentColor: 'text-brand-purple',
    outcomes: [
      'Bireysel karakter geometrisi ve mizaç farkındalığı',
      'Yetenek ve ilgi alanlarının somut meslek disiplinleriyle eşleşmesi',
      'Öğrencinin kendi güçlü yönlerine güven duyması',
      'Geleceğin kariyer haritasında ilk kişisel hedefleri belirleme'
    ],
    syllabus: [
      { step: 'Modül 1', detail: 'Ben Kimim? Kişisel Mizaç & Karakter Geometrisi Envanteri' },
      { step: 'Modül 2', detail: 'Meslekler Dünyası: Disiplinlerarası Kariyer Alanlarını Haritalama' },
      { step: 'Modül 3', detail: 'Vaka Analizi: Hangi Problem Beni Heyecanlandırıyor?' },
      { step: 'Modül 4', detail: 'Bireysel Kariyer Keşif Raporu & Sonuç Değerlendirmesi' }
    ]
  },
  {
    id: 'bir-gun-bir-meslek',
    title: 'Bir Gün Bir Meslek',
    subtitle: 'Farklı sektörlerden profesyonellerle canlı buluşmalar ve gerçek iş hayatı simülasyonları',
    desc: 'Farklı meslekleri, çalışma biçimlerini ve gerçek hayattaki uygulamalarını tanıtan deneyim odaklı buluşmalar.',
    targetGroup: '9 – 12. Sınıf Öğrencileri',
    format: 'Hibrit',
    status: 'Program yakında duyurulacak',
    statusBadgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    icon: Users,
    accentColor: 'text-amber-600',
    outcomes: [
      'Mesleklerin parıltılı tarafları kadar zorlu rutinlerini de gerçekçi öğrenme',
      'Farklı sektör liderleriyle canlı soru-cevap yapma fırsatı',
      'Üniversite bölüm tercihi öncesi saha gerçeklerini görme',
      'Network ve profesyonel vizyon kazanımı'
    ],
    syllabus: [
      { step: '1. Aşama', detail: 'Meslek Alanı Tanıtımı & Konuk Uzmanla Soru-Cevap Seansı' },
      { step: '2. Aşama', detail: 'Gerçek Hayat Vaka Simülasyonu (Ör. Bir mimari tasarım veya kodlama problemi)' },
      { step: '3. Aşama', detail: 'Grup Müzakeresi & Çözüm Sunumu' }
    ]
  },
  {
    id: 'kendini-ifade-atolyesi',
    title: 'Kendini İfade Atölyesi',
    subtitle: 'Hitabet, yaratıcı drama, sunum teknikleri ve özgüven geliştirme programı',
    desc: 'İletişim, kendini anlatma, sunum ve özgüven becerilerini geliştirmeye yönelik çalışmalar.',
    targetGroup: '7 – 11. Sınıf Öğrencileri',
    format: 'Yüz Yüze',
    status: 'Program yakında duyurulacak',
    statusBadgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
    icon: Theater,
    accentColor: 'text-rose-600',
    outcomes: [
      'Topluluk önünde konuşurken heyecanı yönetebilme',
      'Etkili beden dili, ses tonu ve göz teması kullanımı',
      'Akademik mülakat, niyet mektubu ve sunumlarda kendini net ifade etme',
      'Yaratıcı drama egzersizleriyle özgüven inşası'
    ],
    syllabus: [
      { step: 'Bölüm 1', detail: 'Nefes, Ses ve Beden Farkındalığı (Heyecan Yönetimi)' },
      { step: 'Bölüm 2', detail: 'Hikâye Anlatıcılığı (Storytelling): Kendimi 2 Dakikada Nasıl Anlatırım?' },
      { step: 'Bölüm 3', detail: 'Münazara ve Doğaçlama Diyalog Egzersizleri' },
      { step: 'Bölüm 4', detail: 'Kamera Önü / Sahne Sunumu ve Geri Bildirim Seansı' }
    ]
  },
  {
    id: 'zaman-yonetimi-verimli-ogrenme',
    title: 'Zaman Yönetimi ve Verimli Öğrenme',
    subtitle: 'Ertelemeyi yenme, odaklanma ritmi ve Fixoku yapay zekâ entegre çalışma alışkanlıkları',
    desc: 'Planlama, önceliklendirme, dikkat, odaklanma ve etkili ders çalışma alışkanlıkları.',
    targetGroup: 'LGS ve YKS Adayları (8 ve 11–12. Sınıf)',
    format: 'Çevrim İçi',
    status: 'Kayıtlar Açık / Ön Talep Alınıyor',
    statusBadgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    icon: Zap,
    accentColor: 'text-brand-orange',
    isFixokuPartner: true,
    outcomes: [
      'Günde saatlerce masada kalmak yerine verimli blok çalışma modeli',
      'Pomodoro tekniği, kişisel soru kotaları ve eksik konu takibi',
      'Fixoku yapay zekâ desteğiyle sınavlarda süre yetmeme problemini çözme',
      'Sosyal medya ve ekran dikkat dağıtıcılarını kontrol altına alma'
    ],
    syllabus: [
      { step: 'Adım 1', detail: 'Zaman Analizi: Günlük 24 Saatim Nereye Gidiyor?' },
      { step: 'Adım 2', detail: 'Eisenhower Öncelik Matrisi & Haftalık Çalışma Takvimi Kurma' },
      { step: 'Adım 3', detail: 'Fixoku Odaklanma Modeli: Hızlı Okuma & Anlama Pratikleri' },
      { step: 'Adım 4', detail: 'Sınav Denemelerinde Turlama Tekniği & Süre Yönetimi' }
    ]
  },
  {
    id: 'portfolyo-ve-kisisel-proje',
    title: 'Portfolyo ve Kişisel Proje Atölyesi',
    subtitle: 'Sosyal sorumluluk, bilimsel araştırma veya sanatsal projelerle fark yaratan profil inşası',
    desc: 'Öğrencilerin ilgi alanlarına uygun sosyal sorumluluk, araştırma, sanat ve kişisel gelişim projeleri planlaması.',
    targetGroup: '9 – 11. Sınıf Öğrencileri',
    format: 'Çevrim İçi',
    status: 'Program yakında duyurulacak / Ön Görüşme ile',
    statusBadgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    icon: Award,
    accentColor: 'text-indigo-600',
    outcomes: [
      'Kişisel tutkuları somut bir toplumsal fayda veya araştırma projesine dönüştürme',
      'Proje yönetimi, bütçe ve ekip koordinasyonu deneyimi',
      'Yurt dışı üniversite başvurularında öne çıkan nitelikli portfolyo kanıtları',
      'Özgün proje sunumu ve akademik belgelendirme disiplini'
    ],
    syllabus: [
      { step: 'Modül 1', detail: 'Proje Fikri Geliştirme: Çevremde Neyi Değiştirmek İstiyorum?' },
      { step: 'Modül 2', detail: 'Paydaşlar, Kaynak Planı ve Zaman Çizelgesi Tasarımı' },
      { step: 'Modül 3', detail: 'Uygulama ve Belgeleme (Fotoğraf, Veri, Raporlama)' },
      { step: 'Modül 4', detail: 'Portfolyo Tasarımı & Niyet Mektubu Entegrasyonu' }
    ]
  }
];

interface WorkshopsExperiencesSectionProps {
  onOpenConsultation: (workshopTitle?: string) => void;
}

export const WorkshopsExperiencesSection: React.FC<WorkshopsExperiencesSectionProps> = ({ onOpenConsultation }) => {
  const [selectedWorkshop, setSelectedWorkshop] = useState<WorkshopItem | null>(null);

  return (
    <section id="bno-atolyeleri" className="py-20 md:py-24 bg-white border-b border-slate-100 scroll-mt-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Bölüm Başlığı */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 text-brand-purple text-xs font-black uppercase tracking-wider border border-purple-200">
            <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
            <span>BNO Atölyeler ve Deneyimler</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            Sadece Düşünme, <br />
            <span className="text-brand-purple underline decoration-purple-300">Deneyimle!</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
            Bazen hangi alana ilgi duyduğunu anlamanın en iyi yolu, o alanı deneyimlemektir. BNO atölyeleriyle yeni beceriler keşfet, farklı meslekleri tanı ve geleceğin için yeni bakış açıları kazan.
          </p>
        </div>

        {/* Atölye Kartları Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {WORKSHOPS.map((workshop) => {
            const IconComp = workshop.icon;
            return (
              <div
                key={workshop.id}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-2xs hover:shadow-xl hover:border-brand-purple/40 transition-all duration-300 flex flex-col justify-between group text-left relative"
              >
                <div className="space-y-4">
                  
                  {/* Rozetler & Format */}
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md border ${workshop.statusBadgeColor}`}>
                      {workshop.format}
                    </span>

                    <span className="text-[10px] font-bold text-slate-500 bg-slate-50 px-2.5 py-1 rounded-md border border-slate-100">
                      {workshop.targetGroup.split('(')[0].trim()}
                    </span>
                  </div>

                  {/* İkon & Başlık */}
                  <div className="flex items-start gap-3.5 pt-1">
                    <div className="w-12 h-12 rounded-2xl bg-purple-50 group-hover:bg-purple-100 flex items-center justify-center shrink-0 transition-colors">
                      <IconComp className={`w-6 h-6 ${workshop.accentColor}`} />
                    </div>
                    <div>
                      <h3 className="text-lg font-black text-slate-900 group-hover:text-brand-purple transition-colors leading-snug">
                        {workshop.title}
                      </h3>
                      <p className="text-xs text-brand-orange font-bold mt-0.5">
                        {workshop.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Açıklama */}
                  <p className="text-xs text-slate-600 font-medium leading-relaxed">
                    {workshop.desc}
                  </p>

                  {/* Fixoku Partner Vurgusu (gerekliyse) */}
                  {workshop.isFixokuPartner && (
                    <div className="p-3 rounded-2xl bg-orange-50/70 border border-orange-100 flex items-center justify-between">
                      <span className="text-[11px] font-bold text-amber-950">
                        Anlayarak Hızlı Okuma Desteği
                      </span>
                      <div className="h-5 flex items-center">
                        <FixokuLogo size="sm" showSubtitle={false} />
                      </div>
                    </div>
                  )}

                  {/* Durum Bildirimi */}
                  <div className="pt-2 text-[11px] font-semibold text-slate-500 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{workshop.status}</span>
                  </div>
                </div>

                {/* Alt Aksiyon Butonu */}
                <div className="pt-6 mt-6 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setSelectedWorkshop(workshop)}
                    className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-brand-purple text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm group-hover:shadow-md"
                  >
                    <span>Detayları İncele</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
          <Link to="/programlar/bno/drama-atolyeleri"
            className="group flex flex-col justify-between rounded-3xl border border-pink-200 bg-white p-6 text-left shadow-2xs transition-all hover:border-pink-400 hover:shadow-xl sm:p-7">
            <div className="space-y-4">
              <span className="inline-block rounded-md border border-pink-200 bg-pink-50 px-2.5 py-1 text-[10px] font-black uppercase tracking-wider text-pink-700">
                Atölye
              </span>
              <div className="flex items-center gap-3.5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-pink-50 text-pink-600">
                  <Theater className="h-6 w-6" />
                </span>
                <h3 className="text-lg font-black text-slate-900 group-hover:text-brand-purple">Meslek Sahnesi (Drama)</h3>
              </div>
              <p className="text-xs font-medium leading-relaxed text-slate-600">
                Rol yaparak meslekleri ve sosyal becerileri sahnede canlandırma atölyesi.
              </p>
            </div>
            <span className="mt-6 flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-xs font-bold uppercase text-white group-hover:bg-brand-purple">
              Detayları İncele <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>

        {/* Şeffaf Kurumsal Not */}
        <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 text-xs text-slate-600 font-medium flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-purple-100 text-brand-purple flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <span>
              <strong>Şeffaf Bilgilendirme:</strong> Atölyeler dönemlik kontenjanlarla açılmaktadır. Kesinleşen tarih ve takvim bilgileri ön talep bırakan veli ve öğrencilerimize öncelikli olarak duyurulur.
            </span>
          </div>

          <button
            type="button"
            onClick={() => onOpenConsultation('BNO Atölye Ön Talebi')}
            className="px-5 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 font-bold text-xs uppercase tracking-wider transition whitespace-nowrap cursor-pointer shadow-xs shrink-0"
          >
            Ön Talep Formu
          </button>
        </div>

      </div>

      {/* --- ATÖLYE DETAY MODALI --- */}
      {selectedWorkshop && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full border border-slate-200 shadow-2xl my-auto max-h-[92vh] flex flex-col overflow-hidden text-left animate-in fade-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-purple-950 to-slate-900 text-white p-6 sm:p-8 relative shrink-0">
              <button
                type="button"
                onClick={() => setSelectedWorkshop(null)}
                className="absolute right-5 top-5 p-2 text-slate-300 hover:text-white rounded-xl bg-white/10 hover:bg-white/20 transition cursor-pointer"
                title="Kapat"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-brand-orange text-[10px] font-black uppercase tracking-wider border border-white/10">
                  {selectedWorkshop.format} Atölye
                </span>
                <span className="text-xs text-purple-200 font-medium">BNO Deneyim Programı</span>
              </div>

              <h3 className="text-2xl font-black text-white tracking-tight">
                {selectedWorkshop.title}
              </h3>
              <p className="text-xs sm:text-sm text-purple-200 font-medium mt-1">
                {selectedWorkshop.subtitle}
              </p>
            </div>

            {/* Modal İçeriği */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1 text-left">
              
              {/* Künye Bilgileri */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs">
                <div>
                  <span className="text-[10px] uppercase font-black text-slate-400 block">Hedef Grup</span>
                  <strong className="text-slate-900">{selectedWorkshop.targetGroup}</strong>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-black text-slate-400 block">Uygulama Şekli</span>
                  <strong className="text-slate-900">{selectedWorkshop.format} Seanslar</strong>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-black text-slate-400 block">Kayıt Durumu</span>
                  <strong className="text-brand-purple">{selectedWorkshop.status}</strong>
                </div>
              </div>

              {/* Açıklama */}
              <div className="space-y-1.5">
                <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">Atölye Amacı</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">
                  {selectedWorkshop.desc}
                </p>
              </div>

              {/* Kazanımlar */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">Öğrenci Neler Kazanır?</h4>
                <div className="space-y-2">
                  {selectedWorkshop.outcomes.map((out, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 font-medium">
                      <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 stroke-[2.5]" />
                      </div>
                      <span>{out}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Müfredat / Akış */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">Atölye Akış Planı</h4>
                <div className="space-y-2">
                  {selectedWorkshop.syllabus.map((s, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-purple-50/60 border border-purple-100 text-xs flex items-start gap-2.5">
                      <span className="px-2 py-0.5 rounded-md bg-purple-200 text-purple-900 text-[10px] font-black shrink-0">
                        {s.step}
                      </span>
                      <span className="font-semibold text-slate-800">{s.detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Şeffaflık Notu */}
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 leading-relaxed font-medium">
                <strong>Bilgilendirme:</strong> Bu atölye için henüz kesinleşmiş takvim ve eğitmen kadrosu ilan edilmemiştir. Ön kayıt talebi bırakarak kontenjanlar açıldığında ilk haberdar olanlar arasında yer alabilirsiniz.
              </div>

            </div>

            {/* Modal Footer */}
            <div className="bg-slate-50 p-4 sm:p-5 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
              <span className="text-xs text-slate-500 font-medium">
                Eğitsel İşler Akademisi • BNO Atölyeleri
              </span>

              <div className="flex items-center gap-2.5 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setSelectedWorkshop(null)}
                  className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold cursor-pointer transition"
                >
                  Kapat
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedWorkshop.title;
                    setSelectedWorkshop(null);
                    onOpenConsultation(title);
                  }}
                  className="flex-1 sm:flex-initial px-5 py-2.5 rounded-xl bg-brand-purple hover:bg-purple-800 text-white text-xs font-black uppercase tracking-wider cursor-pointer shadow-md transition flex items-center justify-center gap-1.5"
                >
                  <span>Ön Bilgi & Kayıt Bildirimi Al</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};

export default WorkshopsExperiencesSection;
