// ====================================================
// YURT DIŞI ÜNİVERSİTE HAZIRLIK + ÖĞRENCİ KOÇLUĞU
// Storage & Persistence Layer - Eğitsel İşler Akademisi
// ====================================================

import {
  AbroadStudentBundle,
  StudentAbroadBundle,
  InternationalStudentProfile,
  SelfDiscoveryRecord,
  CareerExplorationItem,
  CareerExplorationSummary,
  DegreeOptionItem,
  DegreeDecisionSummary,
  CountryPreferenceRecord,
  CourseGradeTrackingItem,
  AcademicOverallTracking,
  EnglishTrackingRecord,
  StandardExamItem,
  StudentActivityItem,
  UniversityResearchItem,
  MotivationEssayItem,
  ApplicationDocumentItem,
  RoadmapMilestoneItem,
  AbroadCoachingSession,
  ApplicationChecklistRecord,
  UniversityApplicationItem,
  FinalUniversityApplicationItem,
  ScholarshipItem,
  AnnualCostCalculation,
  InterviewPrepItem,
  FinalDecisionRegistrationRecord,
  VisaProcessRecord,
  AccommodationItem,
  DecisionMatrixItem,
  DecisionMatrixSummary,
  AbroadDocumentItem,
  AbroadProgressStageStatus,
  PreferenceCriteriaScores
} from './types';
import { ExtendedCoachingStudent } from '../ogrenciKoclugu/types';
import { getStoredStudents, saveStoredStudents } from '../ogrenciKoclugu/constants';

const ABROAD_BUNDLE_PREFIX = 'abroad_bundle_';

