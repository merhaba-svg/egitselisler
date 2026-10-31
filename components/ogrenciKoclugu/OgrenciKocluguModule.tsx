import React, { useState, useEffect, useCallback } from 'react';
import { 
  CoachingPortalTab, 
  ExtendedCoachingStudent 
} from './types';
import { 
  getStoredStudents, 
  saveStoredStudents,
  deleteStoredStudent,
  clearAllStoredStudents
} from './constants';
import { CoachingNavHeader } from './CoachingNavHeader';
import { DashboardView } from './DashboardView';
import { StudentsListView } from './StudentsListView';
import { StudentDetailView } from './StudentDetailView';
import { SessionsView } from './SessionsView';
import { WeeklyPlanView } from './WeeklyPlanView';
import { GoalsView } from './GoalsView';
import { TasksView } from './TasksView';
import { AcademicRecordsView } from './AcademicRecordsView';
import { ExamResultsView } from './ExamResultsView';
import { ReportsView } from './ReportsView';
import { TwelveWeekProgramView } from './TwelveWeekProgramView';
import { PotentialDiscoveryView } from './PotentialDiscoveryView';
import { NewStudentModal } from './NewStudentModal';
import { AbroadCoachingModule } from '../yurtDisiKocluk/AbroadCoachingModule';

