
export interface Program {
  id: string;
  title: string;
  category: 'student' | 'personal' | 'corporate' | 'parent';
  description: string;
  whoIsItFor: string;
  gains: string[];
  content: string[];
  format: string;
  outputs: string[];
  image: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: 'öğrenci' | 'veli' | 'kişisel gelişim' | 'meslekler' | 'yurt dışı eğitim' | 'hızlı okuma';
  excerpt: string;
}

export interface Inventory {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Student {
  id: string;
  studentName: string;
  name?: string; // Compatibility alias
  coachName?: string; // Compatibility alias
  studentSchool: string;
  studentGrade: string;
  studentAge?: string;
  studentEmail?: string;
  studentPhone?: string;
  parentName?: string;
  parentPhone?: string;
  parentEmail?: string;
  password?: string;
  paymentStatus?: 'Ödendi' | 'Beklemede' | 'İptal';
  amountPaid?: number;
  registrationDate: string;
  status: string;
  testStatus?: 'Tamamlandı' | 'Beklemede';
  
  // Admin Panel Fields
  programName?: string;
  selectedPackagePrice?: string;
  packageType?: string;
  totalSessions?: number;
  completedSessions?: number;
  nextMeetingDate?: string;
  statusTag?: 'Yeni Kayıt' | 'Test Bekleniyor' | 'Test Tamamlandı' | 'Rapor Hazır' | 'Görüşme Sürecinde' | 'Takip Gerekli' | 'Tamamlandı';
  
  enneagramResult?: string;
  fullReport?: any;
  
  // New fields
  introForm?: IntroForm;
  weeklyTrackings?: WeeklyTracking[];
  goals?: Goal[];
  aiAnalyses?: AIAnalysis[];
  careerDiscoveries?: CareerDiscovery[];
  coachNotes?: string;
  riskLevel?: 'Düşük' | 'Orta' | 'Yüksek';
  progressScore?: number;
  lastSessionDate?: string;
  tags?: string[];
  meetings?: any[];
  progressNotes?: any[];

