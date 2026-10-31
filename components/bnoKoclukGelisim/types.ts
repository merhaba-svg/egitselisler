// Types for BNO Koçluk Gelişim Programları Module

export type BnoProgramId = 'bno-lise' | 'bno-global' | 'bno-lgs';

export type BnoProgramStatus = 
  | 'Ön Görüşme'
  | 'Başlangıç Analizi'
  | 'Aktif'
  | 'Beklemede'
  | 'Tamamlandı'
  | 'Ayrıldı';

export interface BnoProgramDefinition {
  id: BnoProgramId;
  code: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  targetAudience: string;
  targetGrades: string[];
  mainMessage: string;
  purpose: string;
  accentColor: string;
  accentBadge: string;
  themeGradient: string;
  top5Features: string[];
  modules: {
    number: number;
    title: string;
    description: string;
    items: string[];
  }[];
  gradeRoadmap: {
    grade: string;
    title: string;
    focusItems: string[];
  }[];
  studentGains: string[];
  meetingSystemSummary: string;
  parentSupportSummary: string;
  suggestedFee?: string;
}

// ----------------------------------------------------
// BNO GELİŞİM KARNESİ (Scorecard)
// ----------------------------------------------------
export interface BnoScorecardCategory {
  key: string;
  title: string;
  description: string;
}

export interface BnoStudentScorecard {
  id: string;
  studentId: string;
  programId: BnoProgramId;
  updatedAt: string;
  scores: {
    academicPerformance: { initial: number; midterm: number; final: number };
    selfDiscipline: { initial: number; midterm: number; final: number };
    timeManagement: { initial: number; midterm: number; final: number };
    motivation: { initial: number; midterm: number; final: number };
    focusAttention: { initial: number; midterm: number; final: number };
    targetClarity: { initial: number; midterm: number; final: number };
    responsibility: { initial: number; midterm: number; final: number };
    selfAwareness: { initial: number; midterm: number; final: number };
    careerMajorAwareness: { initial: number; midterm: number; final: number };
    englishProgress: { initial: number; midterm: number; final: number };
    examManagement: { initial: number; midterm: number; final: number };
  };
  coachEvaluationNotes?: string;
  targetPriorities?: string[];
}

// ----------------------------------------------------
// GÖRÜŞME VE TAKİP (Coaching Sessions)
// ----------------------------------------------------
export interface BnoCoachingSession {
  id: string;
  studentId: string;
  programId: BnoProgramId;
  sessionDate: string;
  durationMinutes: number;
  sessionTopic: string;
  previousPeriodStatus: string;
  completedTasks: string[];
  incompleteTasks: string[];
  coachNote: string;
  newGoals: string[];
  newTasks: string[];
  nextMeetingDate: string;
  createdAt: string;
}

// ----------------------------------------------------
// VELİ RAPORU (Parent Report)
// ----------------------------------------------------
export interface BnoParentReport {
  id: string;
  studentId: string;
  studentName: string;
  programId: BnoProgramId;
  programTitle: string;
  reportDate: string;
  termPeriod: string; // örn: "2025-2026 Güz Dönemi", "1. Çeyrek"
  academicStatus: string;
  studiedAreas: string;
  observedProgress: string;
  taskCompletionRate: number; // 0 - 100
  motivationLevel: string; // örn: "Yüksek", "Orta", "Çok Yüksek"
  attentionFocusLevel: string; // örn: "Belirgin İlerleme"
  goalTrackingNotes: string;
  coachComment: string;
  nextPeriodPriorities: string;
  createdAt: string;
}

// ----------------------------------------------------
// BAŞVURU / ÖN GÖRÜŞME TALEP (Program Applications)
// ----------------------------------------------------
export interface BnoProgramApplication {
  id: string;
  programId: BnoProgramId;
  programTitle: string;
  studentName: string;
  studentGrade: string;
  studentSchool?: string;
  parentName: string;
  parentPhone: string;
  studentEmail?: string;
  type: 'program_application' | 'consultation_request';
  currentChallenges?: string;
  status: 'Yeni' | 'Görüşme Planlandı' | 'Kayıt Yapıldı' | 'İptal';
  notes?: string;
  createdAt: string;
}

// ----------------------------------------------------
// DİNAMİK PROGRAM VERİLERİ (Specific Workspace Records)
// ----------------------------------------------------
export interface BnoLiseWorkspaceData {
  studentAnalysis: {
    academicStatus: string;
    studyHabit: string;
    timeManagement: string;
    motivation: string;
    focusLevel: string;
  };
  strengthsAndCharacter: {
    strengths: string[];
    interests: string[];
    skills: string[];
    values: string[];
    growthAreas: string[];
  };
  careerExploration: {
    targetCareers: string[];
    careerMatrixNotes: string;
  };
  majorExploration: {
    targetMajors: string[];
    alternativeMajors: string[];
  };
  academicGoals: {
    subject: string;
    targetNet: string;
    weeklyTasks: string[];
  }[];
  readingProgress: {
    wpm: number;
    comprehensionRate: number;
    practiceNotes: string;
  };
  personalDevelopment: {
    disciplineGoal: string;
    anxietyManagementNotes: string;
  };
  uniPreparation: {
    targetUniversities: string[];
    tytAytStrategy: string;
  };
}

export interface BnoGlobalWorkspaceData {
  targetCountries: string[];
  targetMajors: string[];
  englishLevel: {
    current: string;
    target: string;
    examType: string;
    targetScore: string;
    actualScore?: string;
    examDate?: string;
  };
  profileBuilding: {
    projects: string[];
    clubs: string[];
    competitions: string[];
    volunteerWork: string[];
  };
  universityShortlist: {
    id: string;
    name: string;
    country: string;
    major: string;
    category: 'Reach' | 'Match' | 'Safety';
    status: 'Hazırlanıyor' | 'Gönderildi' | 'Ek Belge İstendi' | 'İnceleniyor' | 'Mülakat' | 'Kabul' | 'Şartlı Kabul' | 'Waitlist' | 'Red';
    deadline: string;
    notes?: string;
  }[];
  applicationDocs: {
    cvReady: boolean;
    personalStatementStatus: 'Başlanmadı' | 'Taslak' | 'Revizyonda' | 'Tamamlandı';
    essayCount: number;
    referenceLettersReady: boolean;
  };
}

export interface BnoLgsWorkspaceData {
  academicStatus: {
    subjects: { name: string; currentNet: number; targetNet: number }[];
  };
  readingAndParagraph: {
    readingSpeedWpm: number;
    comprehensionRate: number;
    paragraphAccuracyRate: number;
  };
  mockExamAnalysis: {
    id: string;
    examName: string;
    date: string;
    totalNet: number;
    errorDistribution: {
      knowledge: number;
      attention: number;
      misread: number;
      timeRanOut: number;
      calculation: number;
      indecision: number;
      anxiety: number;
    };
  }[];
  weeklyStudyPlan: {
    dailyTargetHours: number;
    weeklyQuestionTarget: number;
    completedQuestions: number;
  };
  parentReportsHistory: string[];
}
