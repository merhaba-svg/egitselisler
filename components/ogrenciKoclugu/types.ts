// ====================================================
// ÖĞRENCİ KOÇLUĞU SİSTEMİ - TYPES & INTERFACES
// Eğitsel İşler Akademisi
// ====================================================

export type CoachingMenuTab = 
  | 'panel'
  | 'ogrenciler'
  | 'yeni_ogrenci'
  | 'gorusmeler'
  | 'haftalik_plan'
  | 'hedefler'
  | 'gorevler'
  | 'akademik_takip'
  | 'denemeler'
  | 'gelisim_alanlari'
  | 'potansiyel_kesif'
  | 'veli_gorusmeleri'
  | 'veli_raporlari'
  | 'gelisim_raporlari'
  | 'formlar'
  | 'arsiv';

export type CoachingPortalTab = 
  | CoachingMenuTab
  | 'DASHBOARD'
  | 'STUDENTS'
  | 'STUDENT_DETAIL'
  | 'SESSIONS'
  | 'WEEKLY_PLAN'
  | 'GOALS'
  | 'TASKS'
  | 'ACADEMIC'
  | 'EXAMS'
  | 'REPORTS'
  | 'PROGRAM_12_WEEKS'
  | 'POTENTIAL'
  | 'YURT_DISI_KOCLUK'
  | 'yurt_disi_kocluk';

export type StudentCardTab = 
  | 'genel_bakis'
  | 'ogrenci_profili'
  | 'gorusmeler'
  | 'hedefler'
  | 'haftalik_plan'
  | 'gorevler'
  | 'ders_programi'
  | 'akademik_takip'
  | 'deneme_sonuclari'
  | 'gelisim_alanlari'
  | 'potansiyel_kesif'
  | 'veli_gorusmeleri'
  | 'raporlar'
  | 'belgeler'
  | 'notlar'
  | 'GENEL_BAKIS'
  | 'PROFIL_ILETISIM'
  | 'KOCLUK_GORUSMELERI'
  | 'HEDEFLER'
  | 'GOREVLER_ODEVLER'
  | 'HAFTALIK_PLAN'
  | 'AKADEMIK_TAKIP'
  | 'DENEME_SINAVLARI'
  | 'HATA_ANALIZI'
  | 'VELI_GORUSMELERI'
  | 'KOC_NOTLARI'
  | 'GELISIM_RAPORU'
  | 'POTANSIYEL_HARITASI'
  | 'ONIKI_HAFTALIK_PROGRAM'
  | 'DOSYALAR_KAYNAKLAR'
  | 'YURT_DISI_KOCLUK';

export type StudentDetailTabKey = StudentCardTab;
export type StudentTwelveWeekProgressItem = TwelveWeekStep;

// 1. Öğrenci Başlangıç Değerlendirmesi (Öğrenci & Koç)
export interface StudentSelfAssessment {
  q1_changeWish: string; // Bu yıl okul açısından en çok neyi değiştirmek istiyorsun?
  q2_strongSubjects: string; // En güçlü olduğun dersler hangileri?
  q3_hardSubjects: string; // En çok zorlandığın dersler hangileri?
  q4_startStudyEase: string; // Ders çalışmaya başlamak senin için ne kadar kolay?
  q5_doPlanning: string; // Plan yapıyor musun?
  q6_planAdherence: string; // Yaptığın plana ne kadar uyuyorsun?
  q7_attentionTrouble: string; // Dikkatini toplamakta zorlanıyor musun?
  q8_procrastination: string; // Çalışmayı ertelediğin oluyor mu?
  q9_examAnxiety: string; // Sınavlarda heyecan veya kaygı yaşıyor musun?
  q10_topGoal: string; // Bu yıl ulaşmak istediğin en önemli hedef nedir?
  q11_threeStrengths: string; // Kendinde güçlü gördüğün üç özellik nedir?
  q12_coachingExpectation: string; // Koçluk sürecinden ne bekliyorsun?
}

export interface CoachInitialEvaluation {
  scores: {
    ozDisiplin: number; // 1-10
    calismayaBaslama: number;
    devamlilik: number;
    planlama: number;
    zamanYonetimi: number;
    hedefNetligi: number;
    motivasyon: number;
    dikkat: number;
    akademikFarkindalik: number;
    sinavKaygisi: number;
    ozguven: number;
    sorumlulukAlma: number;
  };
  priorityDevelopmentArea: string; // Öz Disiplin, Hedef Belirleme, vb.
  coachSummaryNote: string;
}