// Default 10-12. Sınıf Yol Haritası Milestones
export function getDefaultRoadmapMilestones(studentId: string): RoadmapMilestoneItem[] {
  return [
    // 10. SINIF
    {
      id: `rm-${studentId}-10-1`,
      studentId,
      phase: 'GRADE_10',
      phaseTitle: '10. Sınıf',
      title: 'Başlangıç Profili',
      description: 'Öğrencinin beklentileri, güçlü yönleri ve yurt dışı vizyonunun belirlenmesi.',
      status: 'Bekliyor',
      orderIndex: 1
    },
    {
      id: `rm-${studentId}-10-2`,
      studentId,
      phase: 'GRADE_10',
      phaseTitle: '10. Sınıf',
      title: 'Kendini Tanıma',
      description: 'Bilişsel beceriler, değerler ve çalışma tercihlerinin analizi.',
      status: 'Bekliyor',
      orderIndex: 2
    },
    {
      id: `rm-${studentId}-10-3`,
      studentId,
      phase: 'GRADE_10',
      phaseTitle: '10. Sınıf',
      title: 'Güçlü Yönler',
      description: 'Öğrencinin en doğal ve başarılı olduğu alanların haritalandırılması.',
      status: 'Bekliyor',
      orderIndex: 3
    },
    {
      id: `rm-${studentId}-10-4`,
      studentId,
      phase: 'GRADE_10',
      phaseTitle: '10. Sınıf',
      title: 'Meslek Alanı Keşfi',
      description: 'Potansiyel meslek kümeleri ve çalışma ortamlarının araştırılması.',
      status: 'Bekliyor',
      orderIndex: 4
    },
    {
      id: `rm-${studentId}-10-5`,
      studentId,
      phase: 'GRADE_10',
      phaseTitle: '10. Sınıf',
      title: 'İlk Bölüm Havuzu',
      description: 'Hedef mesleklere ulaştıracak lisans programı seçeneklerinin listelenmesi.',
      status: 'Bekliyor',
      orderIndex: 5
    },
    {
      id: `rm-${studentId}-10-6`,
      studentId,
      phase: 'GRADE_10',
      phaseTitle: '10. Sınıf',
      title: 'İlk Ülke Araştırması',
      description: 'Eğitim sistemi, dil, bütçe ve yaşam koşulları kriterlerine göre ülke havuzu.',
      status: 'Bekliyor',
      orderIndex: 6
    },
    {
      id: `rm-${studentId}-10-7`,
      studentId,
      phase: 'GRADE_10',
      phaseTitle: '10. Sınıf',
      title: 'Akademik Plan',
      description: 'Lise not ortalamasını (GPA) yüksek tutmak için dönemlik ders hedefleri.',
      status: 'Bekliyor',
      orderIndex: 7
    },
    {
      id: `rm-${studentId}-10-8`,
      studentId,
      phase: 'GRADE_10',
      phaseTitle: '10. Sınıf',
      title: 'İngilizce Plan',
      description: 'Mevcut dil seviyesinin tespiti ve B2/C1 hedefine yönelik haftalık çalışma rutini.',
      status: 'Bekliyor',
      orderIndex: 8
    },

    // 10. SINIF YAZI
    {
      id: `rm-${studentId}-10y-1`,
      studentId,
      phase: 'GRADE_10_SUMMER',
      phaseTitle: '10. Sınıf Yazı',
      title: 'İngilizce Geliştirme',
      description: 'Yoğunlaştırılmış okuma, kelime ve akademik yazma çalışmaları.',
      status: 'Bekliyor',
      orderIndex: 9
    },
    {
      id: `rm-${studentId}-10y-2`,
      studentId,
      phase: 'GRADE_10_SUMMER',
      phaseTitle: '10. Sınıf Yazı',
      title: 'Kurs / Proje',
      description: 'İlgi duyulan alanda online veya yerel sertifikalı proje tamamlama.',
      status: 'Bekliyor',
      orderIndex: 10
    },
    {
      id: `rm-${studentId}-10y-3`,
      studentId,
      phase: 'GRADE_10_SUMMER',
      phaseTitle: '10. Sınıf Yazı',
      title: 'Gönüllülük',
      description: 'Sosyal sorumluluk projelerinde aktif görev alma ve toplumsal etki yaratma.',
      status: 'Bekliyor',
      orderIndex: 11
    },
    {
      id: `rm-${studentId}-10y-4`,
      studentId,
      phase: 'GRADE_10_SUMMER',
      phaseTitle: '10. Sınıf Yazı',
      title: 'Yaz Okulu',
      description: 'Yurt içi veya yurt dışı akademik yaz okulu programına katılım.',
      status: 'Bekliyor',
      orderIndex: 12
    },
    {
      id: `rm-${studentId}-10y-5`,
      studentId,
      phase: 'GRADE_10_SUMMER',
      phaseTitle: '10. Sınıf Yazı',
      title: 'Bölümle İlgili Deneyim',
      description: 'Hedef mesleği uygulayan uzmanlarla gölgeleme (shadowing) veya kısa staj.',
      status: 'Bekliyor',
      orderIndex: 13
    },

    // 11. SINIF
    {
      id: `rm-${studentId}-11-1`,
      studentId,
      phase: 'GRADE_11',
      phaseTitle: '11. Sınıf',
      title: 'Meslek Alanını Daralt',
      description: 'Meslek karşılaştırma tablosu üzerinden kesin 1-2 odak mesleğe karar verme.',
      status: 'Bekliyor',
      orderIndex: 14
    },
    {
      id: `rm-${studentId}-11-2`,
      studentId,
      phase: 'GRADE_11',
      phaseTitle: '11. Sınıf',
      title: 'Bölüm Hedefini Netleştir',
      description: 'Üniversite ders planları ve kabul kriterleri incelenerek ana ve alternatif bölüm seçimi.',
      status: 'Bekliyor',
      orderIndex: 15
    },
    {
      id: `rm-${studentId}-11-3`,
      studentId,
      phase: 'GRADE_11',
      phaseTitle: '11. Sınıf',
      title: 'Üniversite Araştırması',
      description: 'Hedef ülkelerde kabul koşulları, burs ve yaşam maliyetleri araştırması.',
      status: 'Bekliyor',
      orderIndex: 16
    },
    {
      id: `rm-${studentId}-11-4`,
      studentId,
      phase: 'GRADE_11',
      phaseTitle: '11. Sınıf',
      title: 'Profil Geliştirme',
      description: 'Hedef bölümle doğrudan ilişkili kulüp liderliği, yarışma ve araştırma projeleri.',
      status: 'Bekliyor',
      orderIndex: 17
    },
    {
      id: `rm-${studentId}-11-5`,
      studentId,
      phase: 'GRADE_11',
      phaseTitle: '11. Sınıf',
      title: 'İngilizce Sınav Hazırlığı',
      description: 'IELTS / TOEFL / Duolingo deneme sınavları ve format odaklı antrenmanlar.',
      status: 'Bekliyor',
      orderIndex: 18
    },
    {
      id: `rm-${studentId}-11-6`,
      studentId,
      phase: 'GRADE_11',
      phaseTitle: '11. Sınıf',
      title: 'Uzun Üniversite Listesi',
      description: 'Zor, Hedef ve Güvenli kategorilerinde 10-15 üniversitelik geniş liste oluşturma.',
      status: 'Bekliyor',
      orderIndex: 19
    },

    // 11. SINIF YAZI
    {
      id: `rm-${studentId}-11y-1`,
      studentId,
      phase: 'GRADE_11_SUMMER',
      phaseTitle: '11. Sınıf Yazı',
      title: 'İngilizce Sınavı',
      description: 'Resmi IELTS / TOEFL / Duolingo sınavına girip hedef skoru belgelendirme.',
      status: 'Bekliyor',
      orderIndex: 20
    },
    {
      id: `rm-${studentId}-11y-2`,
      studentId,
      phase: 'GRADE_11_SUMMER',
      phaseTitle: '11. Sınıf Yazı',
      title: 'CV',
      description: 'Uluslararası akademik formatta tek sayfalık öğrenci özgeçmişi tasarımı.',
      status: 'Bekliyor',
      orderIndex: 21
    },
    {
      id: `rm-${studentId}-11y-3`,
      studentId,
      phase: 'GRADE_11_SUMMER',
      phaseTitle: '11. Sınıf Yazı',
      title: 'Aktivite Listesi',
      description: '9-11. sınıf arası yapılan tüm faaliyetlerin etki ve kazanımlarla dökümü.',
      status: 'Bekliyor',
      orderIndex: 22
    },
    {
      id: `rm-${studentId}-11y-4`,
      studentId,
      phase: 'GRADE_11_SUMMER',
      phaseTitle: '11. Sınıf Yazı',
      title: 'Essay / Personal Statement İçeriği',
      description: 'Ana başvuru kompozisyonu (Common App / UCAS motivasyon mektubu) ilk taslağı.',
      status: 'Bekliyor',
      orderIndex: 23
    },
    {
      id: `rm-${studentId}-11y-5`,
      studentId,
      phase: 'GRADE_11_SUMMER',
      phaseTitle: '11. Sınıf Yazı',
      title: 'Referans Hazırlığı',
      description: 'Öğrenciyi en iyi tanıyan 2 branş öğretmenine referans mektubu talebinin iletilmesi.',
      status: 'Bekliyor',
      orderIndex: 24
    },
    {
      id: `rm-${studentId}-11y-6`,
      studentId,
      phase: 'GRADE_11_SUMMER',
      phaseTitle: '11. Sınıf Yazı',
      title: 'Portfolyo',
      description: 'Tasarım, mimarlık veya sanat bölümleri için dijital portfolyo düzenlemesi.',
      status: 'Bekliyor',
      orderIndex: 25
    },
    {
      id: `rm-${studentId}-11y-7`,
      studentId,
      phase: 'GRADE_11_SUMMER',
      phaseTitle: '11. Sınıf Yazı',
      title: 'Staj / Proje',
      description: 'Bölüm hedefiyle örtüşen bağımsız araştırma makalesi veya staj tamamlanması.',
      status: 'Bekliyor',
      orderIndex: 26
    },

    // 12. SINIF
    {
      id: `rm-${studentId}-12-1`,
      studentId,
      phase: 'GRADE_12',
      phaseTitle: '12. Sınıf',
      title: 'Kesin Üniversite Listesi',
      description: '6-8 adet dengeli (Zor/Hedef/Güvenli) başvuru yapılacak kurumun kesinleşmesi.',
      status: 'Bekliyor',
      orderIndex: 27
    },
    {
      id: `rm-${studentId}-12-2`,
      studentId,
      phase: 'GRADE_12',
      phaseTitle: '12. Sınıf',
      title: 'Başvuru Belgeleri',
      description: 'Transkript, pasaport, referanslar, essayler, banka yazılarının eksiksiz kontrolü.',
      status: 'Bekliyor',
      orderIndex: 28
    },
    {
      id: `rm-${studentId}-12-3`,
      studentId,
      phase: 'GRADE_12',
      phaseTitle: '12. Sınıf',
      title: 'Başvuru Takvimi',
      description: 'Erken başvuru (Early Action/Decision) ve normal başvuru son tarihlerinin takvime işlenmesi.',
      status: 'Bekliyor',
      orderIndex: 29
    },
    {
      id: `rm-${studentId}-12-4`,
      studentId,
      phase: 'GRADE_12',
      phaseTitle: '12. Sınıf',
      title: 'Başvurular',
      description: 'Resmi portallardan başvuruların zamanında ve eksiksiz gönderilmesi.',
      status: 'Bekliyor',
      orderIndex: 30
    },
    {
      id: `rm-${studentId}-12-5`,
      studentId,
      phase: 'GRADE_12',
      phaseTitle: '12. Sınıf',
      title: 'Ek Belgeler',
      description: 'Üniversitelerin portal üzerinden talep ettiği ek belge veya ara dönem notlarının iletilmesi.',
      status: 'Bekliyor',
      orderIndex: 31
    },
    {
      id: `rm-${studentId}-12-6`,
      studentId,
      phase: 'GRADE_12',
      phaseTitle: '12. Sınıf',
      title: 'Kabuller',
      description: 'Gelen kabul ve şartlı kabul tekliflerinin incelenmesi ve burs oranlarının değerlendirilmesi.',
      status: 'Bekliyor',
      orderIndex: 32
    },
    {
      id: `rm-${studentId}-12-7`,
      studentId,
      phase: 'GRADE_12',
      phaseTitle: '12. Sınıf',
      title: 'Üniversite Kararı',
      description: 'Karar matrisi puanlaması doğrultusunda kesin kayıt yapılacak üniversitenin seçilmesi.',
      status: 'Bekliyor',
      orderIndex: 33
    },

    // KABUL SONRASI
    {
      id: `rm-${studentId}-post-1`,
      studentId,
      phase: 'POST_ADMISSION',
      phaseTitle: 'Kabul Sonrası',
      title: 'Vize',
      description: 'Öğrenci vizesi randevusu ve gerekli tüm konsolosluk evraklarının hazırlanması.',
      status: 'Bekliyor',
      orderIndex: 34
    },
    {
      id: `rm-${studentId}-post-2`,
      studentId,
      phase: 'POST_ADMISSION',
      phaseTitle: 'Kabul Sonrası',
      title: 'Konaklama',
      description: 'Üniversite yurdu veya öğrenci evi başvurusunun tamamlanması ve onaylanması.',
      status: 'Bekliyor',
      orderIndex: 35
    },
    {
      id: `rm-${studentId}-post-3`,
      studentId,
      phase: 'POST_ADMISSION',
      phaseTitle: 'Kabul Sonrası',
      title: 'Bütçe',
      description: 'Yıllık yaşam, harç, sağlık sigortası ve cep harçlığı bütçesinin netleştirilmesi.',
      status: 'Bekliyor',
      orderIndex: 36
    },
    {
      id: `rm-${studentId}-post-4`,
      studentId,
      phase: 'POST_ADMISSION',
      phaseTitle: 'Kabul Sonrası',
      title: 'Uçuş',
      description: 'Oryantasyon programı tarihine uygun uçak bileti ve transfer planlaması.',
      status: 'Bekliyor',
      orderIndex: 37
    },
    {
      id: `rm-${studentId}-post-5`,
      studentId,
      phase: 'POST_ADMISSION',
      phaseTitle: 'Kabul Sonrası',
      title: 'Üniversite Kayıt',
      description: 'Orijinal lise diploması ve apostil belgelerinin üniversite öğrenci işlerine ibrazı.',
      status: 'Bekliyor',
      orderIndex: 38
    },
    {
      id: `rm-${studentId}-post-6`,
      studentId,
      phase: 'POST_ADMISSION',
      phaseTitle: 'Kabul Sonrası',
      title: 'Yeni Ülkeye Geçiş',
      description: 'Banka hesabı açılışı, yerel sim kart, oturum izni ve kültürel adaptasyon rehberliği.',
      status: 'Bekliyor',
      orderIndex: 39
    }
  ];
}

