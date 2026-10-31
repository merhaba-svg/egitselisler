import React, { useState } from 'react';
import { 
  FileText, 
  Printer, 
  Copy, 
  Check, 
  Share2, 
  Award, 
  TrendingUp, 
  HeartHandshake, 
  Sparkles,
  Calendar,
  UserCheck
} from 'lucide-react';
import { ExtendedCoachingStudent } from './types';

interface ReportsViewProps {
  students?: ExtendedCoachingStudent[];
  selectedStudentId: string | null;
  onSelectStudent: (id: string) => void;
}

export const ReportsView: React.FC<ReportsViewProps> = ({
  students = [],
  selectedStudentId,
  onSelectStudent
}) => {
  const safeStudents = students || [];
  const activeStudents = safeStudents.filter(s => !s.isArchived);
  const currentStudent = selectedStudentId 
    ? safeStudents.find(s => s.id === selectedStudentId) 
    : activeStudents[0];

  const [activeReportTab, setActiveReportTab] = useState<'PARENT' | 'DEVELOPMENT'>('PARENT');
  const [copied, setCopied] = useState(false);

  if (!currentStudent) {
    return (
      <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-500">
        Henüz aktif öğrenci bulunmuyor.
      </div>
    );
  }

  const sessionsCount = currentStudent.detailedSessions?.length || 0;
  const completedGoalsCount = currentStudent.detailedGoals?.filter(g => g.status === 'Tamamlandı').length || 0;
  const totalGoalsCount = currentStudent.detailedGoals?.length || 0;
  const totalSlots = currentStudent.weeklyPlanSlots?.length || 0;
  const completedSlots = currentStudent.weeklyPlanSlots?.filter(s => s.isCompleted).length || 0;
  const adherenceRate = totalSlots > 0 ? Math.round((completedSlots / totalSlots) * 100) : 78;

  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  // Generate Veli Bilgilendirme Rapor Metni
  const parentReportText = `
EĞİTSEL İŞLER AKADEMİSİ - ÖĞRENCİ KOÇLUĞU VELİ BİLGİLENDİRME RAPORU
Öğrenci: ${currentStudent.studentName} (${currentStudent.studentGrade})
Tarih: ${new Date().toLocaleDateString('tr-TR')}
Danışman Koç: ${currentStudent.assignedCoach || 'Erdem Yuca'}

1. GENEL DEĞERLENDİRME & SÜREÇ
${currentStudent.studentName}, koçluk sürecinde kendi çalışma ritmini oluşturma ve sorumluluk alma yönünde istikrarlı bir ilerleme kaydetmektedir. Süreç boyunca toplam ${sessionsCount} koçluk oturumu gerçekleştirilmiştir.

2. KAZANILAN ALIŞKANLIKLAR & ÖZ DİSİPLİN
- Haftalık saatlik çalışma planına uyum oranı: %${adherenceRate} seviyesindedir.
- Öğrencinin masa başına oturma ve odaklanma süresinde gözle görülür pozitif bir artış mevcuttur.
- Görev tamamlama ve zaman yönetimi disiplini gelişmektedir.

3. AKADEMİK İLERLEME & DENEME ANALİZİ
- ${currentStudent.targetSchoolOrDepartment || 'Hedeflenen lise/üniversite'} doğrultusunda deneme sınavlarındaki yanlışlar 8 hata türü üzerinden incelenmiş, dikkat hatalarını azaltmaya yönelik turlama taktiği kazandırılmıştır.
- Tanımlanan ${totalGoalsCount} hedeften ${completedGoalsCount} tanesi başarıyla tamamlanmıştır.

4. EVDE DESTEKLENMESİ GEREKEN ALANLAR (AİLEYE ÖNERİLER)
- Öğrencinin çabası ve gösterdiği gayret takdir edilmeli, sadece sonuç yerine süreçteki istikrar övülmelidir.
- Çalışma saatlerinde dijital dikkat dağıtıcıların (telefon, tablet) çalışma odasının dışında kalması kuralı evde de desteklenmelidir.
- Dinlenme bloklarında kaliteli mola verilmesi teşvik edilmelidir.

Bir sonraki koçluk görüşmesi ${currentStudent.nextSessionDate || 'önümüzdeki hafta'} planlanmıştır.
Saygılarımızla,
Eğitsel İşler Akademisi
  `.trim();

  return (
    <div id="coaching-reports-view" className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <FileText className="w-5 h-5 text-orange-600" />
            <h2 className="text-lg font-black text-slate-900 tracking-tight">
              Raporlama & Veli Bilgilendirme Merkezi
            </h2>
          </div>
          <p className="text-xs text-slate-500 font-medium">
            Öğrencinin gelişim özetini ve veliye sunulacak yapıcı, teşvik edici resmi raporu tek tıkla üretin.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <select
            value={currentStudent.id}
            onChange={(e) => onSelectStudent(e.target.value)}
            className="p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
          >
            {activeStudents.map(s => (
              <option key={s.id} value={s.id}>
                {s.studentName} ({s.studentGrade})
              </option>
            ))}
          </select>

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-all cursor-pointer"
            title="Raporu Yazdır / PDF Al"
          >
            <Printer className="w-4 h-4" />
            <span>Yazdır / PDF</span>
          </button>
        </div>
      </div>

      {/* Report Type Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveReportTab('PARENT')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
            activeReportTab === 'PARENT' 
              ? 'bg-orange-600 text-white shadow-xs' 
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <HeartHandshake className="w-4 h-4" />
          <span>Veli Bilgilendirme Raporu</span>
        </button>

        <button
          onClick={() => setActiveReportTab('DEVELOPMENT')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
            activeReportTab === 'DEVELOPMENT' 
              ? 'bg-orange-600 text-white shadow-xs' 
              : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Bütünsel Gelişim Karnesi (Başlangıç vs Şimdi)</span>
        </button>
      </div>

      {/* TAB 1: PARENT REPORT */}
      {activeReportTab === 'PARENT' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-8 space-y-6 max-w-4xl mx-auto">
          
          {/* Institutional Letterhead */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-orange-600">
                Eğitsel İşler Akademisi
              </span>
              <h3 className="text-xl font-black text-slate-900 mt-0.5">
                Öğrenci Koçluğu & Gelişim Raporu
              </h3>
              <p className="text-xs text-slate-500 font-medium mt-1">
                Bireysel Gelişim ve Akademik Takip Değerlendirmesi
              </p>
            </div>

            <div className="text-left sm:text-right bg-slate-50 p-3 rounded-2xl border border-slate-100 text-xs">
              <span className="text-slate-400 font-semibold block text-[10px]">Öğrenci:</span>
              <span className="font-extrabold text-slate-900 text-sm block">{currentStudent.studentName}</span>
              <span className="text-slate-500 text-[11px]">{currentStudent.studentGrade} • {currentStudent.schoolName}</span>
            </div>
          </div>

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="bg-orange-50/60 p-3.5 rounded-2xl border border-orange-100">
              <span className="text-slate-500 font-bold block text-[10px]">Görüşme Sayısı</span>
              <span className="text-xl font-black text-orange-600">{sessionsCount} Seans</span>
            </div>
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
              <span className="text-slate-500 font-bold block text-[10px]">Plan Uygulama</span>
              <span className="text-xl font-black text-slate-900">%{adherenceRate}</span>
            </div>
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
              <span className="text-slate-500 font-bold block text-[10px]">Tamamlanan Hedef</span>
              <span className="text-xl font-black text-emerald-600">{completedGoalsCount} Hedef</span>
            </div>
            <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
              <span className="text-slate-500 font-bold block text-[10px]">Süreç Durumu</span>
              <span className="text-sm font-black text-slate-800">Aktif & Pozitif</span>
            </div>
          </div>

          {/* Structured Text Content */}
          <div className="space-y-4 text-xs text-slate-700 leading-relaxed font-medium">
            
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1">
              <h4 className="font-black text-slate-900 text-sm">1. Süreç ve Tutum Değerlendirmesi</h4>
              <p>
                {currentStudent.studentName}, koçluk sürecinde kendi hedeflerine sahip çıkma ve zamanını bilinçli yönetme konusunda yüksek istek göstermektedir. Görüşmeler boyunca alınan kararları uygulama disiplini düzenli olarak artmaktadır.
              </p>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1">
              <h4 className="font-black text-slate-900 text-sm">2. Güçlü Yönler ve Kazanımlar</h4>
              <p>
                {currentStudent.strengths || 'Hızlı kavrama yeteneği, merak duygusu ve analitik düşünme becerisi.'}
              </p>
              <p className="pt-1 text-slate-600">
                Hedef belirleme, sınav kaygısını yönetme ve soru çözme ritmini koruma konularında somut ilerleme sağlanmıştır.
              </p>
            </div>

            <div className="bg-orange-50/50 p-4 rounded-2xl border border-orange-100 space-y-1">
              <h4 className="font-black text-orange-950 text-sm">3. Aile İçin Tavsiyeler & Evde Destek</h4>
              <p className="text-slate-700">
                Öğrencinin bağımsız çalışma disiplinini pekiştirmek için ev ortamında gösterdiği çabanın takdir edilmesi, ders çalışma esnasında telefon ve tablet gibi dikkat dağıtıcıların çalışma alanından uzak tutulması önem arz etmektedir.
              </p>
            </div>

          </div>

          {/* Actions Footer */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-200">
            <span className="text-[11px] text-slate-400 font-medium">
              Eğitsel İşler Akademisi Öğrenci Koçluğu Sistemi
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleCopyText(parentReportText)}
                className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Kopyalandı!' : 'Rapor Metnini Kopyala (WhatsApp / E-posta)'}</span>
              </button>
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: DEVELOPMENT SUMMARY */}
      {activeReportTab === 'DEVELOPMENT' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-6 space-y-6 max-w-4xl mx-auto">
          <div>
            <h3 className="text-base font-black text-slate-900">
              Bütünsel Öğrenci Gelişim Tablosu
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Koçluk öncesi ilk başlangıç durumu ile şimdiki durumun karşılaştırmalı analizi.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            {/* Before */}
            <div className="bg-red-50/50 p-4 rounded-2xl border border-red-200/80 space-y-2">
              <span className="font-extrabold text-red-900 text-xs uppercase tracking-wider block">
                Sürecin Başlangıcı (Önce)
              </span>
              <ul className="space-y-1.5 text-slate-700">
                <li className="flex items-start gap-1.5">
                  <span className="text-red-500 font-bold">•</span>
                  <span>Çalışmaya başlama erteleme alışkanlığı (30+ dk oyalanma)</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-red-500 font-bold">•</span>
                  <span>Düzensiz ve saate bağlı olmayan çalışma seansları</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-red-500 font-bold">•</span>
                  <span>Deneme sınavı yanlışlarını analiz etmeme eğilimi</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-red-500 font-bold">•</span>
                  <span>Sınav anında yüksek heyecan ve dikkat dağınıklığı</span>
                </li>
              </ul>
            </div>

            {/* Now */}
            <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-200/80 space-y-2">
              <span className="font-extrabold text-emerald-900 text-xs uppercase tracking-wider block">
                Şimdiki Durum (Koçluk Etkisi)
              </span>
              <ul className="space-y-1.5 text-slate-700">
                <li className="flex items-start gap-1.5">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span>5 Dakika Kuralı ile derse masasında oturma ritmi kazandı</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span>Haftalık %{adherenceRate} plan uygulama başarısı</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span>8 Hata Türü Analizi ile yanlışlarını kategorize ediyor</span>
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span>Turlama tekniği ve nefes kontrolü ile kaygı yönetimi</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-xs space-y-2">
            <span className="font-bold text-slate-800 block">Koç Genel Kanaati:</span>
            <p className="text-slate-600 leading-relaxed font-medium">
              Öğrenci, dış denetim yerine kendi iç denetim mekanizmasını kurmaya başlamıştır. Bu durum yalnızca bu yılki sınav başarısını değil, lise/üniversite ve sonraki tüm akademik hayatındaki öz disiplinini garanti altına alacak en kıymetli kazanımdır.
            </p>
          </div>
        </div>
      )}

    </div>
  );
};
