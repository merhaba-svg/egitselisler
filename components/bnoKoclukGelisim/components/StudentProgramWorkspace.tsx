import React, { useState, useEffect } from 'react';
import { 
  User, 
  Calendar, 
  ShieldCheck, 
  Award, 
  FileText, 
  Compass, 
  Globe, 
  GraduationCap, 
  Save, 
  Check, 
  Layers, 
  BookOpen, 
  TrendingUp, 
  CheckCircle2, 
  AlertCircle,
  Clock,
  Plus,
  Trash2,
  ListTodo
} from 'lucide-react';
import { BnoProgramId, BnoProgramStatus } from '../types';
import { BNO_PROGRAMS } from '../data';
import { 
  getStudentEnrollment, 
  saveStudentEnrollment, 
  getStudentScorecard, 
  saveStudentScorecard,
  getStudentReports,
  StudentProgramEnrollment
} from '../storage';
import { DevelopmentScorecard } from './DevelopmentScorecard';
import { CoachingSessionManager } from './CoachingSessionManager';
import { ParentReportModal } from './ParentReportModal';

interface Props {
  student: any;
  onUpdateStudent?: (updated: any) => void;
}

export const StudentProgramWorkspace: React.FC<Props> = ({
  student,
  onUpdateStudent
}) => {
  const [enrollment, setEnrollment] = useState<StudentProgramEnrollment>({
    id: 'enr-' + student.id,
    studentId: student.id,
    studentName: student.studentName || student.name || 'Öğrenci',
    programId: (student.bnoProgramId as BnoProgramId) || 'bno-lise',
    programTitle: BNO_PROGRAMS[(student.bnoProgramId as BnoProgramId) || 'bno-lise'].title,
    startDate: student.bnoStartDate || new Date().toISOString().split('T')[0],
    endDate: student.bnoEndDate || '',
    assignedCoach: student.bnoCoach || student.assignedCoach || 'Ferzan Yuca',
    status: (student.bnoProgramStatus as BnoProgramStatus) || 'Aktif',
    notes: student.coachNotes || '',
    updatedAt: new Date().toISOString()
  });

  const [activeMainTab, setActiveMainTab] = useState<'program_tabs' | 'scorecard' | 'sessions' | 'reports'>('program_tabs');
  const [activeProgramSubTab, setActiveProgramSubTab] = useState<string>('');
  const [showReportModal, setShowReportModal] = useState<boolean>(false);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  const [scorecard, setScorecard] = useState(getStudentScorecard(student.id, enrollment.programId));
  const [reports, setReports] = useState(getStudentReports(student.id));

  // Dynamic Workspace Sub-State (saved in student.bnoCustomData or localStorage)
  const [workspaceData, setWorkspaceData] = useState<any>(() => {
    try {
      const raw = localStorage.getItem(`bno_workspace_data_${student.id}`);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  // Load existing enrollment
  useEffect(() => {
    const existing = getStudentEnrollment(student.id);
    if (existing) {
      setEnrollment(existing);
    }
    setScorecard(getStudentScorecard(student.id, existing ? existing.programId : 'bno-lise'));
    setReports(getStudentReports(student.id));
  }, [student.id]);

  // Set default program sub-tab when program changes
  useEffect(() => {
    if (enrollment.programId === 'bno-global') {
      setActiveProgramSubTab('meslek');
    } else if (enrollment.programId === 'bno-lgs') {
      setActiveProgramSubTab('akademik');
    } else {
      setActiveProgramSubTab('analiz');
    }
  }, [enrollment.programId]);

  const handleEnrollmentSave = () => {
    saveStudentEnrollment(enrollment);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
    if (onUpdateStudent) {
      onUpdateStudent({
        ...student,
        bnoProgramId: enrollment.programId,
        bnoProgramStatus: enrollment.status,
        bnoStartDate: enrollment.startDate,
        bnoEndDate: enrollment.endDate,
        bnoCoach: enrollment.assignedCoach
      });
    }
  };

  const handleWorkspaceDataChange = (section: string, key: string, value: any) => {
    const updated = {
      ...workspaceData,
      [section]: {
        ...(workspaceData[section] || {}),
        [key]: value
      }
    };
    setWorkspaceData(updated);
    localStorage.setItem(`bno_workspace_data_${student.id}`, JSON.stringify(updated));
  };

  // Sub-tabs list according to selected program
  const getSubTabs = () => {
    switch (enrollment.programId) {
      case 'bno-global':
        return [
          { id: 'meslek', label: '1. Meslek' },
          { id: 'bolum', label: '2. Bölüm' },
          { id: 'ulke', label: '3. Ülke' },
          { id: 'universite', label: '4. Üniversite' },
          { id: 'ingilizce', label: '5. İngilizce' },
          { id: 'profil', label: '6. Profil' },
          { id: 'basvuru', label: '7. Başvuru' }
        ];
      case 'bno-lgs':
        return [
          { id: 'akademik', label: '1. Akademik Takip' },
          { id: 'deneme', label: '2. Deneme Analizi' },
          { id: 'hizli_okuma', label: '3. Hızlı Okuma & Paragraf' },
          { id: 'haftalik_plan', label: '4. Haftalık Plan' },
          { id: 'net_takibi', label: '5. Net Takibi' },
          { id: 'veli_raporu_tab', label: '6. Veli Raporu' }
        ];
      case 'bno-lise':
      default:
        return [
          { id: 'analiz', label: '1. Başlangıç / Analiz' },
          { id: 'karakter', label: '2. Karakter & Yetenek' },
          { id: 'meslek', label: '3. Meslek Keşfi' },
          { id: 'bolum', label: '4. Bölüm Keşfi' },
          { id: 'akademik', label: '5. Akademik Gelişim' },
          { id: 'hizli_okuma', label: '6. Hızlı Okuma & Odak' },
          { id: 'kisisel_gelisim', label: '7. Kişisel Gelişim' },
          { id: 'uni_hazirlik', label: '8. Üniversite Hazırlık' }
        ];
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner: Program Enrollment Details */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div className="flex items-center gap-3">
            <span className="p-3 bg-slate-800 rounded-2xl border border-slate-700 text-cyan-400">
              {enrollment.programId === 'bno-global' ? (
                <Globe className="w-6 h-6 text-indigo-400" />
              ) : enrollment.programId === 'bno-lgs' ? (
                <GraduationCap className="w-6 h-6 text-amber-400" />
              ) : (
                <Compass className="w-6 h-6 text-cyan-400" />
              )}
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-cyan-400">
                  BNO KOÇLUK GELİŞİM CRM MODÜLÜ
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-bold border border-slate-700">
                  {student.studentGrade || 'Lise'}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white">
                {student.studentName || student.name}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleEnrollmentSave}
              className="flex items-center gap-2 px-5 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-xl text-xs font-black uppercase tracking-wider transition shadow-lg shadow-cyan-500/20 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              Program Ayarlarını Kaydet
            </button>
            <button
              onClick={() => setShowReportModal(true)}
              className="flex items-center gap-1.5 px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition border border-slate-700 cursor-pointer"
            >
              <FileText className="w-4 h-4 text-cyan-400" />
              Veli Raporu Yazdır
            </button>
          </div>
        </div>

        {saveSuccess && (
          <div className="p-3 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold rounded-xl flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" />
            Program durumu ve tarihleri başarıyla güncellendi!
          </div>
        )}

        {/* Enrollment Control Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 text-xs">
          
          {/* Selected Program */}
          <div className="space-y-1.5">
            <label className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">
              Seçilen Program *
            </label>
            <select
              value={enrollment.programId}
              onChange={(e) => {
                const pId = e.target.value as BnoProgramId;
                setEnrollment(prev => ({
                  ...prev,
                  programId: pId,
                  programTitle: BNO_PROGRAMS[pId].title
                }));
              }}
              className="w-full p-2.5 bg-slate-800 border border-slate-700 rounded-xl font-bold text-white outline-none focus:border-cyan-500"
            >
              <option value="bno-lise">BNO KOÇLUK GELİŞİM | LİSE</option>
              <option value="bno-global">BNO KOÇLUK GELİŞİM | GLOBAL</option>
              <option value="bno-lgs">BNO KOÇLUK GELİŞİM | LGS</option>
            </select>
          </div>

          {/* Program Status */}
          <div className="space-y-1.5">
            <label className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">
              Program Durumu *
            </label>
            <select
              value={enrollment.status}
              onChange={(e) => setEnrollment(prev => ({ ...prev, status: e.target.value as BnoProgramStatus }))}
              className="w-full p-2.5 bg-slate-800 border border-slate-700 rounded-xl font-bold text-white outline-none focus:border-cyan-500"
            >
              <option value="Ön Görüşme">Ön Görüşme</option>
              <option value="Başlangıç Analizi">Başlangıç Analizi</option>
              <option value="Aktif">Aktif</option>
              <option value="Beklemede">Beklemede</option>
              <option value="Tamamlandı">Tamamlandı</option>
              <option value="Ayrıldı">Ayrıldı</option>
            </select>
          </div>

          {/* Start Date */}
          <div className="space-y-1.5">
            <label className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">
              Başlangıç Tarihi
            </label>
            <input
              type="date"
              value={enrollment.startDate}
              onChange={(e) => setEnrollment(prev => ({ ...prev, startDate: e.target.value }))}
              className="w-full p-2 bg-slate-800 border border-slate-700 rounded-xl font-bold text-white outline-none focus:border-cyan-500"
            />
          </div>

          {/* End Date */}
          <div className="space-y-1.5">
            <label className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">
              Bitiş Tarihi
            </label>
            <input
              type="date"
              value={enrollment.endDate || ''}
              onChange={(e) => setEnrollment(prev => ({ ...prev, endDate: e.target.value }))}
              className="w-full p-2 bg-slate-800 border border-slate-700 rounded-xl font-bold text-white outline-none focus:border-cyan-500"
            />
          </div>

          {/* Assigned Coach */}
          <div className="space-y-1.5">
            <label className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">
              Sorumlu Koç
            </label>
            <input
              type="text"
              value={enrollment.assignedCoach}
              onChange={(e) => setEnrollment(prev => ({ ...prev, assignedCoach: e.target.value }))}
              className="w-full p-2.5 bg-slate-800 border border-slate-700 rounded-xl font-bold text-white outline-none focus:border-cyan-500"
            />
          </div>

        </div>
      </div>

      {/* Main Mode Tabs Switcher */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        <button
          onClick={() => setActiveMainTab('program_tabs')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition ${
            activeMainTab === 'program_tabs'
              ? 'bg-slate-900 text-white shadow-md'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <Layers className="w-4 h-4 text-cyan-400" />
          Programa Özel Sekmeler ({BNO_PROGRAMS[enrollment.programId].shortTitle})
        </button>

        <button
          onClick={() => setActiveMainTab('scorecard')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition ${
            activeMainTab === 'scorecard'
              ? 'bg-slate-900 text-white shadow-md'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <Award className="w-4 h-4 text-cyan-400" />
          Öğrenci Gelişim Karnesi (11 Boyut)
        </button>

        <button
          onClick={() => setActiveMainTab('sessions')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition ${
            activeMainTab === 'sessions'
              ? 'bg-slate-900 text-white shadow-md'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <Calendar className="w-4 h-4 text-cyan-400" />
          Görüşme ve Takip Günlüğü
        </button>

        <button
          onClick={() => setActiveMainTab('reports')}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition ${
            activeMainTab === 'reports'
              ? 'bg-slate-900 text-white shadow-md'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          <FileText className="w-4 h-4 text-cyan-400" />
          Veli Raporları ({reports.length})
        </button>
      </div>

      {/* TAB 1: DYNAMIC PROGRAM-SPECIFIC TABS */}
      {activeMainTab === 'program_tabs' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl shadow-slate-100 space-y-6">
          {/* Sub-tab Navigation */}
          <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 rounded-2xl border border-slate-200">
            {getSubTabs().map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveProgramSubTab(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                  activeProgramSubTab === tab.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Sub-tab Content Renderers */}
          <div className="pt-2">
            
            {/* GLOBAL SPECIFIC TABS */}
            {enrollment.programId === 'bno-global' && (
              <div className="space-y-6">
                {activeProgramSubTab === 'meslek' && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                      Uluslararası Meslek Keşfi & Küresel Trendler
                    </h4>
                    <p className="text-xs text-slate-500">Öğrencinin ilgi duyduğu global meslek alanları ve 10 yıllık gelecek projeksiyonu.</p>
                    <textarea
                      rows={4}
                      value={workspaceData?.global_meslek || ''}
                      onChange={(e) => handleWorkspaceDataChange('global', 'global_meslek', e.target.value)}
                      placeholder="Örn: Yapay Zeka Etiği ve Bilişsel Bilimler, Veri Mühendisliği, Biyoteknoloji..."
                      className="w-full text-xs p-3.5 border border-slate-300 rounded-2xl outline-none focus:border-cyan-500 bg-slate-50"
                    />
                  </div>
                )}

                {activeProgramSubTab === 'bolum' && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                      Hedef Lisans Bölümleri ve Karar Matrisi
                    </h4>
                    <p className="text-xs text-slate-500">Hedeflenen bölümler, akreditasyonlar ve ders içerikleri.</p>
                    <textarea
                      rows={4}
                      value={workspaceData?.global_bolum || ''}
                      onChange={(e) => handleWorkspaceDataChange('global', 'global_bolum', e.target.value)}
                      placeholder="Örn: 1. Tercih: Computer Science & Data Science, 2. Tercih: Management Information Systems..."
                      className="w-full text-xs p-3.5 border border-slate-300 rounded-2xl outline-none focus:border-cyan-500 bg-slate-50"
                    />
                  </div>
                )}

                {activeProgramSubTab === 'ulke' && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                      Hedef Ülkeler & Karşılaştırma Kriterleri
                    </h4>
                    <p className="text-xs text-slate-500">İngiltere, ABD, Kanada, Hollanda, İtalya, Avrupa seçenekleri ve bütçe/vize değerlendirmesi.</p>
                    <textarea
                      rows={4}
                      value={workspaceData?.global_ulke || ''}
                      onChange={(e) => handleWorkspaceDataChange('global', 'global_ulke', e.target.value)}
                      placeholder="Örn: Hollanda (İngilizce program zenginliği, bütçe uygunluğu), İtalya (İngilizce tıp/mühendislik, burs olanakları)..."
                      className="w-full text-xs p-3.5 border border-slate-300 rounded-2xl outline-none focus:border-cyan-500 bg-slate-50"
                    />
                  </div>
                )}

                {activeProgramSubTab === 'universite' && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                      Üniversite Kısa Listesi (Reach / Match / Safety)
                    </h4>
                    <p className="text-xs text-slate-500">Üniversiteler, giriş şartları, son başvuru tarihleri (Deadlines) ve harç ücretleri.</p>
                    <textarea
                      rows={5}
                      value={workspaceData?.global_universite || ''}
                      onChange={(e) => handleWorkspaceDataChange('global', 'global_universite', e.target.value)}
                      placeholder="Örn: 1. TU Delft (BSc CS) - Deadline: 15 Ocak&#10;2. KU Leuven (BSc Engineering) - Deadline: 1 Mart&#10;3. Politecnico di Milano - TIL Sınavı"
                      className="w-full text-xs p-3.5 border border-slate-300 rounded-2xl outline-none focus:border-cyan-500 bg-slate-50 font-mono"
                    />
                  </div>
                )}

                {activeProgramSubTab === 'ingilizce' && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                      İngilizce Sınavı Yol Haritası (IELTS / TOEFL / DET)
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Mevcut Seviye</label>
                        <input
                          type="text"
                          value={workspaceData?.ielts_current || 'B2 (IELTS ~5.5)'}
                          onChange={(e) => handleWorkspaceDataChange('global', 'ielts_current', e.target.value)}
                          className="w-full p-2 border rounded-xl text-xs font-bold mt-1"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Hedef Skor</label>
                        <input
                          type="text"
                          value={workspaceData?.ielts_target || 'IELTS 6.5 (Min 6.0 each)'}
                          onChange={(e) => handleWorkspaceDataChange('global', 'ielts_target', e.target.value)}
                          className="w-full p-2 border rounded-xl text-xs font-bold mt-1"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Sınav Tarihi</label>
                        <input
                          type="date"
                          value={workspaceData?.ielts_date || ''}
                          onChange={(e) => handleWorkspaceDataChange('global', 'ielts_date', e.target.value)}
                          className="w-full p-2 border rounded-xl text-xs font-bold mt-1"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {activeProgramSubTab === 'profil' && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                      Profil Geliştirme, Proje, Kulüp ve Staj İnşası
                    </h4>
                    <p className="text-xs text-slate-500">Rastgele sertifikalar yerine, hedef bölümle ilişkili ve öğrencinin sahici tutkusunu gösteren faaliyetler.</p>
                    <textarea
                      rows={4}
                      value={workspaceData?.global_profil || ''}
                      onChange={(e) => handleWorkspaceDataChange('global', 'global_profil', e.target.value)}
                      placeholder="Örn: 1. Okul Girişimcilik Kulübü Başkanlığı&#10;2. İklim Değişikliği Veri Analizi Kişisel Projesi&#10;3. Coursera Python for Everybody Sertifikası"
                      className="w-full text-xs p-3.5 border border-slate-300 rounded-2xl outline-none focus:border-cyan-500 bg-slate-50"
                    />
                  </div>
                )}

                {activeProgramSubTab === 'basvuru' && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                      Başvuru Belgeleri & Süreç Durumu
                    </h4>
                    <p className="text-xs text-slate-500">CV, Personal Statement, Essayler, Referans mektupları ve durum takibi.</p>
                    <textarea
                      rows={4}
                      value={workspaceData?.global_basvuru || ''}
                      onChange={(e) => handleWorkspaceDataChange('global', 'global_basvuru', e.target.value)}
                      placeholder="Örn: CV taslağı hazırlandı. Personal Statement 2. revizyonda. Matematik öğretmeninden referans mektubu alındı."
                      className="w-full text-xs p-3.5 border border-slate-300 rounded-2xl outline-none focus:border-cyan-500 bg-slate-50"
                    />
                  </div>
                )}
              </div>
            )}

            {/* LGS SPECIFIC TABS */}
            {enrollment.programId === 'bno-lgs' && (
              <div className="space-y-6">
                {activeProgramSubTab === 'akademik' && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                      LGS 6 Ders Akademik Durum ve Hedef Netler
                    </h4>
                    <p className="text-xs text-slate-500">Türkçe, Matematik, Fen, İnkılap, Din, İngilizce net analizi.</p>
                    <textarea
                      rows={4}
                      value={workspaceData?.lgs_akademik || ''}
                      onChange={(e) => handleWorkspaceDataChange('lgs', 'lgs_akademik', e.target.value)}
                      placeholder="Örn: Türkçe 17/20, Matematik 13/20 (Hedef 16+), Fen 18/20, İnkılap 10/10, Din 10/10, İngilizce 10/10"
                      className="w-full text-xs p-3.5 border border-slate-300 rounded-2xl outline-none focus:border-cyan-500 bg-slate-50"
                    />
                  </div>
                )}

                {activeProgramSubTab === 'deneme' && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                      Deneme Sınavı Analizi & 4 Temel Hata Türü
                    </h4>
                    <p className="text-xs text-slate-500">Hataların sebebi: Bilgi eksikliği, dikkat hatası, yanlış okuma, süre yetiştirememe.</p>
                    <textarea
                      rows={4}
                      value={workspaceData?.lgs_deneme || ''}
                      onChange={(e) => handleWorkspaceDataChange('lgs', 'lgs_deneme', e.target.value)}
                      placeholder="Örn: Son denemede matematikte 3 işlem hatası, 1 süre yetmeme. Fende 1 soru kökü olumsuz ifadeyi kaçırma."
                      className="w-full text-xs p-3.5 border border-slate-300 rounded-2xl outline-none focus:border-cyan-500 bg-slate-50"
                    />
                  </div>
                )}

                {activeProgramSubTab === 'hizli_okuma' && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                      Fixoku Hızlı Okuma, Anlama & Uzun Paragraf Soruları
                    </h4>
                    <p className="text-xs text-slate-500">Okuma hızı, anlama oranı ve yeni nesil metin taktikleri.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Okuma Hızı (K/D)</label>
                        <input
                          type="number"
                          value={workspaceData?.lgs_wpm || 240}
                          onChange={(e) => handleWorkspaceDataChange('lgs', 'lgs_wpm', parseInt(e.target.value) || 0)}
                          className="w-full p-2 border rounded-xl text-xs font-bold mt-1"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Anlama Oranı (%)</label>
                        <input
                          type="number"
                          value={workspaceData?.lgs_comprehension || 80}
                          onChange={(e) => handleWorkspaceDataChange('lgs', 'lgs_comprehension', parseInt(e.target.value) || 0)}
                          className="w-full p-2 border rounded-xl text-xs font-bold mt-1"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {activeProgramSubTab === 'haftalik_plan' && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                      Haftalık Çalışma & Soru Çözüm Hedefi
                    </h4>
                    <p className="text-xs text-slate-500">Günlük soru hedefleri, tekrar saatleri, dinlenme ve ekran sınırlamaları.</p>
                    <textarea
                      rows={4}
                      value={workspaceData?.lgs_plan || ''}
                      onChange={(e) => handleWorkspaceDataChange('lgs', 'lgs_plan', e.target.value)}
                      placeholder="Örn: Günlük hedef: 80 soru. Hafta sonu 1 genel deneme. Ekran süresi max 1.5 saat."
                      className="w-full text-xs p-3.5 border border-slate-300 rounded-2xl outline-none focus:border-cyan-500 bg-slate-50"
                    />
                  </div>
                )}

                {activeProgramSubTab === 'net_takibi' && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                      Net Gelişim Grafiği ve Eğilimi
                    </h4>
                    <p className="text-xs text-slate-500">Dönem başından bugüne deneme netlerinin artış trendi.</p>
                    <textarea
                      rows={3}
                      value={workspaceData?.lgs_net_trend || ''}
                      onChange={(e) => handleWorkspaceDataChange('lgs', 'lgs_net_trend', e.target.value)}
                      placeholder="Örn: Ekim: 68 net → Aralık: 74 net → Şubat: 79.5 net → Hedef: 85+ net"
                      className="w-full text-xs p-3.5 border border-slate-300 rounded-2xl outline-none focus:border-cyan-500 bg-slate-50 font-mono"
                    />
                  </div>
                )}

                {activeProgramSubTab === 'veli_raporu_tab' && (
                  <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 text-center space-y-3">
                    <FileText className="w-10 h-10 text-cyan-600 mx-auto" />
                    <h4 className="text-sm font-black text-slate-900">Resmi Veli Raporu Oluştur</h4>
                    <p className="text-xs text-slate-500 max-w-md mx-auto">
                      Bu öğrenciye ait dönemlik akademik durum, çalışma alanları ve koç yorumlarını içeren PDF formatında veli raporu yazdırın.
                    </p>
                    <button
                      onClick={() => setShowReportModal(true)}
                      className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl text-xs font-black uppercase tracking-wider transition cursor-pointer"
                    >
                      Veli Raporu Ekranını Aç
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* LISE SPECIFIC TABS */}
            {enrollment.programId === 'bno-lise' && (
              <div className="space-y-6">
                {activeProgramSubTab === 'analiz' && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                      1. Başlangıç ve Öğrenci Analizi
                    </h4>
                    <p className="text-xs text-slate-500">İlk öğrenci görüşmesi, veli analizi, çalışma alışkanlıkları ve zaman yönetimi değerlendirmesi.</p>
                    <textarea
                      rows={4}
                      value={workspaceData?.lise_analiz || ''}
                      onChange={(e) => handleWorkspaceDataChange('lise', 'lise_analiz', e.target.value)}
                      placeholder="Örn: Öğrencinin okul başarısı iyi ancak TYT denemelerinde süre yetiştiremiyor. Masaya oturmakta zorlanıyor..."
                      className="w-full text-xs p-3.5 border border-slate-300 rounded-2xl outline-none focus:border-cyan-500 bg-slate-50"
                    />
                  </div>
                )}

                {activeProgramSubTab === 'karakter' && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                      2. Kapsamlı Yetenek ve Karakter Analizi
                    </h4>
                    <p className="text-xs text-slate-500">Güçlü yönler, ilgi alanları, değerler ve öğrenme tercihleri (Eğitsel farkındalık odaklı).</p>
                    <textarea
                      rows={4}
                      value={workspaceData?.lise_karakter || ''}
                      onChange={(e) => handleWorkspaceDataChange('lise', 'lise_karakter', e.target.value)}
                      placeholder="Örn: Analitik düşünme ve problem çözme güçlü yönleri. Görsel öğrenme tercihine sahip. İçsel motivasyon yüksek."
                      className="w-full text-xs p-3.5 border border-slate-300 rounded-2xl outline-none focus:border-cyan-500 bg-slate-50"
                    />
                  </div>
                )}

                {activeProgramSubTab === 'meslek' && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                      3. Meslek Keşfi & Karar Matrisi
                    </h4>
                    <p className="text-xs text-slate-500">Meslek kümeleri, günlük yaşam analizleri ve kariyer uyumu.</p>
                    <textarea
                      rows={4}
                      value={workspaceData?.lise_meslek || ''}
                      onChange={(e) => handleWorkspaceDataChange('lise', 'lise_meslek', e.target.value)}
                      placeholder="Örn: Yazılım & Veri Analitiği, Endüstri Mühendisliği, Hukuk & Uluslararası İlişkiler..."
                      className="w-full text-xs p-3.5 border border-slate-300 rounded-2xl outline-none focus:border-cyan-500 bg-slate-50"
                    />
                  </div>
                )}

                {activeProgramSubTab === 'bolum' && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                      4. Üniversite Bölüm Keşfi
                    </h4>
                    <p className="text-xs text-slate-500">Müfredat içerikleri, meslek-bölüm bağlantısı ve alternatif lisans programları.</p>
                    <textarea
                      rows={4}
                      value={workspaceData?.lise_bolum || ''}
                      onChange={(e) => handleWorkspaceDataChange('lise', 'lise_bolum', e.target.value)}
                      placeholder="Örn: İTÜ / ODTÜ Endüstri Mühendisliği, Boğaziçi MIS, Yıldız Teknik Bilgisayar..."
                      className="w-full text-xs p-3.5 border border-slate-300 rounded-2xl outline-none focus:border-cyan-500 bg-slate-50"
                    />
                  </div>
                )}

                {activeProgramSubTab === 'akademik' && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                      5. Akademik Gelişim & Görev Takibi
                    </h4>
                    <p className="text-xs text-slate-500">Haftalık plan, deneme analizleri ve performans takibi.</p>
                    <textarea
                      rows={4}
                      value={workspaceData?.lise_akademik || ''}
                      onChange={(e) => handleWorkspaceDataChange('lise', 'lise_akademik', e.target.value)}
                      placeholder="Örn: Matematik AYT türev-integral fasikülü tamamlanıyor. TYT fen tekrarları planlandı."
                      className="w-full text-xs p-3.5 border border-slate-300 rounded-2xl outline-none focus:border-cyan-500 bg-slate-50"
                    />
                  </div>
                )}

                {activeProgramSubTab === 'hizli_okuma' && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                      6. Hızlı Okuma, Anlama & Odaklanma
                    </h4>
                    <p className="text-xs text-slate-500">Okuma hızı ölçümü ve sınavlarda süre yönetimi.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Okuma Hızı (K/D)</label>
                        <input
                          type="number"
                          value={workspaceData?.lise_wpm || 290}
                          onChange={(e) => handleWorkspaceDataChange('lise', 'lise_wpm', parseInt(e.target.value) || 0)}
                          className="w-full p-2 border rounded-xl text-xs font-bold mt-1"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Anlama Oranı (%)</label>
                        <input
                          type="number"
                          value={workspaceData?.lise_comprehension || 85}
                          onChange={(e) => handleWorkspaceDataChange('lise', 'lise_comprehension', parseInt(e.target.value) || 0)}
                          className="w-full p-2 border rounded-xl text-xs font-bold mt-1"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {activeProgramSubTab === 'kisisel_gelisim' && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                      7. Kişisel Gelişim & Öz Disiplin
                    </h4>
                    <p className="text-xs text-slate-500">Erteleme yönetimi, sorumluluk, motivasyon ve sınav kaygısı farkındalığı.</p>
                    <textarea
                      rows={4}
                      value={workspaceData?.lise_kisisel || ''}
                      onChange={(e) => handleWorkspaceDataChange('lise', 'lise_kisisel', e.target.value)}
                      placeholder="Örn: Erteleme davranışı önemli ölçüde azaldı. Pomodoro 50/10 ritmine geçti."
                      className="w-full text-xs p-3.5 border border-slate-300 rounded-2xl outline-none focus:border-cyan-500 bg-slate-50"
                    />
                  </div>
                )}

                {activeProgramSubTab === 'uni_hazirlik' && (
                  <div className="space-y-4">
                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-wider">
                      8. Üniversite Hazırlık (TYT / AYT Stratejisi)
                    </h4>
                    <p className="text-xs text-slate-500">11 ve 12. sınıf hedef netleri, deneme temposu ve tercih bilinci.</p>
                    <textarea
                      rows={4}
                      value={workspaceData?.lise_unihazirlik || ''}
                      onChange={(e) => handleWorkspaceDataChange('lise', 'lise_unihazirlik', e.target.value)}
                      placeholder="Örn: TYT hedefi: 95+ net, AYT hedefi: 65+ net. Haftalık 2 genel deneme."
                      className="w-full text-xs p-3.5 border border-slate-300 rounded-2xl outline-none focus:border-cyan-500 bg-slate-50"
                    />
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      )}

      {/* TAB 2: SCORECARD */}
      {activeMainTab === 'scorecard' && (
        <DevelopmentScorecard
          scorecard={scorecard}
          studentName={student.studentName || student.name}
          isEditable={true}
          onSaved={(updated) => setScorecard(updated)}
        />
      )}

      {/* TAB 3: COACHING SESSIONS */}
      {activeMainTab === 'sessions' && (
        <CoachingSessionManager
          studentId={student.id}
          studentName={student.studentName || student.name}
          programId={enrollment.programId}
          onSessionAdded={() => {
            // refresh
          }}
        />
      )}

      {/* TAB 4: PARENT REPORTS */}
      {activeMainTab === 'reports' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl shadow-slate-100 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-5">
            <div>
              <h4 className="text-xl font-black text-slate-900">Kayıtlı Veli Raporları</h4>
              <p className="text-xs text-slate-500">Öğrenciye ait geçmiş resmi veli raporları ve PDF çıktıları.</p>
            </div>
            <button
              onClick={() => setShowReportModal(true)}
              className="px-5 py-2.5 bg-cyan-600 hover:bg-cyan-700 text-white rounded-xl text-xs font-black uppercase tracking-wider transition cursor-pointer flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              Yeni Veli Raporu Hazırla
            </button>
          </div>

          {reports.length === 0 ? (
            <div className="p-8 border-2 border-dashed border-slate-200 rounded-2xl text-center space-y-2 bg-slate-50">
              <FileText className="w-8 h-8 text-slate-300 mx-auto" />
              <p className="text-xs font-bold text-slate-600">Henüz oluşturulmuş bir veli raporu bulunmuyor.</p>
              <button
                onClick={() => setShowReportModal(true)}
                className="text-xs text-cyan-600 font-bold hover:underline"
              >
                İlk raporu şimdi oluşturun
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reports.map((rep) => (
                <div key={rep.id} className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-slate-900">{rep.termPeriod}</span>
                    <span className="text-[10px] text-slate-400 font-medium">{rep.reportDate}</span>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-2">
                    "{rep.coachComment}"
                  </p>
                  <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-emerald-700">
                      Tamamlama: %{rep.taskCompletionRate}
                    </span>
                    <button
                      onClick={() => setShowReportModal(true)}
                      className="text-xs font-black text-cyan-700 hover:text-cyan-900"
                    >
                      Görüntüle / Yazdır →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Parent Report Modal */}
      <ParentReportModal
        isOpen={showReportModal}
        onClose={() => setShowReportModal(false)}
        studentId={student.id}
        studentName={student.studentName || student.name}
        programId={enrollment.programId}
        programTitle={enrollment.programTitle}
        initialReport={reports.length > 0 ? reports[0] : null}
        onReportSaved={(rep) => {
          setReports(prev => [rep, ...prev.filter(r => r.id !== rep.id)]);
        }}
      />
    </div>
  );
};