// Default Criteria Scores
export const DEFAULT_PREFERENCE_SCORES: PreferenceCriteriaScores = {
  departmentQuality: 5,
  academicReputation: 4,
  cityFactor: 4,
  lifestyle: 3,
  instructionLanguage: 5,
  tuitionFee: 4,
  costOfLiving: 3,
  scholarshipAvailability: 4,
  campusLife: 3,
  internshipOpportunities: 4,
  careerOpportunities: 5,
  postGraduationWorkVisa: 4,
  distanceToFamily: 3,
  safety: 5,
  otherFactor: 3
};

// Default Checklist
export function getDefaultApplicationChecklist(studentId: string): ApplicationChecklistRecord {
  return {
    id: `chk-${studentId}`,
    studentId,
    checklist: {
      degreeGoalClarified: false,
      countryPreferencesNarrowed: false,
      universityLongListReady: false,
      academicGradesAudited: false,
      transcriptVerified: false,
      englishExamPlanReady: false,
      englishExamScoreReady: false,
      activityListPrepared: false,
      cvReady: false,
      essayWorkStarted: false,
      referenceTeachersDetermined: false,
      portfolioPlanReadyIfRequired: false,
      deadlinesTableReady: false,
      familyBudgetFinalized: false
    },
    missingTopics: '',
    targetCompletionDate: '',
    nextAuditDate: '',
    updatedAt: new Date().toISOString()
  };
}

