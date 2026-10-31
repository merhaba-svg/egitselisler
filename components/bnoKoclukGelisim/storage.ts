import {
  BnoProgramId,
  BnoProgramStatus,
  BnoStudentScorecard,
  BnoCoachingSession,
  BnoParentReport,
  BnoProgramApplication
} from './types';
import { DEFAULT_SCORECARD_SCORES } from './data';

const ENROLLMENTS_KEY = 'bno_student_programs';
const APPLICATIONS_KEY = 'bno_program_applications';

export interface StudentProgramEnrollment {
  id: string;
  studentId: string;
  studentName: string;
  programId: BnoProgramId;
  programTitle: string;
  startDate: string;
  endDate?: string;
  assignedCoach: string;
  status: BnoProgramStatus;
  notes?: string;
  updatedAt: string;
}

// ----------------------------------------------------
// ENROLLMENT STORAGE
// ----------------------------------------------------
export const getStudentEnrollments = (): StudentProgramEnrollment[] => {
  try {
    const raw = localStorage.getItem(ENROLLMENTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.error('Error reading bno enrollments', e);
    return [];
  }
};

export const getStudentEnrollment = (studentId: string): StudentProgramEnrollment | null => {
  const all = getStudentEnrollments();
  return all.find(e => e.studentId === studentId) || null;
};

export const saveStudentEnrollment = (enrollment: StudentProgramEnrollment): void => {
  const all = getStudentEnrollments();
  const existingIdx = all.findIndex(e => e.studentId === enrollment.studentId);
  if (existingIdx >= 0) {
    all[existingIdx] = { ...enrollment, updatedAt: new Date().toISOString() };
  } else {
    all.push({ ...enrollment, updatedAt: new Date().toISOString() });
  }
  localStorage.setItem(ENROLLMENTS_KEY, JSON.stringify(all));

  // Sync to yuka_crm_students
  syncEnrollmentToMainStudent(enrollment);
};

export const deleteStudentEnrollment = (studentId: string): void => {
  const all = getStudentEnrollments();
  const filtered = all.filter(e => e.studentId !== studentId);
  localStorage.setItem(ENROLLMENTS_KEY, JSON.stringify(filtered));
};

const syncEnrollmentToMainStudent = (enrollment: StudentProgramEnrollment): void => {
  try {
    const raw = localStorage.getItem('yuka_crm_students');
    if (!raw) return;
    const students = JSON.parse(raw);
    if (!Array.isArray(students)) return;

    const idx = students.findIndex((s: any) => s.id === enrollment.studentId);
    if (idx >= 0) {
      students[idx] = {
        ...students[idx],
        bnoProgramId: enrollment.programId,
        bnoProgramStatus: enrollment.status,
        bnoStartDate: enrollment.startDate,
        bnoEndDate: enrollment.endDate || '',
        bnoCoach: enrollment.assignedCoach,
        programName: enrollment.programTitle,
        statusTag: enrollment.status === 'Aktif' ? 'Görüşme Sürecinde' : students[idx].statusTag
      };
      localStorage.setItem('yuka_crm_students', JSON.stringify(students));
    }
  } catch (e) {
    console.error('Error syncing enrollment to main student', e);
  }
};

// ----------------------------------------------------
// SCORECARD STORAGE
// ----------------------------------------------------
export const getStudentScorecard = (studentId: string, programId: BnoProgramId = 'bno-lise'): BnoStudentScorecard => {
  const key = `bno_development_scores_${studentId}`;
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.scores) return parsed;
    }
  } catch (e) {
    console.error('Error reading scorecard', e);
  }

  // Return initial template
  return {
    id: 'scorecard-' + studentId,
    studentId,
    programId,
    updatedAt: new Date().toISOString(),
    scores: JSON.parse(JSON.stringify(DEFAULT_SCORECARD_SCORES)),
    coachEvaluationNotes: '',
    targetPriorities: [
      'Haftalık ders çalışma rutini oturtulması',
      'Deneme analizi ile hata türlerinin ayrıştırılması',
      'Hedef ve vizyon netleştirme'
    ]
  };
};

export const saveStudentScorecard = (scorecard: BnoStudentScorecard): void => {
  const key = `bno_development_scores_${scorecard.studentId}`;
  const updated = {
    ...scorecard,
    updatedAt: new Date().toISOString()
  };
  localStorage.setItem(key, JSON.stringify(updated));
};

// ----------------------------------------------------
// COACHING SESSIONS STORAGE
// ----------------------------------------------------
export const getStudentSessions = (studentId: string): BnoCoachingSession[] => {
  const key = `bno_coaching_sessions_${studentId}`;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.error('Error reading sessions', e);
    return [];
  }
};

export const saveStudentSession = (session: BnoCoachingSession): void => {
  const key = `bno_coaching_sessions_${session.studentId}`;
  const sessions = getStudentSessions(session.studentId);
  const existingIdx = sessions.findIndex(s => s.id === session.id);
  if (existingIdx >= 0) {
    sessions[existingIdx] = session;
  } else {
    sessions.unshift(session);
  }
  localStorage.setItem(key, JSON.stringify(sessions));
};

export const deleteStudentSession = (studentId: string, sessionId: string): void => {
  const key = `bno_coaching_sessions_${studentId}`;
  const sessions = getStudentSessions(studentId);
  const filtered = sessions.filter(s => s.id !== sessionId);
  localStorage.setItem(key, JSON.stringify(filtered));
};

// ----------------------------------------------------
// PARENT REPORTS STORAGE
// ----------------------------------------------------
export const getStudentReports = (studentId: string): BnoParentReport[] => {
  const key = `bno_reports_${studentId}`;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.error('Error reading reports', e);
    return [];
  }
};

export const saveStudentReport = (report: BnoParentReport): void => {
  const key = `bno_reports_${report.studentId}`;
  const reports = getStudentReports(report.studentId);
  const existingIdx = reports.findIndex(r => r.id === report.id);
  if (existingIdx >= 0) {
    reports[existingIdx] = report;
  } else {
    reports.unshift(report);
  }
  localStorage.setItem(key, JSON.stringify(reports));
};

export const deleteStudentReport = (studentId: string, reportId: string): void => {
  const key = `bno_reports_${studentId}`;
  const reports = getStudentReports(studentId);
  const filtered = reports.filter(r => r.id !== reportId);
  localStorage.setItem(key, JSON.stringify(filtered));
};

// ----------------------------------------------------
// APPLICATIONS / CONSULTATION REQUESTS
// ----------------------------------------------------
export const getProgramApplications = (): BnoProgramApplication[] => {
  try {
    const raw = localStorage.getItem(APPLICATIONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.error('Error reading applications', e);
    return [];
  }
};

export const saveProgramApplication = (app: BnoProgramApplication): void => {
  const applications = getProgramApplications();
  applications.unshift(app);
  localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(applications));
};

export const updateProgramApplicationStatus = (appId: string, status: BnoProgramApplication['status']): void => {
  const applications = getProgramApplications();
  const target = applications.find(a => a.id === appId);
  if (target) {
    target.status = status;
    localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(applications));
  }
};

export const deleteProgramApplication = (appId: string): void => {
  const applications = getProgramApplications();
  const filtered = applications.filter(a => a.id !== appId);
  localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(filtered));
};
