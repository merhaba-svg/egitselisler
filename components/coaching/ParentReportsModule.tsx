import React, { useState } from 'react';
import { Student, StudentParentReport } from '../../types';
import { 
  Users, Plus, Share2, Send, Copy, FileText, 
  Trash2, Edit3, X, CheckCircle2, ShieldCheck, Sparkles, MessageCircle
} from 'lucide-react';

interface Props {
  student: Student;
  onUpdateStudent: (updated: Student) => void;
}

export const ParentReportsModule: React.FC<Props> = ({ student, onUpdateStudent }) => {
  const reports = [...(student.parentReports || [])].sort((a, b) => new Date(b.reportDate).getTime() - new Date(a.reportDate).getTime());
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingReport, setEditingReport] = useState<StudentParentReport | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [formData, setFormData] = useState<Partial<StudentParentReport>>({
    reportTitle: '',
    period: 'Haftalık Rapor',
    reportDate: new Date().toISOString().split('T')[0],
    academicSummary: `Bu dönem ${student.name} ile hedeflenen çalışma programı doğrultusunda düzenli ilerleme sağlanmıştır.`,
    homeworkStatusSummary: 'Ödevlerin %85\'i eksiksiz teslim edildi.',
    examResultsSummary: 'Son deneme sınavında belirgin bir net artışı kaydedildi.',
    behaviorAndMotivation: 'Öğrencinin motivasyonu yüksek, çalışma disiplini güçlü.',
    coachRecommendations: 'Haftalık soru çözüm hızını koruyarak geometri tekrarlarına devam edilecek.',
    status: 'Gönderildi',
    channel: 'WhatsApp'
  });

  const handleOpenAddModal = () => {
    setEditingReport(null);
    setFormData({
      reportTitle: `${student.name} - Haftalık Koçluk Gelişim Bülteni`,
      period: 'Haftalık Rapor',
      reportDate: new Date().toISOString().split('T')[0],
      academicSummary: `${student.name} bu hafta belirlenen konu ve soru hedeflerine yüksek oranda uyum sağladı.`,
      homeworkStatusSummary: `Toplam verilen ödevlerin zamanında tamamlanma oranı yüksektir.`,
      examResultsSummary: `Son deneme neti: ${student.mockExams?.[student.mockExams.length - 1]?.totalNet || '80+'} Net.`,
      behaviorAndMotivation: 'Odaklanma düzeyi ve derse katılım motivasyonu gayet iyi durumda.',
      coachRecommendations: 'Günlük soru çözümlerine devam edilecek ve eksik konular tekrar edilecek.',
      status: 'Gönderildi',
      channel: 'WhatsApp'
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (report: StudentParentReport) => {
    setEditingReport(report);
    setFormData({ ...report });
    setIsModalOpen(true);
  };

  const handleSaveReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.reportTitle) return;

    let updatedList: StudentParentReport[];

    if (editingReport) {
      updatedList = reports.map(r => r.id === editingReport.id ? { ...r, ...formData } as StudentParentReport : r);
    } else {
      const newReport: StudentParentReport = {
        id: `pr-${Date.now()}`,
        studentId: student.id,
        reportTitle: formData.reportTitle || 'Veli Raporu',
        period: formData.period as any || 'Haftalık Rapor',
        reportDate: formData.reportDate || new Date().toISOString().split('T')[0],
        academicSummary: formData.academicSummary || '',
        homeworkStatusSummary: formData.homeworkStatusSummary || '',
        examResultsSummary: formData.examResultsSummary || '',
        behaviorAndMotivation: formData.behaviorAndMotivation || '',
        coachRecommendations: formData.coachRecommendations || '',
        status: formData.status as any || 'Gönderildi',
        sentAt: formData.status === 'Gönderildi' ? new Date().toISOString() : undefined,
        channel: formData.channel as any || 'WhatsApp'
      };
      updatedList = [newReport, ...reports];
    }

    onUpdateStudent({
      ...student,
      parentReports: updatedList
    });
    setIsModalOpen(false);
  };

  const handleDeleteReport = (id: string) => {
    if (confirm('Bu veli bilgilendirme raporunu silmek istediğinize emin misiniz?')) {
      const updatedList = reports.filter(r => r.id !== id);
      onUpdateStudent({
        ...student,
        parentReports: updatedList
      });
    }
  };

  const generateShareText = (report: StudentParentReport) => {
    return `📊 *EĞİTSEL İŞLER AKADEMİSİ - ÖĞRENCİ GELİŞİM VE KOÇLUK RAPORU*
👤 *Öğrenci:* ${student.name}
📅 *Rapor Tarihi:* ${report.reportDate} (${report.period})
🎯 *Danışman / Koç:* ${student.coachName || 'Eğitim Koçu'}

📌 *1. Akademik Çalışma Özeti:*
${report.academicSummary}

📝 *2. Ödev & Çalışma Disiplini:*
${report.homeworkStatusSummary}

📈 *3. Sınav & Deneme Net Performansı:*
${report.examResultsSummary}

🌟 *4. Motivasyon & Davranış Durumu:*
${report.behaviorAndMotivation}

💡 *5. Koçun Tavsiyeleri & Gelecek Hafta Hedefleri:*
${report.coachRecommendations}

Saygılarımızla,
Eğitsel İşler Akademisi Koçluk Departmanı`;
  };

  const handleCopyReport = (report: StudentParentReport) => {
    const text = generateShareText(report);
    navigator.clipboard.writeText(text);
    setCopiedId(report.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleSendWhatsApp = (report: StudentParentReport) => {
    const text = encodeURIComponent(generateShareText(report));
    const phone = student.parentPhone ? student.parentPhone.replace(/[^0-9]/g, '') : '';
    const url = phone ? `https://wa.me/${phone}?text=${text}` : `https://wa.me/?text=${text}`;
    window.open(url, '_blank');
  };

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-brand-purple uppercase italic tracking-tight flex items-center gap-2">
            <Users className="w-6 h-6 text-brand-orange" />
            Veli Bilgilendirme & Gelişim Raporları
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Velilere haftalık/aylık iletilen akademik gelişim bültenleri, sınav analizleri ve koçluk mesajları
          </p>
        </div>

        <button 
          onClick={handleOpenAddModal}
          className="px-6 py-3 bg-brand-purple hover:bg-brand-orange text-white rounded-2xl font-black text-xs uppercase tracking-wider shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Yeni Veli Raporu Oluştur
        </button>
      </div>

      {/* 2. Reports List */}
      <div className="space-y-6">
        {reports.length > 0 ? (
          reports.map((report) => (
            <div 
              key={report.id}
              className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-purple-50 space-y-6 hover:shadow-xl transition-all"
            >
              {/* Header inside card */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase px-2.5 py-0.5 bg-brand-purple text-white rounded-full">
                      {report.period}
                    </span>
                    <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                      report.status === 'Gönderildi' ? 'bg-emerald-100 text-emerald-700' :
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {report.status} ({report.channel})
                    </span>
                    <span className="text-xs text-slate-400 font-medium">{report.reportDate}</span>
                  </div>
                  <h3 className="text-lg font-black text-slate-900 mt-1">
                    {report.reportTitle}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => handleSendWhatsApp(report)}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp İle Gönder
                  </button>

                  <button 
                    onClick={() => handleCopyReport(report)}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all"
                  >
                    {copiedId === report.id ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        Kopyalandı!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Metni Kopyala
                      </>
                    )}
                  </button>

                  <button 
                    onClick={() => handleOpenEditModal(report)}
                    className="p-2 text-slate-400 hover:text-brand-purple hover:bg-purple-50 rounded-xl"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>

                  <button 
                    onClick={() => handleDeleteReport(report.id)}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Report Body 4 Boxes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-wider text-brand-purple block">
                    1. Akademik Çalışma & Program Özeti
                  </span>
                  <p className="text-slate-700 font-medium leading-relaxed">{report.academicSummary}</p>
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-wider text-brand-orange block">
                    2. Ödev & Sorumluluk Tamamlama
                  </span>
                  <p className="text-slate-700 font-medium leading-relaxed">{report.homeworkStatusSummary}</p>
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-wider text-blue-600 block">
                    3. Sınav & Deneme Net Durumu
                  </span>
                  <p className="text-slate-700 font-medium leading-relaxed">{report.examResultsSummary}</p>
                </div>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-1">
                  <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 block">
                    4. Motivasyon & Disiplin
                  </span>
                  <p className="text-slate-700 font-medium leading-relaxed">{report.behaviorAndMotivation}</p>
                </div>
              </div>

              {/* Coach Recommendation */}
              <div className="bg-purple-50/60 p-4 rounded-2xl border border-purple-100 text-xs">
                <span className="text-[10px] font-black uppercase tracking-wider text-brand-purple block mb-1">
                  5. Koçun Veliye Notu & Gelecek Hafta Hedefleri
                </span>
                <p className="text-slate-800 font-semibold leading-relaxed">
                  {report.coachRecommendations}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center space-y-3 border border-purple-50">
            <Users className="w-12 h-12 text-slate-300 mx-auto" />
            <h4 className="text-base font-bold text-slate-700">Veli Raporu Bulunamadı</h4>
            <p className="text-xs text-slate-400">Yeni bir veli bilgilendirme bülteni oluşturmak için butona tıklayın.</p>
          </div>
        )}
      </div>

      {/* 3. Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] p-6 sm:p-8 max-w-2xl w-full shadow-2xl border border-purple-100 max-h-[90vh] overflow-y-auto space-y-6 animate-fade-in-up">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-xl font-black text-brand-purple uppercase italic tracking-tight flex items-center gap-2">
                <Users className="w-5 h-5 text-brand-orange" />
                {editingReport ? 'Veli Raporunu Düzenle' : 'Yeni Veli Raporu Hazırla'}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveReport} className="space-y-4 text-xs font-bold">
              <div>
                <label className="text-slate-600 uppercase tracking-wider block mb-1">Rapor Başlığı *</label>
                <input 
                  type="text"
                  placeholder="Örn: Ekim Ayı 2. Hafta Gelişim Bülteni"
                  value={formData.reportTitle || ''}
                  onChange={(e) => setFormData({ ...formData, reportTitle: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Dönem / Periyot</label>
                  <select 
                    value={formData.period}
                    onChange={(e) => setFormData({ ...formData, period: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  >
                    <option value="Haftalık Rapor">Haftalık Rapor</option>
                    <option value="Aylık Rapor">Aylık Rapor</option>
                    <option value="Deneme Sınavı Raporu">Deneme Sınavı Raporu</option>
                    <option value="Dönem Sonu Değerlendirmesi">Dönem Sonu Değerlendirmesi</option>
                    <option value="Özel Bilgilendirme">Özel Bilgilendirme</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Rapor Tarihi</label>
                  <input 
                    type="date"
                    value={formData.reportDate}
                    onChange={(e) => setFormData({ ...formData, reportDate: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Gönderim Kanalı</label>
                  <select 
                    value={formData.channel}
                    onChange={(e) => setFormData({ ...formData, channel: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  >
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="E-Posta">E-Posta</option>
                    <option value="SMS">SMS</option>
                    <option value="Görüşme">Yüz Yüze Görüşme</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-slate-600 uppercase tracking-wider block mb-1">1. Akademik Çalışma Özeti</label>
                <textarea 
                  rows={2}
                  value={formData.academicSummary || ''}
                  onChange={(e) => setFormData({ ...formData, academicSummary: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple resize-none"
                />
              </div>

              <div>
                <label className="text-slate-600 uppercase tracking-wider block mb-1">2. Ödev & Çalışma Disiplini Durumu</label>
                <textarea 
                  rows={2}
                  value={formData.homeworkStatusSummary || ''}
                  onChange={(e) => setFormData({ ...formData, homeworkStatusSummary: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple resize-none"
                />
              </div>

              <div>
                <label className="text-slate-600 uppercase tracking-wider block mb-1">3. Sınav & Deneme Net Performansı</label>
                <textarea 
                  rows={2}
                  value={formData.examResultsSummary || ''}
                  onChange={(e) => setFormData({ ...formData, examResultsSummary: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple resize-none"
                />
              </div>

              <div>
                <label className="text-slate-600 uppercase tracking-wider block mb-1">4. Motivasyon & Davranış Durumu</label>
                <textarea 
                  rows={2}
                  value={formData.behaviorAndMotivation || ''}
                  onChange={(e) => setFormData({ ...formData, behaviorAndMotivation: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple resize-none"
                />
              </div>

              <div>
                <label className="text-slate-600 uppercase tracking-wider block mb-1">5. Koçun Tavsiyeleri & Gelecek Hafta Hedefleri</label>
                <textarea 
                  rows={2}
                  value={formData.coachRecommendations || ''}
                  onChange={(e) => setFormData({ ...formData, coachRecommendations: e.target.value })}
                  className="w-full bg-purple-50/50 border border-purple-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple resize-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl font-bold uppercase tracking-wider transition-all"
                >
                  Vazgeç
                </button>
                <button 
                  type="submit"
                  className="px-6 py-2.5 bg-brand-purple hover:bg-brand-orange text-white rounded-xl font-black uppercase tracking-wider shadow-lg transition-all"
                >
                  {editingReport ? 'Değişiklikleri Kaydet' : 'Raporu Kaydet'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