// Fetch Full Abroad Bundle for a Student
export function getAbroadStudentBundle(studentId: string): AbroadStudentBundle {
  if (!studentId) {
    return { studentId: '' };
  }

  try {
    const raw = localStorage.getItem(`${ABROAD_BUNDLE_PREFIX}${studentId}`);
    if (raw) {
      const parsed: AbroadStudentBundle = JSON.parse(raw);
      // Ensure defaults for arrays and roadmap
      if (!parsed.roadmap || parsed.roadmap.length === 0) {
        parsed.roadmap = getDefaultRoadmapMilestones(studentId);
      }
      if (!parsed.applicationChecklist) {
        parsed.applicationChecklist = getDefaultApplicationChecklist(studentId);
      }
      if (!parsed.careerExplorations) parsed.careerExplorations = [];
      if (!parsed.degreeDecisions) parsed.degreeDecisions = [];
      if (!parsed.courseGrades) parsed.courseGrades = [];
      if (!parsed.activities) parsed.activities = [];
      if (!parsed.universityResearches) parsed.universityResearches = [];
      if (!parsed.coachingSessions) parsed.coachingSessions = [];
      if (!parsed.applications) parsed.applications = [];
      if (!parsed.decisionMatrix) parsed.decisionMatrix = [];
      if (!parsed.documents) parsed.documents = [];

      return parsed;
    }
  } catch (err) {
    console.error('Error reading abroad student bundle:', err);
  }

  // Create initial fresh bundle for this student
  const initialBundle: AbroadStudentBundle = {
    studentId,
    roadmap: getDefaultRoadmapMilestones(studentId),
    applicationChecklist: getDefaultApplicationChecklist(studentId),
    careerExplorations: [],
    degreeDecisions: [],
    courseGrades: [],
    activities: [],
    universityResearches: [],
    coachingSessions: [],
    applications: [],
    decisionMatrix: [],
    documents: []
  };

  saveAbroadStudentBundle(initialBundle);
  return initialBundle;
}

// Save Full Abroad Bundle
export function saveAbroadStudentBundle(bundle: AbroadStudentBundle): void {
  if (!bundle.studentId) return;
  try {
    localStorage.setItem(`${ABROAD_BUNDLE_PREFIX}${bundle.studentId}`, JSON.stringify(bundle));
    
    // Sync key abroad facts to student record in yuka_crm_students
    syncBundleToCentralStudent(bundle);
  } catch (err) {
    console.error('Error saving abroad student bundle:', err);
  }
}

// Synchronize main abroad fields with yuka_crm_students
function syncBundleToCentralStudent(bundle: AbroadStudentBundle) {
  try {
    const students = getStoredStudents();
    const idx = students.findIndex(s => s.id === bundle.studentId);
    if (idx !== -1) {
      const current = students[idx];
      const updated: ExtendedCoachingStudent = {
        ...current,
        // Sync abroad header info if available
        interestedProgram: 'Yurtdışı Eğitim',
        updatedAt: new Date().toISOString()
      };
      
      // Attach target major & country from abroad data if exists
      if (bundle.degreeSummary?.primaryDegreeGoal) {
        (updated as any).targetDegree = bundle.degreeSummary.primaryDegreeGoal;
      }
      if (bundle.countryPreferences?.priorityCountries && bundle.countryPreferences.priorityCountries.length > 0) {
        (updated as any).targetCountry = bundle.countryPreferences.priorityCountries.join(', ');
      }
      if (bundle.englishTracking?.currentEnglishLevel) {
        (updated as any).englishLevel = bundle.englishTracking.currentEnglishLevel;
      }

      students[idx] = updated;
      saveStoredStudents(students);
    }
  } catch (err) {
    console.error('Failed to sync abroad bundle to student record:', err);
  }
}