// 2. Gelişim Alanları Puanlaması (Zaman Serisi)
export interface DevelopmentScoreRecord {
  id: string;
  date: string;
  periodLabel: string; // Örn: "Başlangıç", "1. Ay", "2. Ay", "3. Ay"
  scores: {
    ozDisiplin: number;
    hedefBelirleme: number;
    zamanYonetimi: number;
    motivasyon: number;
    dikkat: number;
    ertelemeYonetimi: number;
    planlama: number;
    sorumluluk: number;
    ozguven: number;
    sinavYonetimi: number;
    akademikFarkindalik: number;
    kendiniTanima: number;
  };
  note?: string;
}

// 3. 12 Haftalık Koçluk Programı Adımı
export interface TwelveWeekStep {
  week: number;
  weekNo?: number;
  title: string;
  theme?: string;
  goal: string;
  objective?: string;
  topics: string[];
  coachingQuestions?: string[];
  practicalExercise?: string;
  weeklyAssignment?: string;
  expectedOutcome?: string;
  status?: 'Bekliyor' | 'Devam Ediyor' | 'Tamamlandı' | 'Özelleştirildi';
  isCompleted?: boolean;
  completedDate?: string;
  completionDate?: string;
  studentNotes?: string;
  studentNote?: string;
  coachNotes?: string;
  coachObservation?: string;
  customTasks?: string[];
}

// 4. Potansiyel Keşif Kaydı
export type PotentialCategory = 
  | 'Kendimi Tanıyorum'
  | 'Güçlü Yönlerim'
  | 'İlgi Alanlarım'
  | 'Değerlerim'
  | 'Başarılarım'
  | 'Motivasyon Kaynaklarım'
  | 'Kariyer İlgi Alanlarım'
  | 'Kendime Bakışım';

export interface PotentialDiscoveryItem {
  id: string;
  studentId: string;
  category: PotentialCategory;
  date: string;
  title: string;
  studentAnswers: string;
  coachNote: string;
  awarenessGained: string;
  followUpTopic: string;
}

// 5. Veli Görüşmesi
export interface ParentMeetingRecord {
  id: string;
  studentId: string;
  date: string;
  parentName: string;
  meetingType: 'Yüz Yüze' | 'Online' | 'Telefon';
  durationMinutes: number;
  answers: {
    endOfYearVision: string; // Bu yıl sonunda çocuğunuzu hangi noktada görmek istersiniz?
    hardestIssue: string; // Sizi şu anda en çok zorlayan konu nedir?
    habitToChange: string; // Çocuğunuzun hangi alışkanlığı değişse büyük bir rahatlama yaşarsınız?
    examProcessChange: string; // Sınav sürecinde en çok neyin değişmesini istersiniz?
    strengthsObserved: string; // Çocuğunuzun güçlü olduğunu düşündüğünüz yönleri nelerdir?
    homeConflictReason: string; // Evde ders konusunda en fazla hangi konuda çatışma yaşanıyor?
    coachingExpectation: string; // Koçluktan beklentiniz nedir?
  };
  parentPriorityExpectation: string; // VELİNİN ÖNCELİKLİ BEKLENTİSİ
  coachNotes: string;
  nextFollowUpDate?: string;
}

// 6. Koçluk Görüşmesi Kaydı (Detaylı Görüşme Ekranı)
export interface SessionGoalReview {
  goalText: string;
  status: 'Tamamlandı' | 'Kısmen Tamamlandı' | 'Tamamlanmadı';
  uncompletedReason?: 
    | 'Zaman bulamadı'
    | 'Unuttu'
    | 'Motivasyon düşüklüğü'
    | 'Zor geldi'
    | 'Plan gerçekçi değildi'
    | 'Erteledi'
    | 'Dikkat problemi'
    | 'Beklenmeyen durum'
    | 'Diğer';
  reasonDetails?: string;
}