  // Comprehensive Student Coaching Tracking Modules Data
  homeworks?: StudentHomework[];
  weeklyPlans?: StudentWeeklyPlanItem[];
  schedules?: StudentScheduleItem[];
  studentGoals?: StudentGoalItem[];
  mockExams?: StudentMockExam[];
  schoolExams?: StudentSchoolExam[];
  coachingSessionsList?: StudentCoachingSession[];
  universityTargets?: StudentUniversityTarget[];
  portfolioItems?: StudentPortfolioItem[];
  parentReports?: StudentParentReport[];
  privateCoachNotes?: StudentPrivateNote[];
  documents?: StudentDocument[];
  documentsList?: StudentDocument[]; // Compatibility alias
  calendarEvents?: StudentCalendarEvent[];
  coachQuickNote?: string;
  targetExam?: string;
  targetMajor?: string;
  targetUniversity?: string;
  assignedCoach?: string;
}

// ----------------------------------------------------
// 1. ÖDEVLER MODÜLÜ (Student Homeworks)
// ----------------------------------------------------
export interface StudentHomework {
  id: string;
  studentId: string;
  subject: string; // Ders
  topic: string; // Konu
  title: string; // Ödev Başlığı
  description: string; // Açıklama
  assignedDate: string; // Veriliş Tarihi
  dueDate: string; // Son Teslim Tarihi
  estimatedHours: string | number; // Tahmini Çalışma Süresi
  priority: 'Düşük' | 'Normal' | 'Yüksek' | 'Kritik';
  status: 'Bekliyor' | 'Başlandı' | 'Devam Ediyor' | 'Tamamlandı' | 'Gecikti' | 'İptal';
  completionPercentage: number;
  studentNote?: string;
  coachNote?: string;
  fileUrl?: string;
  createdAt?: string;
}

// ----------------------------------------------------
// 2. HAFTALIK ÇALIŞMA PROGRAMI (Weekly Study Plan)
// ----------------------------------------------------
export interface StudentWeeklyPlanItem {
  id: string;
  studentId: string;
  weekStartDate: string;
  day: 'Pazartesi' | 'Salı' | 'Çarşamba' | 'Perşembe' | 'Cuma' | 'Cumartesi' | 'Pazar';
  startTime: string;
  endTime: string;
  subject: string;
  topic: string;
  studyType: 'Konu Çalışması' | 'Soru Çözümü' | 'Deneme' | 'Tekrar' | 'Kitap Okuma' | 'Proje' | 'Portfolyo' | 'İngilizce' | 'Diğer';
  targetQuestionCount: number;
  targetMinutes: number;
  actualQuestionCount: number;
  actualMinutes: number;
  status: 'Planlandı' | 'Tamamlandı' | 'Kısmen Tamamlandı' | 'Yapılmadı';
  note?: string;
}

// ----------------------------------------------------
// 3. DERS PROGRAMI (Fixed Schedule / Timetable)
// ----------------------------------------------------
export interface StudentScheduleItem {
  id: string;
  studentId: string;
  day: 'Pazartesi' | 'Salı' | 'Çarşamba' | 'Perşembe' | 'Cuma' | 'Cumartesi' | 'Pazar';
  startTime: string;
  endTime: string;
  activityType: 'Okul' | 'Dershane' | 'Özel Ders' | 'Kurs' | 'Spor' | 'Etüt' | 'Sosyal Aktivite' | 'Diğer';
  title: string;
  description?: string;
  location?: string;
  recurrence?: string;
}

// ----------------------------------------------------
// 4. HEDEFLER MODÜLÜ (Student Goals)
// ----------------------------------------------------
export interface StudentGoalItem {
  id: string;
  studentId: string;
  title: string;
  description?: string;
  goalType: 'Uzun Vadeli Hedef' | 'Üniversite Hedefi' | 'Bölüm Hedefi' | 'Sınav Hedefi' | 'Puan Hedefi' | 'Net Hedefi' | 'Ders Hedefi' | 'Aylık Hedef' | 'Haftalık Hedef' | 'Günlük Hedef' | 'Kişisel Gelişim Hedefi';
  startDate: string;
  targetDate: string;
  currentValue: number | string;
  targetValue: number | string;
  unit: string; // 'Net', 'Puan', 'Soru', 'Saat', 'Kitap', '%' vb.
  progressPercentage: number;
  status: 'Aktif' | 'Tamamlandı' | 'Beklemede' | 'İptal';
  priority: 'Düşük' | 'Normal' | 'Yüksek' | 'Kritik';
  coachComment?: string;
}

// ----------------------------------------------------
// 5. DENEME SINAVLARI (Mock Exams)
// ----------------------------------------------------
export interface MockExamSubjectNet {
  subject: string;
  questionCount: number;
  correct: number;
  wrong: number;
  empty: number;
  net: number;
}

export interface StudentMockExam {
  id: string;
  studentId: string;
  examName: string;
  examType: 'LGS' | 'TYT' | 'AYT' | 'MSÜ' | 'Okul Denemesi' | 'Dil' | 'Diğer';
  publisher: string; // Yayın / Kurum
  date: string;
  totalScore: number;
  rank?: number;
  totalParticipants?: number;
  percentile?: number;
  generalNote?: string;
  totalNet: number;
  subjects: MockExamSubjectNet[];
}

// ----------------------------------------------------
// 6. SINAV / OKUL PUANLARI (School Exams)
// ----------------------------------------------------
export interface StudentSchoolExam {
  id: string;
  studentId: string;
  subject: string;
  examType: 'Yazılı' | 'Quiz' | 'Sözlü' | 'Proje' | 'Performans' | 'Ödev' | 'Diğer';
  examName: string;
  date: string;
  score: number;
  maxScore: number;
  classAverage?: number;
  term: '1. Dönem 1. Yazılı' | '1. Dönem 2. Yazılı' | '2. Dönem 1. Yazılı' | '2. Dönem 2. Yazılı' | 'Diğer';
  note?: string;
}

// ----------------------------------------------------
// 7. KOÇLUK GÖRÜŞMELERİ (Coaching Sessions)
// ----------------------------------------------------
export interface StudentCoachingSession {
  id: string;
  studentId: string;
  sessionNo: number;
  date: string;
  sessionType: 'Yüz Yüze' | 'Online' | 'Telefon' | 'Veli Görüşmesi' | 'Öğrenci + Veli' | 'Diğer';
  durationMinutes: number;
  location: string;
  topics: string[];
  studentFeedback?: string;
  coachEvaluation: string;
  challenges?: string;
  decisions: string;
  nextWeekGoals: string;
  assignedHomework: string;
  nextSessionDate?: string;
  parentInformed: boolean;
  status: 'Tamamlandı' | 'Planlandı' | 'İptal' | 'Ertelendi';
}

// ----------------------------------------------------
// 8. ÜNİVERSİTE & BÖLÜM HEDEFLERİ (University Targets)
// ----------------------------------------------------
export interface StudentUniversityTarget {
  id: string;
  studentId: string;
  preferenceOrder?: number;
  universityName?: string;
  departmentName?: string;
  faculty?: string;
  university?: string;
  major?: string;
  country: string;
  city: string;
  universityType?: 'Devlet' | 'Vakıf' | 'Yurtdışı' | string;
  scholarship?: string;
  language?: string;
  baseRank?: number;
  baseScore?: number;
  matchProbability?: 'Yüksek İhtimal' | 'Ulaşılabilir' | 'Zorlayıcı' | 'Hayal Hedef' | string;
  applicationType?: 'YKS Merkezi Yerleştirme' | 'Özel Yetenek' | 'Yurtdışı Lisans' | 'Erken Başvuru (Early Action/Decision)' | 'Normal Başvuru (Regular)' | 'Burslu Başvuru' | string;
  priority?: '1. Tercih / Rüya Hedef' | '2. Tercih / Gerçekçi Hedef' | '3. Tercih / Güvenli Hedef' | 'Yedek' | string;
  requiredScoreRank?: string;
  currentStanding?: string;
  applicationDeadline?: string;
  website?: string;
  notes?: string;
  status?: 'Araştırılıyor' | 'Listeye Alındı' | 'Hedef' | 'Başvuru Hazırlanıyor' | 'Başvuru Yapıldı' | 'Kabul' | 'Red' | 'Bekleme Listesi' | string;
}

// ----------------------------------------------------
// 9. PORTFOLYO / BAŞVURU HAZIRLIĞI (Portfolio Prep)
// ----------------------------------------------------
export interface StudentPortfolioItem {
  id: string;
  studentId: string;
  category: 'AKADEMİK BELGELER' | 'DİL SINAVLARI' | 'BAŞVURU EVRAKLARI' | 'PORTFOLYO PROJELERİ' | string;
  subType?: string;
  title: string;
  description?: string;
  institution?: string;
  date?: string;
  startDate?: string;
  dueDate?: string;
  roleOrLevel?: string;
  score?: string; // IELTS 7.5, TOEFL 105 vb.
  status: 'Başlanmadı' | 'Hazırlanıyor' | 'Revizyonda' | 'Kontrol Edilecek' | 'Tamamlandı' | 'Devam Ediyor' | 'Planlandı' | string;
  completionPercentage?: number;
  link?: string;
  fileName?: string;
  coachNote?: string;
}

// ----------------------------------------------------
// 10. VELİ BİLGİLENDİRME (Parent Reports)
// ----------------------------------------------------
export interface StudentParentReport {
  id: string;
  studentId: string;
  reportTitle?: string;
  period?: 'Haftalık Rapor' | 'Aylık Rapor' | 'Deneme Sınavı Raporu' | 'Dönem Sonu Değerlendirmesi' | 'Özel Bilgilendirme' | string;
  reportDate?: string;
  date?: string;
  dateRange?: string;
  reportType?: 'Detaylı Veli Raporu' | 'Kısa Haftalık Rapor' | 'WhatsApp Bilgilendirme Metni' | string;
  academicSummary?: string;
  homeworkStatusSummary?: string;
  examResultsSummary?: string;
  behaviorAndMotivation?: string;
  coachRecommendations?: string;
  status?: 'Gönderildi' | 'Taslak' | 'Hazırlandı' | string;
  sentAt?: string;
  channel?: 'WhatsApp' | 'E-Posta' | 'SMS' | 'Görüşme' | string;
  content?: string;
  sentViaWhatsApp?: boolean;
  sentViaEmail?: boolean;
  createdAt?: string;
}

// ----------------------------------------------------
// 11. KOÇ NOTLARI (Private Coach Notes)
// ----------------------------------------------------
export interface StudentPrivateNote {
  id: string;
  studentId: string;
  date: string;
  title: string;
  content: string;
  category: 'Akademik' | 'Motivasyon' | 'Aile' | 'Davranış' | 'Görüşme' | 'Kariyer' | 'Üniversite' | 'Özel Not' | 'Diğer';
  importance: 'Düşük' | 'Normal' | 'Yüksek' | 'Kritik';
}

// ----------------------------------------------------
// 12. BELGELER (Documents)
// ----------------------------------------------------
export interface StudentDocument {
  id: string;
  studentId: string;
  title?: string;
  fileName?: string;
  category: 'Karne' | 'Transkript' | 'Deneme' | 'Sınav Sonucu' | 'Sertifika' | 'CV' | 'Portfolyo' | 'Başvuru Evrakı' | 'Veli Evrakı' | 'Sözleşme' | 'Diğer' | string;
  uploadDate: string;
  description?: string;
  note?: string;
  fileSize?: string;
  fileType?: string;
  fileUrl?: string;
  dataUrl?: string;
}

export type StudentDocumentItem = StudentDocument;

// ----------------------------------------------------
// 13. TAKVİM KAYITLARI (Calendar Events)
// ----------------------------------------------------
export interface StudentCalendarEvent {
  id: string;
  studentId: string;
  title: string;
  date: string;
  startTime?: string;
  endTime?: string;
  category: 'Koçluk Görüşmesi' | 'Ödev Son Tarihi' | 'Okul Sınavı' | 'Deneme Sınavı' | 'Üniversite Başvurusu' | 'IELTS / TOEFL' | 'Portfolyo Teslimi' | 'Proje' | 'Diğer';
  status: 'Planlandı' | 'Tamamlandı' | 'Gecikti';
  linkTab?: string;
}

export interface IntroForm {
  id?: string;
  studentId?: string;
  fullName: string;
  age: string;
  grade: string;
  school: string;
  phone: string;
  email: string;
  meetingDate: string;
  