// ====================================================
// 11-STAGE PROGRESS CALCULATION
// ====================================================
export function calculateAbroadProgress(studentIdOrBundle: string | StudentAbroadBundle | any): {
  overallPercentage: number;
  stages: AbroadProgressStageStatus[];
} {
  let bundle: any;
  if (typeof studentIdOrBundle === 'string') {
    bundle = getAbroadStudentBundle(studentIdOrBundle);
  } else if (studentIdOrBundle && typeof studentIdOrBundle === 'object') {
    bundle = studentIdOrBundle;
  } else {
    bundle = {};
  }

  // 1. Başlangıç Profili
  const p1_completed = !!(
    (bundle.initialProfile && bundle.initialProfile.targetCountries?.length) ||
    (bundle.profile && bundle.profile.targetCountriesAndCities && bundle.profile.abroadStudyReason)
  );
  
  // 2. Kendini Tanıma
  const p2_completed = !!(
    bundle.selfDiscovery && 
    (bundle.selfDiscovery.strengths || (bundle.selfDiscovery.targetCareerClusters && bundle.selfDiscovery.targetCareerClusters.length > 0))
  );
  
  // 3. Meslek Keşfi
  const activeCareers = (bundle.careerExplorations || bundle.careerExploration || []).filter((c: any) => !c.deletedAt);
  const p3_completed = activeCareers.length >= 1 || !!bundle.careerSummary?.priorityCareerField;
  
  // 4. Bölüm Kararı
  const activeDegrees = (bundle.degreeDecisions || []).filter((d: any) => !d.deletedAt);
  const p4_completed = activeDegrees.some((d: any) => d.isPrimaryChoice) || !!bundle.degreeSummary?.primaryDegreeGoal;
  
  // 5. Ülke Tercihi
  const p5_completed = !!(
    bundle.countryPreferences && 
    ((bundle.countryPreferences.priorityCountries && bundle.countryPreferences.priorityCountries.length > 0) ||
     (bundle.countryPreferences.selectedCountries && bundle.countryPreferences.selectedCountries.length > 0))
  );
  
  // 6. Akademik Hazırlık
  const activeGrades = (bundle.courseGrades || bundle.academicCourses || []).filter((g: any) => !g.deletedAt);
  const p6_completed = activeGrades.length >= 1 || !!bundle.academicOverall?.overallGPA;
  
  // 7. İngilizce Hazırlık
  const p7_completed = !!(
    bundle.englishTracking && 
    (bundle.englishTracking.targetScore || bundle.englishTracking.currentEnglishLevel)
  );
  
  // 8. Profil Geliştirme
  const activeActivities = (bundle.activities || []).filter((a: any) => !a.deletedAt);
  const p8_completed = activeActivities.length >= 1;
  
  // 9. Üniversite Listesi
  const activeUnis = (bundle.universityResearches || bundle.universityResearch || []).filter((u: any) => !u.deletedAt);
  const p9_completed = activeUnis.length >= 1;
  
  // 10. Başvuru Belgeleri
  const activeDocs = (bundle.documents || []).filter((d: any) => !d.deletedAt);
  const chk = bundle.applicationChecklist?.checklist;
  const p10_completed = activeDocs.length >= 1 || (chk && (chk.transcriptVerified || chk.cvReady || chk.essayWorkStarted));
  
  // 11. Başvurular
  const activeApps = (bundle.applications || bundle.finalApplications || []).filter((a: any) => !a.deletedAt);
  const p11_completed = activeApps.length >= 1;

  const stages: AbroadProgressStageStatus[] = [
    { stageKey: 'baslangic', label: 'Başlangıç Profili', isCompleted: p1_completed, scorePercent: p1_completed ? 100 : 0 },
    { stageKey: 'tanima', label: 'Kendini Tanıma', isCompleted: p2_completed, scorePercent: p2_completed ? 100 : 0 },
    { stageKey: 'meslek', label: 'Meslek Keşfi', isCompleted: p3_completed, scorePercent: p3_completed ? 100 : 0 },
    { stageKey: 'bolum', label: 'Bölüm Kararı', isCompleted: p4_completed, scorePercent: p4_completed ? 100 : 0 },
    { stageKey: 'ulke', label: 'Ülke Tercihi', isCompleted: p5_completed, scorePercent: p5_completed ? 100 : 0 },
    { stageKey: 'akademik', label: 'Akademik Hazırlık', isCompleted: p6_completed, scorePercent: p6_completed ? 100 : 0 },
    { stageKey: 'ingilizce', label: 'İngilizce Hazırlık', isCompleted: p7_completed, scorePercent: p7_completed ? 100 : 0 },
    { stageKey: 'profil', label: 'Profil Geliştirme', isCompleted: p8_completed, scorePercent: p8_completed ? 100 : 0 },
    { stageKey: 'universite', label: 'Üniversite Listesi', isCompleted: p9_completed, scorePercent: p9_completed ? 100 : 0 },
    { stageKey: 'belgeler', label: 'Başvuru Belgeleri', isCompleted: p10_completed, scorePercent: p10_completed ? 100 : 0 },
    { stageKey: 'basvurular', label: 'Başvurular', isCompleted: p11_completed, scorePercent: p11_completed ? 100 : 0 }
  ];

  const safeStages = stages || [];
  const completedCount = safeStages.filter(s => s.isCompleted).length;
  const overallPercentage = safeStages.length > 0 ? Math.round((completedCount / safeStages.length) * 100) : 0;

  return {
    overallPercentage,
    stages: safeStages
  };
}

// ====================================================
// SPECIFIC ENTITY CRUD OPERATIONS
// ====================================================

// 1. Initial Profile
export function saveInitialProfile(profile: InternationalStudentProfile): void {
  const bundle = getAbroadStudentBundle(profile.studentId);
  bundle.profile = {
    ...profile,
    updatedAt: new Date().toISOString()
  };
  saveAbroadStudentBundle(bundle);
}

// 2. Self Discovery
export function saveSelfDiscovery(record: SelfDiscoveryRecord): void {
  const bundle = getAbroadStudentBundle(record.studentId);
  bundle.selfDiscovery = {
    ...record,
    updatedAt: new Date().toISOString()
  };
  saveAbroadStudentBundle(bundle);
}