export interface DetailedCoachingSession {
  id: string;
  studentId: string;
  sessionNo: number;
  date: string;
  durationMinutes: number;
  sessionType: 'Birebir' | 'Online' | 'Yüz Yüze' | 'Veli' | 'Ara Takip';
  topic: string;
  studentCurrentState: string; // Öğrencinin O Haftaki Durumu
  lastWeekGoalsReview: SessionGoalReview[];
  coachingQuestionsAsked: string; // Koçluk Soruları
  insightsRevealed: string; // Görüşmede Ortaya Çıkanlar
  studentSelfAwareness: string; // Öğrencinin Kendi Farkındalığı
  coachPrivateNote: string; // Koç Notu
  thisWeekPriority: string; // Bu Haftanın Önceliği
  thisWeekGoals: string[]; // Bu Haftanın Hedefleri
  assignedTaskOrHomework: string; // Verilen Görev / Ödev
  nextSessionDate: string; // Bir Sonraki Görüşme Tarihi
}

// 7. Hedef Modülü
export type GoalCategoryType = 'Akademik' | 'Kişisel' | 'Sosyal' | 'Sınav' | 'Alışkanlık' | 'Kariyer';
export type GoalStatusType = 'Başlanmadı' | 'Devam Ediyor' | 'Tamamlandı' | 'Ertelendi' | 'İptal';

export interface StudentDetailedGoal {
  id: string;
  studentId: string;
  goalType: GoalCategoryType;
  title: string;
  reason: string; // Hedefin Nedeni
  startDate: string;
  targetDate: string;
  successMetric: string; // Başarı Ölçütü
  firstStep: string; // İlk Adım
  status: GoalStatusType;
  progressPercentage: number; // 0-100
  notes?: string;
}

// 8. Görev / Ödev Modülü
export interface StudentDetailedTask {
  id: string;
  studentId: string;
  title: string;
  description: string;
  category: string; // Ders, Kitap, Egzersiz, Deneme, Rutin vb.
  assignedDate: string;
  dueDate: string;
  priority: 'Düşük' | 'Orta' | 'Yüksek';
  status: 'Bekliyor' | 'Devam Ediyor' | 'Tamamlandı' | 'Tamamlanmadı';
  completionPercentage: number;
  feedback?: string;
}

// 9. Haftalık Plan
export type PlanDayOfWeek = 'Pazartesi' | 'Salı' | 'Çarşamba' | 'Perşembe' | 'Cuma' | 'Cumartesi' | 'Pazar';
export type PlanActivityCategory = 
  | 'Okul'
  | 'Ders'
  | 'Tekrar'
  | 'Soru Çözümü'
  | 'Deneme'
  | 'Kurs'
  | 'Spor'
  | 'Sosyal'
  | 'Uyku'
  | 'Diğer';

export interface WeeklyPlanSlot {
  id: string;
  studentId: string;
  day: PlanDayOfWeek;
  startTime: string; // "17:00"
  endTime: string;   // "18:30"
  category: PlanActivityCategory;
  plannedActivity: string; // Planlanan
  actualActivity?: string; // Gerçekleşen
  isCompleted: boolean;
  notes?: string;
}

// 10. Akademik Takip
export interface AcademicCourseRecord {
  id: string;
  studentId: string;
  subject: string; // Matematik, Türkçe vb.
  currentLevel: string; // Başlangıç, Orta, İleri veya 65/100
  targetLevel: string; // 85+ / Net 18+
  lastExamScore: number;
  previousExamScore?: number;
  scoreChange?: number; // +/-
  missingTopics: string[]; // Konu Eksikleri
  teacherNote?: string;
  studentComment?: string;
  coachComment?: string;
  updatedAt: string;
}

// 11. Deneme Sınavı Takibi
export type ExamCategoryType = 'LGS' | 'TYT' | 'AYT' | 'Okul Denemesi' | 'Diğer';
export type ExamErrorReason = 
  | 'Bilgi Eksikliği'
  | 'Dikkat Hatası'
  | 'Soruyu Yanlış Okuma'
  | 'Süre Yetmedi'
  | 'İki Seçenek Arasında Kalma'
  | 'Kaygı / Panik'
  | 'İşlem Hatası'
  | 'Diğer';

export interface ExamErrorAnalysisItem {
  questionNo: number;
  subject: string;
  topic?: string;
  errorReason: ExamErrorReason;
  note?: string;
}

