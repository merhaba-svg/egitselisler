import React, { useState, useEffect } from 'react';
import { 
  Compass, 
  ChevronRight, 
  ChevronLeft, 
  LayoutDashboard, 
  UserCheck, 
  Sparkles, 
  Briefcase, 
  GraduationCap, 
  Globe2, 
  BookOpen, 
  Award, 
  Building2, 
  ListOrdered, 
  CalendarDays, 
  FileText, 
  PenTool, 
  DollarSign, 
  Video, 
  Home, 
  PartyPopper,
  Search,
  Filter,
  Plus,
  UserPlus,
  X,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { ExtendedCoachingStudent } from '../ogrenciKoclugu/types';
import { getStoredStudents, saveStoredStudents } from '../ogrenciKoclugu/constants';
import { 
  AbroadStepKey, 
  StudentAbroadBundle 
} from './types';
import { 
  loadAbroadBundle, 
  calculateAbroadProgress 
} from './storage';

// Common
import { StudentAbroadHeader } from './common/StudentAbroadHeader';
import { NotificationToast, ConfirmDeleteModal } from './common/NotificationAndModal';

// Views
import { AbroadDashboardView } from './views/AbroadDashboardView';
import { InitialProfileView } from './views/InitialProfileView';
import { SelfDiscoveryView } from './views/SelfDiscoveryView';
import { CareerExplorationView } from './views/CareerExplorationView';
import { DegreeDecisionView } from './views/DegreeDecisionView';
import { CountryPreferencesView } from './views/CountryPreferencesView';
import { AbroadAcademicView } from './views/AbroadAcademicView';
import { EnglishTrackingView } from './views/EnglishTrackingView';
import { ActivityProfileView } from './views/ActivityProfileView';
import { UniversityResearchView } from './views/UniversityResearchView';
import { FinalUniversityListView } from './views/FinalUniversityListView';
import { ExamStandardTrackingView } from './views/ExamStandardTrackingView';
import { ApplicationMaterialsView } from './views/ApplicationMaterialsView';
import { MotivationLetterTrackingView } from './views/MotivationLetterTrackingView';
import { ScholarshipBudgetPlanningView } from './views/ScholarshipBudgetPlanningView';
import { InterviewPreparationView } from './views/InterviewPreparationView';
import { VisaAccommodationTrackingView } from './views/VisaAccommodationTrackingView';
import { FinalDecisionRegistrationView } from './views/FinalDecisionRegistrationView';

export interface AbroadCoachingModuleProps {
  currentStudent?: ExtendedCoachingStudent;
  studentsList?: ExtendedCoachingStudent[];
  initialStudentId?: string;
  onSelectStudent?: (student: ExtendedCoachingStudent) => void;
  onStudentUpdated?: (updated: ExtendedCoachingStudent) => void;
  initialStep?: AbroadStepKey;
}

const STEP_DEFINITIONS: { key: AbroadStepKey; label: string; numberLabel: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: 'dashboard', label: 'Genel Panel & Metrikler', numberLabel: 'Özet', icon: LayoutDashboard },
  { key: 'initialProfile', label: 'Başlangıç Profili', numberLabel: '1. Adım', icon: UserCheck },
  { key: 'selfDiscovery', label: 'Kendini Tanıma', numberLabel: '2. Adım', icon: Sparkles },
  { key: 'careerExploration', label: 'Meslek Keşfi', numberLabel: '3. Adım', icon: Briefcase },
  { key: 'degreeDecision', label: 'Bölüm Kararı', numberLabel: '4. Adım', icon: GraduationCap },
  { key: 'countryPreferences', label: 'Ülke & Üniversite Tercih Kriterleri', numberLabel: '5. Adım', icon: Globe2 },
  { key: 'academicTracking', label: 'Akademik Gelişim Takibi', numberLabel: '6. Adım', icon: BookOpen },
  { key: 'englishTracking', label: 'İngilizce Gelişim Takibi', numberLabel: '7. Adım', icon: Award },
  { key: 'activityProfile', label: 'Aktivite ve Profil Geliştirme', numberLabel: '8. Adım', icon: Sparkles },
  { key: 'universityResearch', label: 'Üniversite Araştırma Modülü', numberLabel: '9. Adım', icon: Building2 },
  { key: 'finalUniversityList', label: 'Kesin Başvuru Listesi', numberLabel: '10. Adım', icon: ListOrdered },
  { key: 'examSchedule', label: 'Sınav Takvimi ve Testler', numberLabel: '11. Adım', icon: CalendarDays },
  { key: 'applicationMaterials', label: 'Başvuru Belgeleri Yönetimi', numberLabel: '12. Adım', icon: FileText },
  { key: 'motivationEssay', label: 'Motivasyon Mektubu (SOP) & Essay', numberLabel: '13. Adım', icon: PenTool },
  { key: 'scholarshipBudget', label: 'Burs ve Finansal Planlama', numberLabel: '14. Adım', icon: DollarSign },
  { key: 'interviewPrep', label: 'Mülakat Hazırlığı', numberLabel: '15. Adım', icon: Video },
  { key: 'visaAccommodation', label: 'Vize ve Konaklama Süreci', numberLabel: '16. Adım', icon: Home },
  { key: 'finalDecision', label: 'Nihai Karar ve Kayıt', numberLabel: '17. Adım', icon: PartyPopper }
];