// 3. Career Exploration
export function saveCareerExploration(item: CareerExplorationItem, isDelete = false): void {
  const bundle = getAbroadStudentBundle(item.studentId);
  bundle.careerExplorations = bundle.careerExplorations || [];

  if (isDelete) {
    bundle.careerExplorations = bundle.careerExplorations.map(c => 
      c.id === item.id ? { ...c, deletedAt: new Date().toISOString() } : c
    );
  } else {
    const idx = bundle.careerExplorations.findIndex(c => c.id === item.id);
    if (idx !== -1) {
      bundle.careerExplorations[idx] = { ...item, updatedAt: new Date().toISOString() };
    } else {
      bundle.careerExplorations.unshift({
        ...item,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
  }
  saveAbroadStudentBundle(bundle);
}

export function saveCareerSummary(studentId: string, summary: CareerExplorationSummary): void {
  const bundle = getAbroadStudentBundle(studentId);
  bundle.careerSummary = summary;
  saveAbroadStudentBundle(bundle);
}

// 4. Degree Decision
export function saveDegreeDecision(item: DegreeOptionItem, isDelete = false): void {
  const bundle = getAbroadStudentBundle(item.studentId);
  bundle.degreeDecisions = bundle.degreeDecisions || [];

  if (isDelete) {
    bundle.degreeDecisions = bundle.degreeDecisions.map(d =>
      d.id === item.id ? { ...d, deletedAt: new Date().toISOString() } : d
    );
  } else {
    const idx = bundle.degreeDecisions.findIndex(d => d.id === item.id);
    if (idx !== -1) {
      bundle.degreeDecisions[idx] = { ...item, updatedAt: new Date().toISOString() };
    } else {
      bundle.degreeDecisions.unshift({
        ...item,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
  }
  saveAbroadStudentBundle(bundle);
}

export function saveDegreeSummary(studentId: string, summary: DegreeDecisionSummary): void {
  const bundle = getAbroadStudentBundle(studentId);
  bundle.degreeSummary = summary;
  saveAbroadStudentBundle(bundle);
}

// 5. Country Preferences
export function saveCountryPreferences(record: CountryPreferenceRecord): void {
  const bundle = getAbroadStudentBundle(record.studentId);
  bundle.countryPreferences = {
    ...record,
    updatedAt: new Date().toISOString()
  };
  saveAbroadStudentBundle(bundle);
}

// 6. Academic Tracking
export function saveCourseGrade(item: CourseGradeTrackingItem, isDelete = false): void {
  const bundle = getAbroadStudentBundle(item.studentId);
  bundle.courseGrades = bundle.courseGrades || [];

  if (isDelete) {
    bundle.courseGrades = bundle.courseGrades.map(c =>
      c.id === item.id ? { ...c, deletedAt: new Date().toISOString() } : c
    );
  } else {
    const idx = bundle.courseGrades.findIndex(c => c.id === item.id);
    if (idx !== -1) {
      bundle.courseGrades[idx] = { ...item, updatedAt: new Date().toISOString() };
    } else {
      bundle.courseGrades.unshift({
        ...item,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
  }
  saveAbroadStudentBundle(bundle);
}

export function saveAcademicOverall(record: AcademicOverallTracking): void {
  const bundle = getAbroadStudentBundle(record.studentId);
  bundle.academicOverall = {
    ...record,
    updatedAt: new Date().toISOString()
  };
  saveAbroadStudentBundle(bundle);
}

// 7. English Tracking
export function saveEnglishTracking(record: EnglishTrackingRecord): void {
  const bundle = getAbroadStudentBundle(record.studentId);
  bundle.englishTracking = {
    ...record,
    updatedAt: new Date().toISOString()
  };
  saveAbroadStudentBundle(bundle);
}

// 8. Activities
export function saveActivity(item: StudentActivityItem, isDelete = false): void {
  const bundle = getAbroadStudentBundle(item.studentId);
  bundle.activities = bundle.activities || [];

  if (isDelete) {
    bundle.activities = bundle.activities.map(a =>
      a.id === item.id ? { ...a, deletedAt: new Date().toISOString() } : a
    );
  } else {
    const idx = bundle.activities.findIndex(a => a.id === item.id);
    if (idx !== -1) {
      bundle.activities[idx] = { ...item, updatedAt: new Date().toISOString() };
    } else {
      bundle.activities.unshift({
        ...item,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
  }
  saveAbroadStudentBundle(bundle);
}

// 9. University Research
export function saveUniversityResearch(item: UniversityResearchItem, isDelete = false): void {
  const bundle = getAbroadStudentBundle(item.studentId);
  bundle.universityResearches = bundle.universityResearches || [];

  if (isDelete) {
    bundle.universityResearches = bundle.universityResearches.map(u =>
      u.id === item.id ? { ...u, deletedAt: new Date().toISOString() } : u
    );
  } else {
    const idx = bundle.universityResearches.findIndex(u => u.id === item.id);
    if (idx !== -1) {
      bundle.universityResearches[idx] = { ...item, updatedAt: new Date().toISOString() };
    } else {
      bundle.universityResearches.unshift({
        ...item,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
  }
  saveAbroadStudentBundle(bundle);
}

// 10. Roadmap Milestones
export function saveRoadmapMilestone(item: RoadmapMilestoneItem): void {
  const bundle = getAbroadStudentBundle(item.studentId);
  bundle.roadmap = bundle.roadmap || [];

  const idx = bundle.roadmap.findIndex(m => m.id === item.id);
  if (idx !== -1) {
    bundle.roadmap[idx] = item;
  } else {
    bundle.roadmap.push(item);
  }
  saveAbroadStudentBundle(bundle);
}

export function saveAllRoadmapMilestones(studentId: string, items: RoadmapMilestoneItem[]): void {
  const bundle = getAbroadStudentBundle(studentId);
  bundle.roadmap = items;
  saveAbroadStudentBundle(bundle);
}

// 11. Coaching Sessions
export function saveAbroadCoachingSession(session: AbroadCoachingSession, isDelete = false): void {
  const bundle = getAbroadStudentBundle(session.studentId);
  bundle.coachingSessions = bundle.coachingSessions || [];

  if (isDelete) {
    bundle.coachingSessions = bundle.coachingSessions.map(s =>
      s.id === session.id ? { ...s, deletedAt: new Date().toISOString() } : s
    );
  } else {
    const idx = bundle.coachingSessions.findIndex(s => s.id === session.id);
    if (idx !== -1) {
      bundle.coachingSessions[idx] = { ...session, updatedAt: new Date().toISOString() };
    } else {
      bundle.coachingSessions.unshift({
        ...session,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
  }
  saveAbroadStudentBundle(bundle);
}

// 12. Application Checklist
export function saveApplicationChecklist(record: ApplicationChecklistRecord): void {
  const bundle = getAbroadStudentBundle(record.studentId);
  bundle.applicationChecklist = {
    ...record,
    updatedAt: new Date().toISOString()
  };
  saveAbroadStudentBundle(bundle);
}

// 13. University Applications
export function saveUniversityApplication(item: UniversityApplicationItem, isDelete = false): void {
  const bundle = getAbroadStudentBundle(item.studentId);
  bundle.applications = bundle.applications || [];

  if (isDelete) {
    bundle.applications = bundle.applications.map(a =>
      a.id === item.id ? { ...a, deletedAt: new Date().toISOString() } : a
    );
  } else {
    const idx = bundle.applications.findIndex(a => a.id === item.id);
    if (idx !== -1) {
      bundle.applications[idx] = { ...item, updatedAt: new Date().toISOString() };
    } else {
      bundle.applications.unshift({
        ...item,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
  }
  saveAbroadStudentBundle(bundle);
}

// 14. Decision Matrix
export function saveDecisionMatrixItem(item: DecisionMatrixItem, isDelete = false): void {
  const bundle = getAbroadStudentBundle(item.studentId);
  bundle.decisionMatrix = bundle.decisionMatrix || [];

  if (isDelete) {
    bundle.decisionMatrix = bundle.decisionMatrix.map(m =>
      m.id === item.id ? { ...m, deletedAt: new Date().toISOString() } : m
    );
  } else {
    const idx = bundle.decisionMatrix.findIndex(m => m.id === item.id);
    if (idx !== -1) {
      bundle.decisionMatrix[idx] = { ...item, updatedAt: new Date().toISOString() };
    } else {
      bundle.decisionMatrix.unshift({
        ...item,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
  }
  saveAbroadStudentBundle(bundle);
}

export function saveDecisionSummary(studentId: string, summary: DecisionMatrixSummary): void {
  const bundle = getAbroadStudentBundle(studentId);
  bundle.decisionSummary = summary;
  saveAbroadStudentBundle(bundle);
}

// 16. Documents
export function saveAbroadDocument(doc: AbroadDocumentItem, isDelete = false): void {
  const bundle = getAbroadStudentBundle(doc.studentId);
  bundle.documents = bundle.documents || [];

  if (isDelete) {
    bundle.documents = bundle.documents.map(d =>
      d.id === doc.id ? { ...d, deletedAt: new Date().toISOString() } : d
    );
  } else {
    const idx = bundle.documents.findIndex(d => d.id === doc.id);
    if (idx !== -1) {
      bundle.documents[idx] = { ...doc, updatedAt: new Date().toISOString() };
    } else {
      bundle.documents.unshift({
        ...doc,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
  }
  saveAbroadStudentBundle(bundle);
}

// Alias for loading bundle
export function loadAbroadBundle(studentId?: string, initialStudent?: ExtendedCoachingStudent): StudentAbroadBundle {
  if (!studentId) {
    return {
      studentId: '',
      roadmap: [],
      activities: [],
      universityResearches: []
    };
  }
  const bundle = getAbroadStudentBundle(studentId);
  if (!bundle.profile && initialStudent) {
    bundle.profile = {
      id: `abroad-profile-${studentId}`,
      studentId,
      studentName: initialStudent.studentName,
      fullName: initialStudent.studentName,
      date: initialStudent.coachingStartDate || new Date().toISOString().split('T')[0],
      grade: (initialStudent.studentGrade as any) || '10. Sınıf',
      gradeLevel: (initialStudent.studentGrade as any) || '10. Sınıf',
      school: initialStudent.studentSchool || '',
      schoolName: initialStudent.studentSchool || '',
      coach: initialStudent.assignedCoach || 'Akademi Yurt Dışı Danışmanı',
      coachName: initialStudent.assignedCoach || 'Akademi Yurt Dışı Danışmanı',
      consultingStartDate: initialStudent.coachingStartDate || new Date().toISOString().split('T')[0],
      applicationYear: new Date().getFullYear().toString(),
      threeWordsDescription: '',
      favoriteSubjects: '',
      challengingSubjects: '',
      outsideInterests: '',
      strongTraits: '',
      coachingExpectations: '',
      abroadStudyReason: '',
      targetCountriesAndCities: initialStudent.targetCountry || '',
      targetCountries: initialStudent.targetCountry ? [initialStudent.targetCountry] : [],
      targetCareerOrMajor: initialStudent.targetMajor || '',
      targetMajors: initialStudent.targetMajor ? [initialStudent.targetMajor] : [],
      decisionOwnershipScore: 8,
      parentExpectations: '',
      ratingGoalClarity: 7,
      ratingAcademicAwareness: 7,
      ratingSelfDiscipline: 7,
      ratingTimeManagement: 7,
      ratingMotivation: 8,
      ratingSelfAwareness: 7,
      ratingAbroadAwareness: 7,
      priorityGrowthArea: 'Akademik ortalamanın güçlendirilmesi ve dil sınavı planlaması',
      firstAcademicGoal: 'GPA 85+ hedefi',
      firstAbroadGoal: 'Hedef ülke ve bölüm listesinin netleştirilmesi',
      nextMeetingDate: '',
      coachNote: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  }
  if (!bundle.initialProfile && bundle.profile) {
    bundle.initialProfile = bundle.profile;
  }
  return bundle;
}

// 7b. Standard Exams
export function saveStandardExam(item: StandardExamItem, isDelete = false): void {
  const bundle = getAbroadStudentBundle(item.studentId);
  bundle.standardExams = bundle.standardExams || [];
  if (isDelete) {
    bundle.standardExams = bundle.standardExams.map(e =>
      e.id === item.id ? { ...e, deletedAt: new Date().toISOString() } : e
    );
  } else {
    const idx = bundle.standardExams.findIndex(e => e.id === item.id);
    if (idx !== -1) {
      bundle.standardExams[idx] = { ...item, updatedAt: new Date().toISOString() };
    } else {
      bundle.standardExams.unshift({
        ...item,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
  }
  saveAbroadStudentBundle(bundle);
}

export function deleteStandardExam(studentId: string, id: string): void {
  const bundle = getAbroadStudentBundle(studentId);
  bundle.standardExams = (bundle.standardExams || []).map(e =>
    e.id === id ? { ...e, deletedAt: new Date().toISOString() } : e
  );
  saveAbroadStudentBundle(bundle);
}

// 10. Motivation Essays
export function saveMotivationEssay(item: MotivationEssayItem, isDelete = false): void {
  const bundle = getAbroadStudentBundle(item.studentId);
  bundle.motivationEssays = bundle.motivationEssays || [];
  if (isDelete) {
    bundle.motivationEssays = bundle.motivationEssays.map(m =>
      m.id === item.id ? { ...m, deletedAt: new Date().toISOString() } : m
    );
  } else {
    const idx = bundle.motivationEssays.findIndex(m => m.id === item.id);
    if (idx !== -1) {
      bundle.motivationEssays[idx] = { ...item, updatedAt: new Date().toISOString() };
    } else {
      bundle.motivationEssays.unshift({
        ...item,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
  }
  saveAbroadStudentBundle(bundle);
}

export function deleteMotivationEssay(studentId: string, id: string): void {
  const bundle = getAbroadStudentBundle(studentId);
  bundle.motivationEssays = (bundle.motivationEssays || []).map(m =>
    m.id === id ? { ...m, deletedAt: new Date().toISOString() } : m
  );
  saveAbroadStudentBundle(bundle);
}

// 11. Application Materials & Documents
export function saveApplicationDocument(item: ApplicationDocumentItem, isDelete = false): void {
  const bundle = getAbroadStudentBundle(item.studentId);
  bundle.applicationDocuments = bundle.applicationDocuments || [];
  if (isDelete) {
    bundle.applicationDocuments = bundle.applicationDocuments.map(d =>
      d.id === item.id ? { ...d, deletedAt: new Date().toISOString() } : d
    );
  } else {
    const idx = bundle.applicationDocuments.findIndex(d => d.id === item.id);
    if (idx !== -1) {
      bundle.applicationDocuments[idx] = { ...item, updatedAt: new Date().toISOString() };
    } else {
      bundle.applicationDocuments.unshift({
        ...item,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
  }
  saveAbroadStudentBundle(bundle);
}

export function deleteApplicationDocument(studentId: string, id: string): void {
  const bundle = getAbroadStudentBundle(studentId);
  bundle.applicationDocuments = (bundle.applicationDocuments || []).map(d =>
    d.id === id ? { ...d, deletedAt: new Date().toISOString() } : d
  );
  saveAbroadStudentBundle(bundle);
}

// 12. Final University Applications
export function saveFinalUniversityApplication(item: FinalUniversityApplicationItem, isDelete = false): void {
  const bundle = getAbroadStudentBundle(item.studentId);
  bundle.finalApplications = bundle.finalApplications || [];
  if (isDelete) {
    bundle.finalApplications = bundle.finalApplications.map(a =>
      a.id === item.id ? { ...a, deletedAt: new Date().toISOString() } : a
    );
  } else {
    const idx = bundle.finalApplications.findIndex(a => a.id === item.id);
    if (idx !== -1) {
      bundle.finalApplications[idx] = { ...item, updatedAt: new Date().toISOString() };
    } else {
      bundle.finalApplications.unshift({
        ...item,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
  }
  saveAbroadStudentBundle(bundle);
}

export function deleteFinalUniversityApplication(studentId: string, id: string): void {
  const bundle = getAbroadStudentBundle(studentId);
  bundle.finalApplications = (bundle.finalApplications || []).map(a =>
    a.id === id ? { ...a, deletedAt: new Date().toISOString() } : a
  );
  saveAbroadStudentBundle(bundle);
}

// 13. Scholarships & Budget
export function saveScholarship(item: ScholarshipItem, isDelete = false): void {
  const bundle = getAbroadStudentBundle(item.studentId);
  bundle.scholarships = bundle.scholarships || [];
  if (isDelete) {
    bundle.scholarships = bundle.scholarships.map(s =>
      s.id === item.id ? { ...s, deletedAt: new Date().toISOString() } : s
    );
  } else {
    const idx = bundle.scholarships.findIndex(s => s.id === item.id);
    if (idx !== -1) {
      bundle.scholarships[idx] = { ...item, updatedAt: new Date().toISOString() };
    } else {
      bundle.scholarships.unshift({
        ...item,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
  }
  saveAbroadStudentBundle(bundle);
}

export function deleteScholarship(studentId: string, id: string): void {
  const bundle = getAbroadStudentBundle(studentId);
  bundle.scholarships = (bundle.scholarships || []).map(s =>
    s.id === id ? { ...s, deletedAt: new Date().toISOString() } : s
  );
  saveAbroadStudentBundle(bundle);
}

export function saveAnnualCostCalculation(item: AnnualCostCalculation): void {
  const bundle = getAbroadStudentBundle(item.studentId);
  bundle.annualCosts = bundle.annualCosts || [];
  const idx = bundle.annualCosts.findIndex(c => c.id === item.id);
  if (idx !== -1) {
    bundle.annualCosts[idx] = { ...item, updatedAt: new Date().toISOString() };
  } else {
    bundle.annualCosts.unshift({
      ...item,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
  }
  saveAbroadStudentBundle(bundle);
}

// 14. Interview Preparation
export function saveInterviewPrep(item: InterviewPrepItem, isDelete = false): void {
  const bundle = getAbroadStudentBundle(item.studentId);
  bundle.interviewPreps = bundle.interviewPreps || [];
  if (isDelete) {
    bundle.interviewPreps = bundle.interviewPreps.map(i =>
      i.id === item.id ? { ...i, deletedAt: new Date().toISOString() } : i
    );
  } else {
    const idx = bundle.interviewPreps.findIndex(i => i.id === item.id);
    if (idx !== -1) {
      bundle.interviewPreps[idx] = { ...item, updatedAt: new Date().toISOString() };
    } else {
      bundle.interviewPreps.unshift({
        ...item,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
  }
  saveAbroadStudentBundle(bundle);
}

export function deleteInterviewPrep(studentId: string, id: string): void {
  const bundle = getAbroadStudentBundle(studentId);
  bundle.interviewPreps = (bundle.interviewPreps || []).map(i =>
    i.id === id ? { ...i, deletedAt: new Date().toISOString() } : i
  );
  saveAbroadStudentBundle(bundle);
}

// 15. Final Decision & Registration
export function saveFinalDecisionRegistration(rec: FinalDecisionRegistrationRecord): void {
  const bundle = getAbroadStudentBundle(rec.studentId);
  bundle.finalDecisionRegistration = {
    ...rec,
    updatedAt: new Date().toISOString()
  };
  saveAbroadStudentBundle(bundle);
}

// 17. Visa & Accommodation
export function saveVisaProcess(rec: VisaProcessRecord): void {
  const bundle = getAbroadStudentBundle(rec.studentId);
  bundle.visaProcess = {
    ...rec,
    updatedAt: new Date().toISOString()
  };
  saveAbroadStudentBundle(bundle);
}

export function saveAccommodation(item: AccommodationItem, isDelete = false): void {
  const bundle = getAbroadStudentBundle(item.studentId);
  bundle.accommodations = bundle.accommodations || [];
  if (isDelete) {
    bundle.accommodations = bundle.accommodations.map(a =>
      a.id === item.id ? { ...a, deletedAt: new Date().toISOString() } : a
    );
  } else {
    const idx = bundle.accommodations.findIndex(a => a.id === item.id);
    if (idx !== -1) {
      bundle.accommodations[idx] = { ...item, updatedAt: new Date().toISOString() };
    } else {
      bundle.accommodations.unshift({
        ...item,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
  }
  saveAbroadStudentBundle(bundle);
}

export function deleteAccommodation(studentId: string, id: string): void {
  const bundle = getAbroadStudentBundle(studentId);
  bundle.accommodations = (bundle.accommodations || []).map(a =>
    a.id === id ? { ...a, deletedAt: new Date().toISOString() } : a
  );
  saveAbroadStudentBundle(bundle);
}