export interface DetailedExamRecord {
  id: string;
  studentId: string;
  examType: ExamCategoryType;
  date: string;
  examName: string;
  turkishNet: number;
  mathNet: number;
  scienceNet: number;
  socialNet: number;
  otherNet?: number;
  totalNet: number;
  score: number;
  rank?: string; // 125 / 14.500
  durationMinutes?: number;
  errorAnalysis: ExamErrorAnalysisItem[];
  errorSummary?: Record<string, number>;
  notes?: string;
}

// 12. Veli Raporu (Aylık Resmi Rapor)
export interface GeneratedParentReport {
  id: string;
  studentId: string;
  reportDate: string;
  periodMonthYear: string; // "Eylül 2026"
  areasWorkedThisMonth: string[];
  observedStudentGrowth: string;
  academicStatusSummary: string;
  planAdherenceRate: number; // %
  taskCompletionRate: number; // %
  mockExamScoreChanges: string;
  strengths: string[];
  areasToDevelop: string[];
  nextMonthPriority: string;
  coachRecommendationToParent: string;
}

// 13. Koçluk Formları & Çalışma Araçları
export type CoachingToolCategory = 
  | 'Kendini Tanıma'
  | 'Güçlü Yönler'
  | 'Değerler'
  | 'Hedef'
  | 'Zaman Yönetimi'
  | 'Motivasyon'
  | 'Erteleme'
  | 'Özgüven'
  | 'Sınav'
  | 'Akademik Takip'
  | 'Kariyer'
  | 'Diğer';

export interface CoachingFormTool {
  id: string;
  formName: string;
  description: string;
  category: CoachingToolCategory;
  downloadFileName: string;
  fileFormat: 'PDF' | 'DOCX' | 'FORM' | 'ŞABLON';
  studentsUsedCount: number;
  lastUsedDate: string;
  templateQuestions?: string[];
}

// 14. 12 Adımlı Koçluk Süreci Akışı
export interface CoachingTimelineStep {
  stepIndex: number;
  title: string;
  description: string;
  isCompleted: boolean;
  isActive: boolean;
  completedDate?: string;
}

// 15. Ana Öğrenci Koçluğu Profili (Tüm modüllerle entegre)
export interface ExtendedCoachingStudent {
  id: string;
  studentName: string;
  studentPhoto?: string;
  studentGrade: string; // "8. Sınıf", "12. Sınıf"
  studentSchool: string;
  studentPhone: string;
  studentEmail: string;
  parentName: string;
  parentPhone: string;
  parentEmail?: string;
  coachingStartDate: string;
  programStatus: 'Aktif' | 'Beklemede' | 'Tamamlandı' | 'Ayrıldı';
  interestedProgram: 'Öğrenci Koçluğu' | 'Hızlı Okuma' | 'Kariyer / Bölüm Seçimi' | 'Yurtdışı Eğitim' | 'Yurt Dışı Üniversite Hazırlık + Öğrenci Koçluğu' | 'Diğer';
  assignedCoach?: string;
  targetCountry?: string;
  targetMajor?: string;
  currentEnglishLevel?: string;

  // Haftalık Anlık Durum
  thisWeekFocus?: string;
  thisWeekPriority?: string;
  lastSessionDate?: string;
  nextSessionDate?: string;

  // Başlangıç Değerlendirmesi
  selfAssessment?: StudentSelfAssessment;
  coachInitialEvaluation?: CoachInitialEvaluation;

  // 15 Sekme Verileri
  developmentScores?: DevelopmentScoreRecord[];
  twelveWeekProgram?: TwelveWeekStep[];
  twelveWeekProgress?: TwelveWeekStep[];
  detailedSessions?: DetailedCoachingSession[];
  detailedGoals?: StudentDetailedGoal[];
  detailedTasks?: StudentDetailedTask[];
  weeklyPlanSlots?: WeeklyPlanSlot[];
  academicRecords?: AcademicCourseRecord[];
  detailedExams?: DetailedExamRecord[];
  potentialDiscoveries?: PotentialDiscoveryItem[];
  parentMeetings?: ParentMeetingRecord[];
  parentReports?: GeneratedParentReport[];
  documents?: { id: string; title: string; category: string; date: string; fileUrl?: string; size?: string }[];
  privateCoachNotes?: { id: string; date: string; title: string; content: string; importance: 'Düşük' | 'Orta' | 'Yüksek' }[];

  // Süreç Akışı (Timeline)
  timelineSteps?: CoachingTimelineStep[];

  createdAt: string;
  updatedAt: string;
  isArchived?: boolean;
}