  selfDescriptionThreeWords: string;
  favoritePersonalFeature: string;
  developmentArea: string;
  friendsDescription: string;
  happinessSources: string;
  
  favoriteLesson: string;
  difficultLesson: string;
  distractionFactors: string[];
  successSelfEvaluation: 'Evet' | 'Kısmen' | 'Hayır';
  successReason: string;
  
  futureProfession: string;
  interestedProfessions: string;
  dreamLife: string;
  personalGoalCheck: 'Evet' | 'Emin değilim' | 'Hayır';
  
  dailyPhoneUsage: '1–2 saat' | '3–4 saat' | '5–6 saat' | '6+ saat';
  planningHabit: 'Düzenli' | 'Bazen' | 'Hayır';
  procrastinationHabit: 'Evet' | 'Bazen' | 'Hayır';
  
  motivationSource: string;
  fearOfFailure: 'Evet' | 'Bazen' | 'Hayır';
  examFeeling: string;
  selfConfidence: 'Evet' | 'Kısmen' | 'Hayır';
  
  familyExpectation: string;
  familySupport: 'Evet' | 'Kısmen' | 'Hayır';
  friendEnvironmentEffect: 'Evet' | 'Kısmen' | 'Hayır';
  
  // New Family Information Fields
  parentName?: string;
  parentPhone?: string;
  parentEmail?: string;
  motherJob?: string;
  fatherJob?: string;
  siblingCount?: string;
  siblingEduStatus?: string;
  primaryCommunicationPerson?: string;
  familyProfessionAttitude?: string;
  