export const AbroadCoachingModule: React.FC<AbroadCoachingModuleProps> = ({
  currentStudent: propStudent,
  studentsList = [],
  initialStudentId,
  onSelectStudent,
  onStudentUpdated,
  initialStep = 'dashboard'
}) => {
  // Synchronized student records
  const [internalStudents, setInternalStudents] = useState<ExtendedCoachingStudent[]>(() => {
    if (studentsList && studentsList.length > 0) return studentsList;
    return getStoredStudents();
  });

  useEffect(() => {
    if (studentsList && studentsList.length > 0) {
      setInternalStudents(studentsList);
    } else {
      setInternalStudents(getStoredStudents());
    }
  }, [studentsList]);

  // Selected student resolution
  const [selectedStudentId, setSelectedStudentId] = useState<string>(() => {
    if (propStudent?.id) return propStudent.id;
    if (initialStudentId) return initialStudentId;
    const initialList = (studentsList && studentsList.length > 0) ? studentsList : getStoredStudents();
    return initialList[0]?.id || '';
  });

  useEffect(() => {
    if (propStudent?.id) {
      setSelectedStudentId(propStudent.id);
    }
  }, [propStudent?.id]);

  const effectiveStudent: ExtendedCoachingStudent | undefined =
    propStudent || internalStudents.find(s => s.id === selectedStudentId) || internalStudents[0];

  const [activeStep, setActiveStep] = useState<AbroadStepKey>(initialStep);
  const [bundle, setBundle] = useState<StudentAbroadBundle>(() => {
    if (effectiveStudent?.id) {
      return loadAbroadBundle(effectiveStudent.id, effectiveStudent);
    }
    return {} as StudentAbroadBundle;
  });

  // Reload bundle when active student changes
  useEffect(() => {
    if (effectiveStudent?.id) {
      setBundle(loadAbroadBundle(effectiveStudent.id, effectiveStudent));
    }
  }, [effectiveStudent?.id]);

  const refreshData = () => {
    if (!effectiveStudent?.id) return;
    const updated = loadAbroadBundle(effectiveStudent.id, effectiveStudent);
    setBundle(updated);
    if (onStudentUpdated) {
      onStudentUpdated({
        ...effectiveStudent,
        targetMajor: updated.initialProfile?.targetMajors?.join(', ') || effectiveStudent.targetMajor,
        targetCountry: updated.initialProfile?.targetCountries?.join(', ') || effectiveStudent.targetCountry,
        currentEnglishLevel: updated.englishTracking?.currentEnglishLevel || effectiveStudent.currentEnglishLevel
      });
    }
  };

  // Toast feedback state
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
  };

  // Confirm delete modal state
  const [deleteModal, setDeleteModal] = useState<{
    isOpen: boolean;
    title: string;
    itemName: string;
    onConfirm: () => void;
  }>({
    isOpen: false,
    title: '',
    itemName: '',
    onConfirm: () => {}
  });

  const handleRequestDeleteConfirm = (title: string, itemName: string, onConfirm: () => void) => {
    setDeleteModal({
      isOpen: true,
      title,
      itemName,
      onConfirm
    });
  };

  // Add New Student Modal State
  const [isAddStudentOpen, setIsAddStudentOpen] = useState(false);
  const [newStudentForm, setNewStudentForm] = useState({
    studentName: '',
    studentGrade: '10. Sınıf',
    studentSchool: '',
    studentPhone: '',
    studentEmail: '',
    targetCountry: 'Almanya, Hollanda',
    targetMajor: 'Bilgisayar Mühendisliği / Yapay Zeka',
    currentEnglishLevel: 'B2',
    parentName: '',
    parentPhone: '',
    assignedCoach: 'Akademi Yurt Dışı Danışmanı'
  });

  const handleSaveNewStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentForm.studentName.trim()) {
      showToast('Lütfen öğrenci adını ve soyadını giriniz.', 'error');
      return;
    }

    const newId = `std-${Date.now()}`;
    const newStudent: ExtendedCoachingStudent = {
      id: newId,
      studentName: newStudentForm.studentName.trim(),
      studentGrade: newStudentForm.studentGrade,
      studentSchool: newStudentForm.studentSchool,
      studentPhone: newStudentForm.studentPhone,
      studentEmail: newStudentForm.studentEmail,
      parentName: newStudentForm.parentName,
      parentPhone: newStudentForm.parentPhone,
      programStatus: 'Aktif',
      interestedProgram: 'Yurt Dışı Üniversite Hazırlık + Öğrenci Koçluğu',
      targetCountry: newStudentForm.targetCountry,
      targetMajor: newStudentForm.targetMajor,
      currentEnglishLevel: newStudentForm.currentEnglishLevel,
      assignedCoach: newStudentForm.assignedCoach,
      coachingStartDate: new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      twelveWeekProgram: [],
      timelineSteps: [],
      detailedSessions: [],
      detailedGoals: [],
      detailedTasks: [],
      weeklyPlanSlots: [],
      academicRecords: [],
      detailedExams: [],
      potentialDiscoveries: [],
      parentMeetings: [],
      parentReports: [],
      documents: [],
      privateCoachNotes: []
    };

    const currentList = getStoredStudents();
    const updatedList = [newStudent, ...currentList];
    saveStoredStudents(updatedList);
    setInternalStudents(updatedList);
    setSelectedStudentId(newId);

    // Initialize their abroad profile
    loadAbroadBundle(newId, newStudent);

    if (onSelectStudent) {
      onSelectStudent(newStudent);
    }
    if (onStudentUpdated) {
      onStudentUpdated(newStudent);
    }

    setIsAddStudentOpen(false);
    setNewStudentForm({
      studentName: '',
      studentGrade: '10. Sınıf',
      studentSchool: '',
      studentPhone: '',
      studentEmail: '',
      targetCountry: 'Almanya, Hollanda',
      targetMajor: 'Bilgisayar Mühendisliği / Yapay Zeka',
      currentEnglishLevel: 'B2',
      parentName: '',
      parentPhone: '',
      assignedCoach: 'Akademi Yurt Dışı Danışmanı'
    });

    showToast(`${newStudent.studentName} başarıyla eklendi ve Yurt Dışı Hazırlık Portföyü oluşturuldu!`, 'success');
  };

  const handleSwitchStudent = (newId: string) => {
    setSelectedStudentId(newId);
    const found = internalStudents.find(s => s.id === newId);
    if (found && onSelectStudent) {
      onSelectStudent(found);
    }
  };

  const currentStepIndex = STEP_DEFINITIONS.findIndex(s => s.key === activeStep);

  const goToNextStep = () => {
    if (currentStepIndex < STEP_DEFINITIONS.length - 1) {
      setActiveStep(STEP_DEFINITIONS[currentStepIndex + 1].key);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goToPrevStep = () => {
    if (currentStepIndex > 0) {
      setActiveStep(STEP_DEFINITIONS[currentStepIndex - 1].key);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // If no student exists in the database
  if (!effectiveStudent) {
    return (
      <div className="space-y-8 animate-fade-in pb-16">
        {toast && (
          <NotificationToast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}

        {/* Empty State Banner */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-10 text-center max-w-2xl mx-auto space-y-6">
          <div className="w-20 h-20 rounded-3xl bg-blue-50 border border-blue-200/60 text-blue-600 flex items-center justify-center mx-auto shadow-inner">
            <Globe2 className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              Yurt Dışı Üniversite Hazırlık + Öğrenci Koçluğu
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed max-w-lg mx-auto">
              Sistemde henüz kayıtlı bir öğrenci bulunmamaktadır. 10. sınıftan 12. sınıfa kadar olan 17 adımlık yurt dışı üniversite kabul ve hazırlık sürecini başlatmak için yeni bir öğrenci kaydı oluşturabilirsiniz.
            </p>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => setIsAddStudentOpen(true)}
              className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-sm shadow-lg shadow-blue-200 flex items-center gap-2 mx-auto cursor-pointer transition-all transform hover:-translate-y-0.5"
            >
              <UserPlus className="w-5 h-5" /> Yeni Öğrenci Kaydı Oluştur
            </button>
          </div>
        </div>

        {/* Registration Modal */}
        {isAddStudentOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-slate-200 shadow-2xl space-y-5 animate-scale-up max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
                    <UserPlus className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-black text-slate-900">Yeni Öğrenci Ekle</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsAddStudentOpen(false)}
                  className="p-1 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveNewStudent} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Öğrenci Adı Soyadı <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={newStudentForm.studentName}
                    onChange={(e) => setNewStudentForm(prev => ({ ...prev, studentName: e.target.value }))}
                    placeholder="Örn: Selin Demir"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-hidden"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Sınıf Düzeyi</label>
                    <select
                      value={newStudentForm.studentGrade}
                      onChange={(e) => setNewStudentForm(prev => ({ ...prev, studentGrade: e.target.value }))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-hidden"
                    >
                      <option value="10. Sınıf">10. Sınıf</option>
                      <option value="11. Sınıf">11. Sınıf</option>
                      <option value="12. Sınıf">12. Sınıf</option>
                      <option value="Mezun / Gap Year">Mezun / Gap Year</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Mevcut İngilizce</label>
                    <select
                      value={newStudentForm.currentEnglishLevel}
                      onChange={(e) => setNewStudentForm(prev => ({ ...prev, currentEnglishLevel: e.target.value }))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-hidden"
                    >
                      <option value="A2 / Başlangıç">A2 / Başlangıç</option>
                      <option value="B1 / Orta">B1 / Orta</option>
                      <option value="B2 / İleri Orta">B2 / İleri Orta</option>
                      <option value="C1 / İleri">C1 / İleri</option>
                      <option value="C2 / Anadil Düzeyi">C2 / Anadil Düzeyi</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Okulu</label>
                  <input
                    type="text"
                    value={newStudentForm.studentSchool}
                    onChange={(e) => setNewStudentForm(prev => ({ ...prev, studentSchool: e.target.value }))}
                    placeholder="Örn: Robert Koleji / Kadıköy Anadolu Lisesi"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-hidden"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Hedef Ülkeler</label>
                    <input
                      type="text"
                      value={newStudentForm.targetCountry}
                      onChange={(e) => setNewStudentForm(prev => ({ ...prev, targetCountry: e.target.value }))}
                      placeholder="Örn: Hollanda, Almanya, İngiltere"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Hedef Bölüm</label>
                    <input
                      type="text"
                      value={newStudentForm.targetMajor}
                      onChange={(e) => setNewStudentForm(prev => ({ ...prev, targetMajor: e.target.value }))}
                      placeholder="Örn: Bilgisayar Mühendisliği"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Öğrenci Telefon</label>
                    <input
                      type="text"
                      value={newStudentForm.studentPhone}
                      onChange={(e) => setNewStudentForm(prev => ({ ...prev, studentPhone: e.target.value }))}
                      placeholder="05XX XXX XX XX"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Öğrenci E-posta</label>
                    <input
                      type="email"
                      value={newStudentForm.studentEmail}
                      onChange={(e) => setNewStudentForm(prev => ({ ...prev, studentEmail: e.target.value }))}
                      placeholder="ornek@gmail.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-hidden"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Veli Adı Soyadı</label>
                    <input
                      type="text"
                      value={newStudentForm.parentName}
                      onChange={(e) => setNewStudentForm(prev => ({ ...prev, parentName: e.target.value }))}
                      placeholder="Örn: Ahmet Demir"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-hidden"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">Veli Telefon</label>
                    <input
                      type="text"
                      value={newStudentForm.parentPhone}
                      onChange={(e) => setNewStudentForm(prev => ({ ...prev, parentPhone: e.target.value }))}
                      placeholder="05XX XXX XX XX"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-hidden"
                    />
                  </div>
                </div>

                <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsAddStudentOpen(false)}
                    className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                  >
                    İptal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-100 cursor-pointer flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" /> Öğrenciyi Kaydet
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in pb-16">
      
      {/* Toast Feedback */}
      {toast && (
        <NotificationToast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmDeleteModal
        isOpen={deleteModal.isOpen}
        title={deleteModal.title}
        itemName={deleteModal.itemName}
        onConfirm={() => {
          deleteModal.onConfirm();
          setDeleteModal(prev => ({ ...prev, isOpen: false }));
        }}
        onCancel={() => setDeleteModal(prev => ({ ...prev, isOpen: false }))}
      />

      {/* Top Identity, Progress Bar & Quick Action Bar */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black uppercase tracking-wider text-slate-700">
              Yurt Dışı Üniversite Hazırlık & Portföy Yönetimi
            </span>
            <span className="px-2 py-0.5 rounded-md bg-purple-100 text-purple-800 text-[10px] font-bold">
              10-12. Sınıf
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Quick Student Switcher */}
            {internalStudents.length > 1 && (
              <select
                value={effectiveStudent.id}
                onChange={(e) => handleSwitchStudent(e.target.value)}
                className="bg-white border border-slate-200 text-slate-800 text-xs font-bold rounded-xl px-3 py-2 outline-hidden focus:ring-2 focus:ring-blue-500 cursor-pointer shadow-2xs"
              >
                {internalStudents.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.studentName} ({s.studentGrade || 'Sınıf Belirtilmemiş'})
                  </option>
                ))}
              </select>
            )}

            <button
              type="button"
              onClick={() => setIsAddStudentOpen(true)}
              className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs cursor-pointer transition-all"
            >
              <Plus className="w-3.5 h-3.5" /> Yeni Öğrenci
            </button>
          </div>
        </div>

        <StudentAbroadHeader
          student={effectiveStudent}
          bundle={bundle}
          studentsList={internalStudents}
          onSelectStudent={handleSwitchStudent}
        />
      </div>

      {/* 17-Step Nav Tabs Bar */}
      <div className="bg-white rounded-3xl p-3 border border-slate-200/80 shadow-xs">
        <div className="flex items-center justify-between px-3 py-2 border-b border-slate-100 mb-2">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-black uppercase tracking-wider text-slate-800">
              Süreç Adımları (10. Sınıf - 12. Sınıf Mezuniyet)
            </span>
          </div>
          <span className="text-xs font-black text-blue-600 bg-blue-50 px-2.5 py-1 rounded-xl">
            Aktif: {STEP_DEFINITIONS[currentStepIndex]?.numberLabel} - {STEP_DEFINITIONS[currentStepIndex]?.label}
          </span>
        </div>

        {/* Scrollable Step Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-thin">
          {STEP_DEFINITIONS.map((step, idx) => {
            const Icon = step.icon;
            const isActive = activeStep === step.key;

            return (
              <button
                key={step.key}
                type="button"
                onClick={() => {
                  setActiveStep(step.key);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-black whitespace-nowrap transition-all cursor-pointer shrink-0 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-200 scale-102'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-100'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{step.numberLabel}</span>
                <span className={`text-[11px] font-semibold hidden md:inline ${isActive ? 'text-blue-100' : 'text-slate-500'}`}>
                  {step.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main View Renderer */}
      <div className="min-h-[500px]">
        {activeStep === 'dashboard' && (
          <AbroadDashboardView
            student={effectiveStudent}
            bundle={bundle}
            onNavigateStep={(stepKey) => {
              setActiveStep(stepKey);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeStep === 'initialProfile' && (
          <InitialProfileView
            student={effectiveStudent}
            initialProfile={bundle.initialProfile}
            onProfileUpdated={refreshData}
            showToast={showToast}
          />
        )}

        {activeStep === 'selfDiscovery' && (
          <SelfDiscoveryView
            student={effectiveStudent}
            initialRecord={bundle.selfDiscovery}
            onRecordUpdated={refreshData}
            showToast={showToast}
          />
        )}

        {activeStep === 'careerExploration' && (
          <CareerExplorationView
            student={effectiveStudent}
            careers={bundle.careerExploration}
            onUpdated={refreshData}
            showToast={showToast}
            onRequestDeleteConfirm={handleRequestDeleteConfirm}
          />
        )}

        {activeStep === 'degreeDecision' && (
          <DegreeDecisionView
            student={effectiveStudent}
            degrees={bundle.degreeDecisions}
            summary={bundle.degreeSummary}
            onUpdated={refreshData}
            showToast={showToast}
            onRequestDeleteConfirm={handleRequestDeleteConfirm}
          />
        )}

        {activeStep === 'countryPreferences' && (
          <CountryPreferencesView
            student={effectiveStudent}
            initialRecord={bundle.countryPreferences}
            onRecordUpdated={refreshData}
            showToast={showToast}
          />
        )}

        {activeStep === 'academicTracking' && (
          <AbroadAcademicView
            student={effectiveStudent}
            courses={bundle.academicCourses}
            academicOverall={bundle.academicOverall}
            onUpdated={refreshData}
            showToast={showToast}
            onRequestDeleteConfirm={handleRequestDeleteConfirm}
          />
        )}

        {activeStep === 'englishTracking' && (
          <EnglishTrackingView
            student={effectiveStudent}
            initialRecord={bundle.englishTracking}
            onRecordUpdated={refreshData}
            showToast={showToast}
            onRequestDeleteConfirm={handleRequestDeleteConfirm}
          />
        )}

        {activeStep === 'activityProfile' && (
          <ActivityProfileView
            student={effectiveStudent}
            activities={bundle.activities}
            onUpdated={refreshData}
            showToast={showToast}
            onRequestDeleteConfirm={handleRequestDeleteConfirm}
          />
        )}

        {activeStep === 'universityResearch' && (
          <UniversityResearchView
            student={effectiveStudent}
            universities={bundle.universityResearch}
            onUpdated={refreshData}
            showToast={showToast}
            onRequestDeleteConfirm={handleRequestDeleteConfirm}
          />
        )}

        {activeStep === 'finalUniversityList' && (
          <FinalUniversityListView
            student={effectiveStudent}
            applications={bundle.finalApplications}
            onUpdated={refreshData}
            showToast={showToast}
            onRequestDeleteConfirm={handleRequestDeleteConfirm}
          />
        )}

        {activeStep === 'examSchedule' && (
          <ExamStandardTrackingView
            student={effectiveStudent}
            exams={bundle.standardExams}
            onUpdated={refreshData}
            showToast={showToast}
            onRequestDeleteConfirm={handleRequestDeleteConfirm}
          />
        )}

        {activeStep === 'applicationMaterials' && (
          <ApplicationMaterialsView
            student={effectiveStudent}
            documents={bundle.documents}
            onUpdated={refreshData}
            showToast={showToast}
            onRequestDeleteConfirm={handleRequestDeleteConfirm}
          />
        )}

        {activeStep === 'motivationEssay' && (
          <MotivationLetterTrackingView
            student={effectiveStudent}
            essays={bundle.essays}
            onUpdated={refreshData}
            showToast={showToast}
            onRequestDeleteConfirm={handleRequestDeleteConfirm}
          />
        )}

        {activeStep === 'scholarshipBudget' && (
          <ScholarshipBudgetPlanningView
            student={effectiveStudent}
            scholarships={bundle.scholarships}
            annualCost={bundle.annualCost}
            onUpdated={refreshData}
            showToast={showToast}
            onRequestDeleteConfirm={handleRequestDeleteConfirm}
          />
        )}

        {activeStep === 'interviewPrep' && (
          <InterviewPreparationView
            student={effectiveStudent}
            interviews={bundle.interviews}
            onUpdated={refreshData}
            showToast={showToast}
            onRequestDeleteConfirm={handleRequestDeleteConfirm}
          />
        )}

        {activeStep === 'visaAccommodation' && (
          <VisaAccommodationTrackingView
            student={effectiveStudent}
            visaRecord={bundle.visaProcess}
            accommodations={bundle.accommodations}
            onUpdated={refreshData}
            showToast={showToast}
            onRequestDeleteConfirm={handleRequestDeleteConfirm}
          />
        )}

        {activeStep === 'finalDecision' && (
          <FinalDecisionRegistrationView
            student={effectiveStudent}
            initialRecord={bundle.finalDecision}
            applications={bundle.finalApplications}
            onRecordUpdated={refreshData}
            showToast={showToast}
          />
        )}
      </div>

      {/* Bottom Step Navigation Bar */}
      <div className="flex items-center justify-between bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs">
        <button
          type="button"
          disabled={currentStepIndex === 0}
          onClick={goToPrevStep}
          className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1.5 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" /> Önceki Adım
        </button>

        <div className="text-center hidden sm:block">
          <span className="text-[11px] font-bold text-slate-400">
            Adım {currentStepIndex + 1} / {STEP_DEFINITIONS.length}
          </span>
          <p className="text-xs font-black text-slate-800">
            {STEP_DEFINITIONS[currentStepIndex]?.label}
          </p>
        </div>

        <button
          type="button"
          disabled={currentStepIndex === STEP_DEFINITIONS.length - 1}
          onClick={goToNextStep}
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1.5 cursor-pointer shadow-md shadow-blue-100"
        >
          Sonraki Adım <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Add New Student Modal */}
      {isAddStudentOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-slate-200 shadow-2xl space-y-5 animate-scale-up max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
                  <UserPlus className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-black text-slate-900">Yeni Öğrenci Ekle</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsAddStudentOpen(false)}
                className="p-1 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveNewStudent} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Öğrenci Adı Soyadı <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={newStudentForm.studentName}
                  onChange={(e) => setNewStudentForm(prev => ({ ...prev, studentName: e.target.value }))}
                  placeholder="Örn: Selin Demir"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-hidden"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Sınıf Düzeyi</label>
                  <select
                    value={newStudentForm.studentGrade}
                    onChange={(e) => setNewStudentForm(prev => ({ ...prev, studentGrade: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-hidden"
                  >
                    <option value="10. Sınıf">10. Sınıf</option>
                    <option value="11. Sınıf">11. Sınıf</option>
                    <option value="12. Sınıf">12. Sınıf</option>
                    <option value="Mezun / Gap Year">Mezun / Gap Year</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Mevcut İngilizce</label>
                  <select
                    value={newStudentForm.currentEnglishLevel}
                    onChange={(e) => setNewStudentForm(prev => ({ ...prev, currentEnglishLevel: e.target.value }))}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-hidden"
                  >
                    <option value="A2 / Başlangıç">A2 / Başlangıç</option>
                    <option value="B1 / Orta">B1 / Orta</option>
                    <option value="B2 / İleri Orta">B2 / İleri Orta</option>
                    <option value="C1 / İleri">C1 / İleri</option>
                    <option value="C2 / Anadil Düzeyi">C2 / Anadil Düzeyi</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Okulu</label>
                <input
                  type="text"
                  value={newStudentForm.studentSchool}
                  onChange={(e) => setNewStudentForm(prev => ({ ...prev, studentSchool: e.target.value }))}
                  placeholder="Örn: Robert Koleji / Kadıköy Anadolu Lisesi"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-hidden"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Hedef Ülkeler</label>
                  <input
                    type="text"
                    value={newStudentForm.targetCountry}
                    onChange={(e) => setNewStudentForm(prev => ({ ...prev, targetCountry: e.target.value }))}
                    placeholder="Örn: Hollanda, Almanya, İngiltere"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Hedef Bölüm</label>
                  <input
                    type="text"
                    value={newStudentForm.targetMajor}
                    onChange={(e) => setNewStudentForm(prev => ({ ...prev, targetMajor: e.target.value }))}
                    placeholder="Örn: Bilgisayar Mühendisliği"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Öğrenci Telefon</label>
                  <input
                    type="text"
                    value={newStudentForm.studentPhone}
                    onChange={(e) => setNewStudentForm(prev => ({ ...prev, studentPhone: e.target.value }))}
                    placeholder="05XX XXX XX XX"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Öğrenci E-posta</label>
                  <input
                    type="email"
                    value={newStudentForm.studentEmail}
                    onChange={(e) => setNewStudentForm(prev => ({ ...prev, studentEmail: e.target.value }))}
                    placeholder="ornek@gmail.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Veli Adı Soyadı</label>
                  <input
                    type="text"
                    value={newStudentForm.parentName}
                    onChange={(e) => setNewStudentForm(prev => ({ ...prev, parentName: e.target.value }))}
                    placeholder="Örn: Ahmet Demir"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Veli Telefon</label>
                  <input
                    type="text"
                    value={newStudentForm.parentPhone}
                    onChange={(e) => setNewStudentForm(prev => ({ ...prev, parentPhone: e.target.value }))}
                    placeholder="05XX XXX XX XX"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-hidden"
                  />
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddStudentOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-100 cursor-pointer flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" /> Öğrenciyi Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