export const OgrenciKocluguModule: React.FC = () => {
  const [students, setStudents] = useState<ExtendedCoachingStudent[]>([]);
  const [activeTab, setActiveTab] = useState<CoachingPortalTab>('panel');
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isNewStudentModalOpen, setIsNewStudentModalOpen] = useState(false);

  const refreshStudents = useCallback(() => {
    const loaded = getStoredStudents() || [];
    setStudents(loaded);
    if (loaded.length > 0) {
      setSelectedStudentId(prev => (prev && loaded.some(s => s.id === prev) ? prev : loaded[0].id));
    } else {
      setSelectedStudentId(null);
    }
  }, []);

  // Initialize stored students on mount and listen to storage events
  useEffect(() => {
    refreshStudents();
    const handleStorageChange = () => refreshStudents();
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [refreshStudents]);

  const handleUpdateStudent = (updatedStudent: ExtendedCoachingStudent) => {
    const newStudents = (students || []).map(s => s.id === updatedStudent.id ? updatedStudent : s);
    setStudents(newStudents);
    saveStoredStudents(newStudents);
  };

  const handleCreateStudent = (newStudent: ExtendedCoachingStudent) => {
    const newStudents = [newStudent, ...(students || [])];
    setStudents(newStudents);
    saveStoredStudents(newStudents);
    setSelectedStudentId(newStudent.id);
  };

  const handleArchiveStudent = (id: string) => {
    const newStudents = (students || []).map(s => s.id === id ? { ...s, isArchived: !s.isArchived } : s);
    setStudents(newStudents);
    saveStoredStudents(newStudents);
  };

  const handleDeleteStudent = (id: string) => {
    const target = students.find(s => s.id === id);
    const confirmed = window.confirm(
      `"${target?.studentName || 'Seçili'}" adlı öğrenciyi ve tüm koçluk/gelişim kayıtlarını silmek istediğinize emin misiniz? Bu işlem geri alınamaz.`
    );
    if (!confirmed) return;

    const remaining = deleteStoredStudent(id);
    setStudents(remaining);
    if (selectedStudentId === id) {
      setSelectedStudentId(remaining.length > 0 ? remaining[0].id : null);
      if (activeTab === 'STUDENT_DETAIL') {
        setActiveTab('ogrenciler');
      }
    }
  };

  const handleClearAllStudents = () => {
    const confirmed = window.confirm(
      "DİKKAT: Aktif koçluk alan TÜM öğrenci listesi, oturum kayıtları, haftalık planlar, veli raporları ve tüm detaylar kalıcı olarak silinecektir. Emin misiniz?"
    );
    if (!confirmed) return;

    clearAllStoredStudents();
    setStudents([]);
    setSelectedStudentId(null);
    if (activeTab === 'STUDENT_DETAIL') {
      setActiveTab('ogrenciler');
    }
    alert("Aktif koçluk alan öğrenci listesi ve tüm bilgileri başarıyla silindi.");
  };

  const handleSelectStudentForDetail = (id: string) => {
    setSelectedStudentId(id);
    setActiveTab('STUDENT_DETAIL');
  };

  const safeStudents = students || [];
  const selectedStudent = safeStudents.find(s => s.id === selectedStudentId) || safeStudents[0];

  return (
    <div id="ogrenci-koclugu-master-module" className="space-y-6">
      
      {/* Module Top Navigation Header */}
      <CoachingNavHeader
        activeTab={activeTab}
        onSelectTab={(tab) => {
          if (tab === 'yeni_ogrenci') {
            setIsNewStudentModalOpen(true);
            return;
          }
          setActiveTab(tab);
        }}
        students={safeStudents}
        selectedStudentId={selectedStudentId}
        onSelectStudent={setSelectedStudentId}
        onOpenNewStudentModal={() => setIsNewStudentModalOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Dynamic View Display based on Active Tab */}
      <div className="min-h-[500px]">
        {(activeTab === 'DASHBOARD' || activeTab === 'panel') && (
          <DashboardView
            students={safeStudents}
            onSelectTab={setActiveTab}
            onNavigateToTab={setActiveTab}
            onSelectStudent={handleSelectStudentForDetail}
            onOpenNewStudentModal={() => setIsNewStudentModalOpen(true)}
          />
        )}

        {(activeTab === 'STUDENTS' || activeTab === 'ogrenciler' || activeTab === 'arsiv') && (
          <StudentsListView
            students={activeTab === 'arsiv' ? safeStudents.filter(s => s.isArchived) : safeStudents}
            onSelectStudent={handleSelectStudentForDetail}
            onOpenNewStudentModal={() => setIsNewStudentModalOpen(true)}
            onArchiveStudent={handleArchiveStudent}
            onDeleteStudent={handleDeleteStudent}
            onClearAllStudents={handleClearAllStudents}
          />
        )}

        {activeTab === 'STUDENT_DETAIL' && selectedStudent && (
          <StudentDetailView
            student={selectedStudent}
            onBack={() => setActiveTab('ogrenciler')}
            onUpdateStudent={handleUpdateStudent}
            onDeleteStudent={handleDeleteStudent}
          />
        )}

        {(activeTab === 'SESSIONS' || activeTab === 'gorusmeler' || activeTab === 'veli_gorusmeleri') && (
          <SessionsView
            students={safeStudents}
            selectedStudentId={selectedStudentId}
            onSelectStudent={setSelectedStudentId}
            onUpdateStudent={handleUpdateStudent}
          />
        )}

        {(activeTab === 'WEEKLY_PLAN' || activeTab === 'haftalik_plan') && (
          <WeeklyPlanView
            students={safeStudents}
            selectedStudentId={selectedStudentId}
            onSelectStudent={setSelectedStudentId}
            onUpdateStudent={handleUpdateStudent}
          />
        )}

        {(activeTab === 'GOALS' || activeTab === 'hedefler') && (
          <GoalsView
            students={safeStudents}
            selectedStudentId={selectedStudentId}
            onSelectStudent={setSelectedStudentId}
            onUpdateStudent={handleUpdateStudent}
          />
        )}

        {(activeTab === 'TASKS' || activeTab === 'gorevler') && (
          <TasksView
            students={safeStudents}
            selectedStudentId={selectedStudentId}
            onSelectStudent={setSelectedStudentId}
            onUpdateStudent={handleUpdateStudent}
          />
        )}

        {(activeTab === 'ACADEMIC' || activeTab === 'akademik_takip') && (
          <AcademicRecordsView
            students={safeStudents}
            selectedStudentId={selectedStudentId}
            onSelectStudent={setSelectedStudentId}
            onUpdateStudent={handleUpdateStudent}
          />
        )}

        {(activeTab === 'EXAMS' || activeTab === 'denemeler') && (
          <ExamResultsView
            students={safeStudents}
            selectedStudentId={selectedStudentId}
            onSelectStudent={setSelectedStudentId}
            onUpdateStudent={handleUpdateStudent}
          />
        )}

        {(activeTab === 'REPORTS' || activeTab === 'veli_raporlari' || activeTab === 'gelisim_raporlari' || activeTab === 'formlar') && (
          <ReportsView
            students={safeStudents}
            selectedStudentId={selectedStudentId}
            onSelectStudent={setSelectedStudentId}
          />
        )}

        {(activeTab === 'PROGRAM_12_WEEKS' || activeTab === 'gelisim_alanlari') && (
          <TwelveWeekProgramView
            students={safeStudents}
            selectedStudentId={selectedStudentId}
            onSelectStudent={setSelectedStudentId}
            onUpdateStudent={handleUpdateStudent}
          />
        )}

        {(activeTab === 'POTENTIAL' || activeTab === 'potansiyel_kesif') && (
          <PotentialDiscoveryView
            students={safeStudents}
            selectedStudentId={selectedStudentId}
            onSelectStudent={setSelectedStudentId}
            onUpdateStudent={handleUpdateStudent}
          />
        )}

        {(activeTab === 'YURT_DISI_KOCLUK' || activeTab === 'yurt_disi_kocluk') && (
          <AbroadCoachingModule
            initialStudentId={selectedStudentId || (safeStudents[0]?.id)}
            onStudentUpdated={handleUpdateStudent}
          />
        )}
      </div>

      {/* New Student Registration Modal */}
      {isNewStudentModalOpen && (
        <NewStudentModal
          isOpen={isNewStudentModalOpen}
          onClose={() => setIsNewStudentModalOpen(false)}
          onSave={handleCreateStudent}
        />
      )}

    </div>
  );
};