  // Coach Notes (Only visible to admin)
  coachStrengthNotes?: string;
  coachRiskNotes?: string;
  coachMotivationLevel?: number; // 1-10
  coachGoalClarity?: number; // 1-10
  coachGeneralEvaluation?: string;
  
  status: 'draft' | 'completed' | 'reviewed';
  currentStep?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface WeeklyTracking {
  id: string;
  date: string;
  haftaNo: number;
  akademikSkor: number;
  ozGuvenSkor: number;
  duygusalSkor: number;
  sosyalSkor: number;
  hedefNetligiSkor: number;
  disiplinSkor: number;
  buHaftakiKazanim: string;
  buHaftakiZorluk: string;
  hedefTamamlandiMi: boolean;
  nedenTamamlanmadi?: string;
  eylemPlani: string;
  coachNote?: string;
}

export interface Goal {
  id: string;
  baslik: string;
  motivasyon: string;
  baslangicTarihi: string;
  bitisTarihi: string;
  mevcutDurum: string;
  basariKriteri: string;
  icEngeller: string;
  mikroEylemler: string;
  durum: 'Planlandı' | 'Devam Ediyor' | 'Tamamlandı';
  onayli?: boolean;
}

export interface AIAnalysis {
  id: string;
  date: string;
  summary: string;
  keyRisks: string[];
  strengths: string[];
  weakAreas: string[];
  nextSessionFocus: string;
  actionPlan: string;
  coachQuestions: string[];
  parentSummary: string;
  progressScore: number;
  alertNeeded: boolean;
  alertLevel: 'low' | 'medium' | 'high';
}

export interface CareerDiscovery {
  id: string;
  date: string;
  venn: {
    interests: string[];
    talents: string[];
    values: string[];
  };
  swot: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };
  izotomi: {
    akademik: number;
    ozGuven: number;
    duygusalDayaniklilik: number;
    sosyalIletisim: number;
    hedefNetligi: number;
    disiplin: number;
  };
  analysis?: CareerAIAnalysis;
}

export interface CareerAIAnalysis {
  careerDirections: { title: string; description: string }[];
  strongAreas: string[];
  developmentAreas: string[];
  strategicAdvantages: string[];
  riskFactors: string[];
  recommendedActions: string[];
  nextStepPlan: string[];
  motivationMessage: string;
  powerfulQuestions: string[];
}
