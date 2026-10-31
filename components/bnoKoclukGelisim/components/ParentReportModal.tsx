import React, { useState } from 'react';
import { 
  Printer, 
  Download, 
  X, 
  Check, 
  FileText, 
  Award, 
  User, 
  Calendar,
  Sparkles,
  ShieldCheck,
  TrendingUp
} from 'lucide-react';
import { BnoParentReport, BnoProgramId } from '../types';
import { saveStudentReport } from '../storage';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  studentId: string;
  studentName: string;
  programId: BnoProgramId;
  programTitle: string;
  initialReport?: BnoParentReport | null;
  onReportSaved?: (report: BnoParentReport) => void;
}

export const ParentReportModal: React.FC<Props> = ({
  isOpen,
  onClose,
  studentId,
  studentName,
  programId,
  programTitle,
  initialReport,
  onReportSaved
}) => {
  if (!isOpen) return null;

  const [termPeriod, setTermPeriod] = useState<string>(initialReport?.termPeriod || '2025-2026 1. Dönem Gelişim Raporu');
  const [reportDate, setReportDate] = useState<string>(initialReport?.reportDate || new Date().toISOString().split('T')[0]);
  const [academicStatus, setAcademicStatus] = useState<string>(initialReport?.academicStatus || 'Okul derslerinde istikrarlı seyir, deneme sınavlarında süre kontrolü artışı.');
  const [studiedAreas, setStudiedAreas] = useState<string>(initialReport?.studiedAreas || 'Hızlı okuma ve paragraf analizi, haftalık ders planlama, deneme hataları ayrıştırma, motivasyon.');
  const [observedProgress, setObservedProgress] = useState<string>(initialReport?.observedProgress || 'Öğrencinin masaya kendi isteğiyle oturma süresi arttı. Paragraf sorularındaki net artışı belirgin.');
  const [taskCompletionRate, setTaskCompletionRate] = useState<number>(initialReport?.taskCompletionRate || 85);
  const [motivationLevel, setMotivationLevel] = useState<string>(initialReport?.motivationLevel || 'Yüksek ve kararlı');
  const [attentionFocusLevel, setAttentionFocusLevel] = useState<string>(initialReport?.attentionFocusLevel || 'Odak süresi 25 dakikadan 45 dakikaya yükseldi');
  const [goalTrackingNotes, setGoalTrackingNotes] = useState<string>(initialReport?.goalTrackingNotes || 'Haftalık hedef soru sayısı 450/500 oranında tutturuldu.');
  const [coachComment, setCoachComment] = useState<string>(initialReport?.coachComment || 'Öğrencimiz koçluk tavsiyelerine ve haftalık çalışma planına titizlikle uyum sağlamaktadır. Özellikle öz disiplin alanındaki sıçraması takdire şayandır.');
  const [nextPeriodPriorities, setNextPeriodPriorities] = useState<string>(initialReport?.nextPeriodPriorities || 'Matematik yeni nesil problem analizleri, denemelerde son 15 dakika stratejisi ve düzenli uyku ritmi.');
  
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);
  const [isEditMode, setIsEditMode] = useState<boolean>(!initialReport);

  const handleSave = () => {
    const report: BnoParentReport = {
      id: initialReport?.id || 'report-' + Date.now(),
      studentId,
      studentName,
      programId,
      programTitle,
      reportDate,
      termPeriod,
      academicStatus,
      studiedAreas,
      observedProgress,
      taskCompletionRate,
      motivationLevel,
      attentionFocusLevel,
      goalTrackingNotes,
      coachComment,
      nextPeriodPriorities,
      createdAt: initialReport?.createdAt || new Date().toISOString()
    };

    saveStudentReport(report);
    setSavedSuccess(true);
    setIsEditMode(false);
    if (onReportSaved) onReportSaved(report);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto print:p-0 print:bg-white">
      <div className="bg-white rounded-3xl max-w-4xl w-full border border-slate-200 shadow-2xl overflow-hidden my-auto max-h-[95vh] flex flex-col print:max-w-none print:max-h-none print:shadow-none print:border-0 print:rounded-none">
        
        {/* Modal Toolbar (hidden in print) */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between print:hidden shrink-0">
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-cyan-500/20 text-cyan-400 rounded-lg">
              <FileText className="w-5 h-5" />
            </span>
            <div>
              <h4 className="text-sm font-black tracking-wide">Veli Raporu Görüntüleyici & Yazdır</h4>
              <span className="text-[11px] text-slate-400">{studentName} • {programTitle}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsEditMode(!isEditMode)}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300 transition cursor-pointer"
            >
              {isEditMode ? 'Önizleme Modu' : 'Raporu Düzenle'}
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-black uppercase tracking-wider transition cursor-pointer"
            >
              Kaydet
            </button>
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-white text-slate-900 text-xs font-black uppercase tracking-wider hover:bg-slate-100 transition cursor-pointer shadow-xs"
            >
              <Printer className="w-3.5 h-3.5" />
              Yazdır / PDF
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-xl cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {savedSuccess && (
          <div className="bg-emerald-50 border-b border-emerald-200 text-emerald-800 px-6 py-2 text-xs font-bold flex items-center gap-2 print:hidden shrink-0">
            <Check className="w-4 h-4 text-emerald-600" />
            Veli gelişim raporu başarıyla sisteme kaydedildi!
          </div>
        )}

        {/* Printable Paper Body */}
        <div className="p-8 sm:p-12 overflow-y-auto flex-grow space-y-8 bg-white print:p-8 text-slate-800">
          
          {/* Formal Official Report Header */}
          <div className="border-b-2 border-slate-900 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-black tracking-widest text-cyan-800 bg-cyan-100/70 px-3 py-1 rounded-full uppercase">
                  EĞİTSEL İŞLER AKADEMİSİ • BNO
                </span>
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                  Resmi Koçluk Raporu
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
                BNO KOÇLUK GELİŞİM PROGRAMI
              </h1>
              <h2 className="text-lg sm:text-xl font-extrabold text-cyan-800 tracking-wide mt-0.5 uppercase">
                ÖĞRENCİ GELİŞİM RAPORU
              </h2>
            </div>

            <div className="text-right sm:text-right w-full sm:w-auto bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <div className="text-[11px] font-bold text-slate-500 uppercase">Rapor Tarihi</div>
              {isEditMode ? (
                <input
                  type="date"
                  value={reportDate}
                  onChange={(e) => setReportDate(e.target.value)}
                  className="text-xs font-black p-1 border rounded-md"
                />
              ) : (
                <div className="text-sm font-black text-slate-900">{reportDate}</div>
              )}
              <div className="text-[11px] font-bold text-slate-500 uppercase mt-2">Dönem / Periyot</div>
              {isEditMode ? (
                <input
                  type="text"
                  value={termPeriod}
                  onChange={(e) => setTermPeriod(e.target.value)}
                  className="text-xs font-black p-1 border rounded-md w-full"
                />
              ) : (
                <div className="text-xs font-bold text-cyan-800">{termPeriod}</div>
              )}
            </div>
          </div>

          {/* Student & Program Summary Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-200">
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">Öğrenci</span>
              <span className="text-base font-black text-slate-900">{studentName}</span>
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">Kayıtlı Program</span>
              <span className="text-base font-black text-cyan-800">{programTitle}</span>
            </div>
            <div>
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">Görev Tamamlama Oranı</span>
              <div className="flex items-center gap-2 mt-0.5">
                {isEditMode ? (
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={taskCompletionRate}
                    onChange={(e) => setTaskCompletionRate(parseInt(e.target.value) || 0)}
                    className="w-16 p-1 border text-sm font-black rounded-md"
                  />
                ) : (
                  <span className="text-base font-black text-emerald-700">%{taskCompletionRate}</span>
                )}
                <div className="flex-grow bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-emerald-500 h-full rounded-full" 
                    style={{ width: `${Math.min(100, Math.max(0, taskCompletionRate))}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Core Report Grid Sections */}
          <div className="space-y-6">
            
            {/* Academic Status & Studied Areas */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-slate-200 p-5 rounded-2xl bg-white space-y-2">
                <span className="text-xs font-black uppercase tracking-wider text-cyan-900 flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-cyan-600" />
                  Akademik Durum
                </span>
                {isEditMode ? (
                  <textarea
                    rows={3}
                    value={academicStatus}
                    onChange={(e) => setAcademicStatus(e.target.value)}
                    className="w-full text-xs p-2.5 border rounded-xl"
                  />
                ) : (
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                    {academicStatus}
                  </p>
                )}
              </div>

              <div className="border border-slate-200 p-5 rounded-2xl bg-white space-y-2">
                <span className="text-xs font-black uppercase tracking-wider text-cyan-900 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-cyan-600" />
                  Çalışılan Alanlar
                </span>
                {isEditMode ? (
                  <textarea
                    rows={3}
                    value={studiedAreas}
                    onChange={(e) => setStudiedAreas(e.target.value)}
                    className="w-full text-xs p-2.5 border rounded-xl"
                  />
                ) : (
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                    {studiedAreas}
                  </p>
                )}
              </div>
            </div>

            {/* Observed Progress */}
            <div className="border border-slate-200 p-5 rounded-2xl bg-white space-y-2">
              <span className="text-xs font-black uppercase tracking-wider text-cyan-900 flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-emerald-600" />
                Gözlenen Gelişim
              </span>
              {isEditMode ? (
                <textarea
                  rows={3}
                  value={observedProgress}
                  onChange={(e) => setObservedProgress(e.target.value)}
                  className="w-full text-xs p-2.5 border rounded-xl"
                />
              ) : (
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                  {observedProgress}
                </p>
              )}
            </div>

            {/* Motivation, Attention, Goal Tracking */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                <span className="text-[11px] font-black uppercase tracking-wider text-slate-500 block">Motivasyon</span>
                {isEditMode ? (
                  <input
                    type="text"
                    value={motivationLevel}
                    onChange={(e) => setMotivationLevel(e.target.value)}
                    className="w-full text-xs p-1.5 border rounded-md"
                  />
                ) : (
                  <span className="text-xs sm:text-sm font-bold text-slate-900">{motivationLevel}</span>
                )}
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                <span className="text-[11px] font-black uppercase tracking-wider text-slate-500 block">Dikkat / Odak</span>
                {isEditMode ? (
                  <input
                    type="text"
                    value={attentionFocusLevel}
                    onChange={(e) => setAttentionFocusLevel(e.target.value)}
                    className="w-full text-xs p-1.5 border rounded-md"
                  />
                ) : (
                  <span className="text-xs sm:text-sm font-bold text-slate-900">{attentionFocusLevel}</span>
                )}
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                <span className="text-[11px] font-black uppercase tracking-wider text-slate-500 block">Hedef Takibi</span>
                {isEditMode ? (
                  <input
                    type="text"
                    value={goalTrackingNotes}
                    onChange={(e) => setGoalTrackingNotes(e.target.value)}
                    className="w-full text-xs p-1.5 border rounded-md"
                  />
                ) : (
                  <span className="text-xs sm:text-sm font-bold text-slate-900">{goalTrackingNotes}</span>
                )}
              </div>
            </div>

            {/* Coach Comment */}
            <div className="border-2 border-cyan-900/10 p-6 rounded-2xl bg-cyan-50/30 space-y-2">
              <span className="text-xs font-black uppercase tracking-wider text-cyan-900 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-cyan-700" />
                Koç Yorumu & Pedagojik Değerlendirme
              </span>
              {isEditMode ? (
                <textarea
                  rows={4}
                  value={coachComment}
                  onChange={(e) => setCoachComment(e.target.value)}
                  className="w-full text-xs p-2.5 border rounded-xl bg-white"
                />
              ) : (
                <p className="text-xs sm:text-sm text-slate-800 leading-relaxed italic font-medium">
                  "{coachComment}"
                </p>
              )}
            </div>

            {/* Next Period Priorities */}
            <div className="border border-slate-200 p-5 rounded-2xl bg-white space-y-2">
              <span className="text-xs font-black uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                Bir Sonraki Dönem Öncelikleri
              </span>
              {isEditMode ? (
                <textarea
                  rows={3}
                  value={nextPeriodPriorities}
                  onChange={(e) => setNextPeriodPriorities(e.target.value)}
                  className="w-full text-xs p-2.5 border rounded-xl"
                />
              ) : (
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                  {nextPeriodPriorities}
                </p>
              )}
            </div>
          </div>

          {/* Official Sign-off & Stamp */}
          <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-6 text-center sm:text-left">
            <div className="space-y-1">
              <div className="text-xs font-black text-slate-900">BNO Eğitim ve Gelişim Koordinatörlüğü</div>
              <div className="text-[11px] text-slate-500 font-medium">Eğitsel İşler Akademisi • Koçluk ve Danışmanlık Birimi</div>
              <div className="text-[10px] text-slate-400">www.egitselislerakademisi.com • info@egitselisler.com</div>
            </div>

            <div className="border border-slate-300 rounded-2xl px-6 py-4 text-center bg-slate-50/50">
              <div className="text-[10px] font-black uppercase tracking-widest text-slate-400">Koç Onayı</div>
              <div className="font-serif italic text-base font-bold text-slate-900 mt-1">Ferzan Yuca / BNO Koç</div>
              <div className="text-[10px] text-emerald-600 font-bold mt-0.5">✓ Doğrulanmış Rapor</div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
