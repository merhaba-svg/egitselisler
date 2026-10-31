// ====================================================
// YURT DIŞI ÜNİVERSİTE HAZIRLIK + ÖĞRENCİ KOÇLUĞU
// Types & Data Structures - Eğitsel İşler Akademisi
// ====================================================

export type AbroadSubMenu =
  | 'genel_bakis'
  | 'baslangic_profili'
  | 'kendini_tanima'
  | 'meslek_kesfi'
  | 'bolum_karari'
  | 'ulke_universite'
  | 'akademik_takip'
  | 'ingilizce_takip'
  | 'aktivite_profil'
  | 'universite_arastirma'
  | 'yol_haritasi'
  | 'kocluk_gorusmeleri'
  | 'basvuru_hazirligi'
  | 'universite_basvurulari'
  | 'kabul_karar'
  | 'belgeler'
  | 'raporlar';

// 1. ADIM: İLK GÖRÜŞME VE BAŞLANGIÇ PROFİLİ
export interface InternationalStudentProfile {
  id: string;
  studentId: string;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;

  // Temel Bilgiler
  studentName: string;
  fullName?: string;
  date: string;
  grade: '10. Sınıf' | '11. Sınıf' | '12. Sınıf' | 'Mezun' | string;
  gradeLevel?: string;
  school: string;
  schoolName?: string;
  coach: string;
  coachName?: string;
  consultingStartDate?: string;
  applicationYear: string; // e.g. "2027"

  // Öğrenciyi Tanıma
  threeWordsDescription: string;
  favoriteSubjects: string;
  challengingSubjects: string;
  outsideInterests: string;
  strongTraits: string;
  coachingExpectations: string;

  // Yurt Dışı Hedefi
  abroadStudyReason: string;
  targetCountriesAndCities: string;
  targetCountries?: string[];
  targetCareerOrMajor: string;
  targetMajors?: string[];
  decisionOwnershipScore: number; // 1-10 "Bu karar ne kadar öğrenciye ait?"
  parentExpectations: string;

  // Koç Değerlendirmesi (1-10)
  ratingGoalClarity: number; // Hedef Netliği
  ratingAcademicAwareness: number; // Akademik Farkındalık
  ratingSelfDiscipline: number; // Öz Disiplin
  ratingTimeManagement: number; // Zaman Yönetimi
  ratingMotivation: number; // Motivasyon
  ratingSelfAwareness: number; // Kendini Tanıma
  ratingAbroadAwareness: number; // Yurt Dışı Hazırlık Farkındalığı

  // Sonuç Alanları
  priorityGrowthArea: string; // Öncelikli Gelişim Alanı
  firstAcademicGoal: string; // İlk Akademik Hedef
  firstAbroadGoal: string; // İlk Yurt Dışı Hedefi
  nextMeetingDate: string; // Bir Sonraki Görüşme Tarihi
  coachNote: string; // Koç Notu
}

// 2. ADIM: KENDİNİ TANIMA VE GÜÇLÜ YÖNLER
export type CareerClusterCategory =
  | 'Sağlık'
  | 'Psikoloji'
  | 'Hukuk'
  | 'İletişim'
  | 'Medya'
  | 'Tasarım'
  | 'Mimarlık'
  | 'Mühendislik'
  | 'Bilgisayar / Teknoloji'
  | 'İşletme'
  | 'Ekonomi'
  | 'Sosyal Bilimler'
  | 'Sanat'
  | 'Diğer';

export interface SelfDiscoveryRecord {
  id: string;
  studentId: string;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;

  timeFliesActivities: string; // Hangi işleri yaparken zamanın nasıl geçtiğini anlamıyorsun?
  friendsHelpTopics: string; // Hangi konularda arkadaşların senden yardım ister?
  workPreference: 'İnsanlarla' | 'Sayılarla' | 'Fikirlerle' | 'Tasarım / Yaratıcılık' | 'Teknolojiyle' | string; // İnsanlarla mı, sayılarla mı...?
  threeProudAchievements: string; // Başardığın ve gurur duyduğun üç şey nedir?
  strongestTraits: string; // Kendinde en güçlü gördüğün özellikler neler?
  naturalSubjects: string; // Hangi dersler sana daha doğal geliyor?
  excitingResearchAreas: string; // Hangi alanları araştırmak seni heyecanlandırıyor?

  // Alanlar
  strengths: string; // Güçlü Yönler
  interests: string; // İlgi Alanları
  skills: string; // Beceriler
  values: string; // Değerler
  studentSelfDescription: string; // Öğrencinin Kendini Tanımlaması
  coachNote: string; // Koç Notu

  // Çıktı: Araştırılacak Meslek Kümeleri
  targetCareerClusters: CareerClusterCategory[];
}

// 3. ADIM: MESLEK ALANI KEŞİF VE KARAR SÜRECİ
export type CareerResearchStatus =
  | 'Araştırılmadı'
  | 'Araştırılıyor'
  | 'Görüşme Yapıldı'
  | 'Deneyimlendi'
  | 'Elendi'
  | 'Öncelikli';

export interface CareerExplorationChecklist {
  dailyLifeKnown: boolean; // Bu meslek günlük hayatta ne yapar?
  skillsRequiredKnown: boolean; // Hangi beceriler gerekir?
  workEnvironmentKnown: boolean; // Çalışma ortamı nasıldır?
  degreePathsKnown: boolean; // Hangi üniversite bölümleri bu mesleğe götürür?
  lifestyleFits: boolean; // Bu meslek bana uygun bir yaşam tarzı sunuyor mu?
  professionalInterviewPlannedOrDone: boolean; // Bu alanda çalışan biriyle görüşebilir miyim?
  shortProjectOrCourseDone: boolean; // Kısa bir proje / kurs / deneyim yapabilir miyim?
}

export interface CareerExplorationItem {
  id: string;
  studentId: string;
  careerName: string; // Meslek / Alan
  whyInterested: string; // Neden İlgimi Çekiyor?
  matchWithStrengths: string; // Güçlü Yönlerimle Uyumu
  matchWithInterests: string; // İlgi Alanlarımla Uyumu
  matchWithLifestyle: string; // Yaşam Tarzıma Uyumu
  isResearched: boolean; // Araştırma Yapıldı mı?
  scoreOutOf10: number; // Puan /10
  coachNote: string; // Koç Notu
  checklist: CareerExplorationChecklist;
  status: CareerResearchStatus;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

export interface CareerExplorationSummary {
  priorityCareerField: string; // 1. Öncelikli Meslek Alanı
  alternativeCareerField: string; // 2. Alternatif Meslek Alanı
  missingInformationForDecision: string; // Karar İçin Eksik Bilgi
  nextActionStep: string; // Bir Sonraki Çalışma
}

// 4. ADIM: YURT DIŞINDA OKUNACAK BÖLÜM KARARI
export interface DegreeDecisionChecklist {
  curriculumExaminedInTwoUnis: boolean; // En az iki üniversitede bölüm ders planını incele
  alumniCareersResearched: boolean; // Mezunların yaptığı işleri araştır
  similarDegreesCompared: boolean; // Benzer isimli bölümleri karşılaştır
  entryRequirementsChecked: boolean; // Üniversite giriş şartlarını kontrol et
  highSchoolCoursesChecked: boolean; // Gerekli lise derslerini kontrol et
  portfolioRequirementChecked: boolean; // Portfolyo gerekiyor mu kontrol et
  extraExamsChecked: boolean; // Ek sınav gerekiyor mu kontrol et
  languageRequirementsChecked: boolean; // Dil şartlarını kontrol et
}

export interface DegreeOptionItem {
  id: string;
  studentId: string;
  degreeName: string; // Bölüm
  contentAppealing: string; // İçeriği İlgimi Çekiyor mu?
  matchWithCareerGoal: string; // Meslek Hedefimle Uyumu
  matchWithStrongSubjects: string; // Güçlü Derslerimle Uyumu
  matchWithStrengths: string; // Güçlü Yönlerimle Uyumu
  abroadStudyOptions: string; // Yurt Dışı Eğitim Seçenekleri
  entryRequirements: string; // Giriş Şartları
  specialConditions: string; // Özel Şartlar
  scoreOutOf10: number; // Puan /10
  checklist: DegreeDecisionChecklist;
  isPrimaryChoice?: boolean;
  isAlternativeChoice?: boolean;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

export interface DegreeDecisionSummary {
  primaryDegreeGoal: string; // Ana Bölüm Hedefi
  alternativeDegreeGoal: string; // Alternatif Bölüm
  decisionDate: string; // Karar Tarihi
  reEvaluationDate: string; // Tekrar Değerlendirme Tarihi
  coachNote: string; // Koç Notu
}

// 5. ADIM: ÜLKE VE ÜNİVERSİTE TERCİH KRİTERLERİ
export interface PreferenceCriteriaScores {
  departmentQuality: number; // Bölüm Kalitesi 1-5
  academicReputation: number; // Üniversitenin Akademik Seviyesi 1-5
  cityFactor: number; // Şehir 1-5
  lifestyle: number; // Yaşam Tarzı 1-5
  instructionLanguage: number; // Eğitim Dili 1-5
  tuitionFee: number; // Okul Ücreti 1-5
  costOfLiving: number; // Yaşam Maliyeti 1-5
  scholarshipAvailability: number; // Burs 1-5
  campusLife: number; // Kampüs 1-5
  internshipOpportunities: number; // Staj Olanakları 1-5
  careerOpportunities: number; // Kariyer Olanakları 1-5
  postGraduationWorkVisa: number; // Mezuniyet Sonrası Çalışma İzni / Olanakları 1-5
  distanceToFamily: number; // Aileye Uzaklık 1-5
  safety: number; // Güvenlik 1-5
  otherFactor: number; // Diğer 1-5
}

export interface CountryPreferenceRecord {
  id: string;
  studentId: string;
  criteriaScores: PreferenceCriteriaScores;
  priorityCountries: string[]; // Öncelikli Ülkeler
  alternativeCountries: string[]; // Alternatif Ülkeler
  studentNonNegotiables: string; // Öğrencinin Vazgeçilmez Kriterleri
  parentNonNegotiables: string; // Ailenin Vazgeçilmez Kriterleri
  budgetRange: string; // Bütçe Aralığı (Örn: $25.000 - $40.000 / yıl)
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

// 6. ADIM: AKADEMİK GELİŞİM TAKİBİ
export interface CourseGradeTrackingItem {
  id: string;
  studentId: string;
  courseName: string; // Ders
  currentGrade: number; // Mevcut Not
  targetGrade: number; // Hedef Not
  strengthOrGrowth: 'Güçlü' | 'Gelişime Açık'; // Güçlü / Gelişime Açık
  actionPlanThisTerm: string; // Bu Dönem Yapılacak
  lastEvaluationDate: string; // Son Değerlendirme Tarihi
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

export interface AcademicOverallTracking {
  id: string;
  studentId: string;
  overallGPA: string; // GPA / Ortalama (Örn: 92.4 veya 3.82)
  termGPA: string; // Dönem Ortalaması
  strongestCourses: string; // En Güçlü Dersler
  coursesNeedingImprovement: string; // Geliştirilmesi Gereken Dersler
  academicRisks: string; // Akademik Riskler
  coachNote: string; // Koç Notu
  createdAt: string;
  updatedAt: string;
}

// 7. ADIM: İNGİLİZCE GELİŞİM TAKİBİ
export type EnglishExamType =
  | 'IELTS'
  | 'TOEFL'
  | 'Duolingo English Test'
  | 'Cambridge'
  | 'Henüz Belirlenmedi'
  | 'Diğer';

export interface EnglishSubScores {
  reading: number; // Reading skoru (örn: 7.5 veya 1-10)
  writing: number;
  listening: number;
  speaking: number;
}

export interface EnglishMockExamResult {
  id: string;
  date: string;
  examType: string;
  totalScore: string;
  reading: string;
  writing: string;
  listening: string;
  speaking: string;
  notes: string;
}

export interface EnglishTrackingRecord {
  id: string;
  studentId: string;
  currentEnglishLevel: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | string; // Mevcut Seviye
  targetEnglishLevel: 'B2' | 'C1' | 'C2' | string; // Hedef Seviye
  examType: EnglishExamType; // Sınav Türü
  targetScore: string; // Hedef Skor
  currentScore: string; // Mevcut Skor
  plannedExamDate: string; // Sınav Tarihi
  subScores: EnglishSubScores;
  mockExamResults: EnglishMockExamResult[];
  studyPlan: string; // Çalışma Planı
  coachEvaluation: string;
  createdAt: string;
  updatedAt: string;
}

// 8. ADIM: AKTİVİTE VE PROFİL GELİŞTİRME
export type ActivityCategoryType =
  | 'Kulüp'
  | 'Spor'
  | 'Sanat'
  | 'Gönüllülük'
  | 'Sosyal Sorumluluk'
  | 'Akademik Proje'
  | 'Araştırma'
  | 'Online Kurs'
  | 'Yaz Okulu'
  | 'Staj'
  | 'İş Deneyimi'
  | 'Yarışma'
  | 'Ödül'
  | 'Portfolyo Çalışması'
  | 'Diğer';

export interface StudentActivityItem {
  id: string;
  studentId: string;
  activityName: string; // Aktivite Adı
  category: ActivityCategoryType; // Kategori
  startDate: string; // Başlangıç Tarihi
  endDate: string; // Bitiş Tarihi
  isOngoing: boolean; // Devam Ediyor mu?
  studentRole: string; // Öğrencinin Rolü
  whatLearned: string; // Ne Öğrendi?
  skillsDeveloped: string; // Hangi Beceriyi Geliştirdi?
  relationToTargetMajor: string; // Hedef Bölümle İlişkisi
  documentOrCertificateName?: string; // Belge / Sertifika
  coachNote: string; // Koç Notu
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

// 9. ADIM: ÜNİVERSİTE ARAŞTIRMA MODÜLÜ
export type UniversitySearchCategory =
  | 'Zor'
  | 'Hedef'
  | 'Güvenli'
  | 'Araştırılıyor'
  | 'Elendi';

export interface UniversityResearchItem {
  id: string;
  studentId: string;
  universityName: string; // Üniversite
  country: string; // Ülke
  city: string; // Şehir
  degreeProgram: string; // Bölüm
  programUrl: string; // Program Linki
  instructionLanguage: string; // Eğitim Dili
  durationYears: string; // Program Süresi (örn: 3 yıl, 4 yıl)
  academicEntryRequirement: string; // Akademik Giriş Şartı (GPA, IB, AP, vb.)
  languageRequirement: string; // Dil Şartı (IELTS 6.5 vb.)
  annualTuitionFee: string; // Yıllık Ücret
  estimatedLivingCost: string; // Tahmini Yaşam Maliyeti
  scholarshipOpportunities: string; // Burs
  portfolioRequired: boolean | string; // Portfolyo
  extraExamRequired: boolean | string; // Ek Sınav (SAT, UCAT vb.)
  applicationSystem: string; // Başvuru Sistemi (Common App, UCAS, Uni-Assist vb.)
  applicationDeadline: string; // Başvuru Son Tarihi
  studentComment: string; // Öğrenci Yorumu
  coachComment: string; // Koç Yorumu
  category: UniversitySearchCategory; // Kategori
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

// 10. ADIM: 10-12. SINIF YOL HARİTASI
export type MilestoneStatus =
  | 'Bekliyor'
  | 'Devam Ediyor'
  | 'Tamamlandı'
  | 'Gerekli Değil';

export type RoadmapPhaseKey =
  | 'GRADE_10'
  | 'GRADE_10_SUMMER'
  | 'GRADE_11'
  | 'GRADE_11_SUMMER'
  | 'GRADE_12'
  | 'POST_ADMISSION';

export interface RoadmapMilestoneItem {
  id: string;
  studentId: string;
  phase: RoadmapPhaseKey;
  phaseTitle: string;
  title: string;
  description: string;
  status: MilestoneStatus;
  targetDate?: string;
  completedDate?: string;
  notes?: string;
  orderIndex: number;
}

// 11. ADIM: AYLIK KOÇLUK GÖRÜŞME FORMU
export interface AbroadCoachingSession {
  id: string;
  studentId: string;
  sessionDate: string; // Görüşme Tarihi
  sessionNo: number; // Görüşme No
  durationMinutes: number; // Görüşme Süresi (dk)

  // Sorular
  whatWentWell: string; // Geçen görüşmeden bu yana ne iyi gitti?
  whereStruggled: string; // Nerede zorlandın?
  completedTasks: string; // Geçen görüşmede verilen görevlerin hangileri tamamlandı?
  uncompletedTasksReason: string; // Tamamlanmayan görevler neden tamamlanmadı?
  monthMainPriority: string; // Bu ay en önemli önceliğin ne?
  requestedSupportTopic: string; // Bu ay hangi konuda destek istiyorsun?

  // Puanlama (1-10)
  scoreAcademicRoutine: number; // Akademik Düzen /10
  scoreSelfDiscipline: number; // Öz Disiplin /10
  scoreTimeManagement: number; // Zaman Yönetimi /10
  scoreMotivation: number; // Motivasyon /10
  scoreEnglishProgress: number; // İngilizce /10
  scoreAbroadPreparation: number; // Yurt Dışı Hazırlık /10

  // Sonuç
  monthMainGoal: string; // Bu Ayın Ana Hedefi
  threeTasksOfTheMonth: [string, string, string] | string[]; // Bu Ayın 3 Görevi
  coachNote: string; // Koç Notu
  nextMeetingDate: string; // Sonraki Görüşme Tarihi

  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

// 12. ADIM: BAŞVURUYA GEÇİŞ KONTROL LİSTESİ
export interface ApplicationChecklistItems {
  degreeGoalClarified: boolean; // Bölüm hedefi netleşti
  countryPreferencesNarrowed: boolean; // Ülke tercihleri daraltıldı
  universityLongListReady: boolean; // Üniversite uzun listesi hazır
  academicGradesAudited: boolean; // Akademik notlar kontrol edildi
  transcriptVerified: boolean; // Transcript kontrol edildi
  englishExamPlanReady: boolean; // İngilizce sınav planı hazır
  englishExamScoreReady: boolean; // İngilizce sonucu hazır
  activityListPrepared: boolean; // Aktivite listesi hazır
  cvReady: boolean; // CV hazır
  essayWorkStarted: boolean; // Essay / Personal Statement çalışması başladı
  referenceTeachersDetermined: boolean; // Referans öğretmenleri belirlendi
  portfolioPlanReadyIfRequired: boolean; // Portfolyo gerekiyorsa plan hazır
  deadlinesTableReady: boolean; // Deadline tablosu hazır
  familyBudgetFinalized: boolean; // Aile bütçesi netleşti
}

export interface ApplicationChecklistRecord {
  id: string;
  studentId: string;
  checklist: ApplicationChecklistItems;
  missingTopics: string; // Eksik Konular
  targetCompletionDate: string; // Tamamlanma Hedef Tarihi
  nextAuditDate: string; // Bir Sonraki Kontrol Tarihi
  notes?: string;
  updatedAt: string;
}

// 13. ADIM: ÜNİVERSİTE BAŞVURU TAKİBİ
export type UniversityApplicationStatus =
  | 'Hazırlanıyor'
  | 'Gönderildi'
  | 'Ek Belge Bekleniyor'
  | 'Üniversite İnceliyor'
  | 'Mülakat'
  | 'Kabul'
  | 'Şartlı Kabul'
  | 'Waitlist'
  | 'Red'
  | 'Vazgeçildi';

export interface UniversityApplicationItem {
  id: string;
  studentId: string;
  universityName: string; // Üniversite
  degreeProgram: string; // Bölüm
  country: string; // Ülke
  applicationDate: string; // Başvuru Tarihi
  deadline: string; // Deadline
  applicationSystem: string; // Başvuru Sistemi (Common App, UCAS vb.)
  applicationFee: string; // Başvuru Ücreti
  applicationID: string; // Başvuru ID / Portal No
  documentsCompleted: boolean; // Belgeler Tamamlandı mı?
  status: UniversityApplicationStatus; // Durum
  notes: string; // Notlar
  lastUpdateDate: string; // Son Güncelleme Tarihi
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

// 14. ADIM: KABUL VE ÜNİVERSİTE KARAR MATRİSİ
export interface DecisionMatrixScores {
  academicQuality: number; // Akademik Kalite 1-5
  degreeAlignment: number; // Bölüm Uyumu 1-5
  cityScore: number; // Şehir 1-5
  costOfLiving: number; // Yaşam Maliyeti 1-5
  tuitionFee: number; // Ücret 1-5
  scholarship: number; // Burs 1-5
  campusLife: number; // Kampüs 1-5
  careerOpportunities: number; // Kariyer Olanakları 1-5
  studentFit: number; // Öğrenci Uyumu 1-5
}

export interface DecisionMatrixItem {
  id: string;
  studentId: string;
  universityName: string; // Üniversite
  degreeProgram: string; // Bölüm
  scores: DecisionMatrixScores;
  totalScore: number; // Toplam Puan (max 45)
  isPrimaryChoice?: boolean;
  isSecondaryChoice?: boolean;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

export interface DecisionMatrixSummary {
  primaryChoiceUniversity: string; // Öncelikli Üniversite
  secondaryChoiceUniversity: string; // İkinci Seçenek
  decisionDate: string; // Karar Tarihi
  decisionNote: string; // Karar Notu
}

// 16. ADIM: BELGELER (DOKÜMAN YÖNETİMİ)
export type AbroadDocumentCategory =
  | 'Transkript'
  | 'Pasaport'
  | 'İngilizce Sınav Sonuç Belgesi'
  | 'Referans Mektubu (Lise)'
  | 'Referans Mektubu (2)'
  | 'CV / Aktivite Listesi'
  | 'Personal Statement / Motivasyon Mektubu'
  | 'Ek Essay'
  | 'Portfolyo'
  | 'Banka Yazısı / Finansal Garanti'
  | 'Kabul Mektubu'
  | 'Vize Başvuru Evrakları'
  | 'Konaklama / Kayıt Belgesi'
  | 'Diğer';

export interface AbroadDocumentItem {
  id: string;
  studentId: string;
  title: string;
  category: AbroadDocumentCategory;
  date: string;
  fileUrl?: string;
  fileSize?: string;
  status: 'Eksik' | 'Hazırlanıyor' | 'Onaylandı' | 'Yüklendi';
  notes?: string;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

// YURT DIŞI HAZIRLIK İLERLEME ÖZETİ
export type AbroadStepKey =
  | 'dashboard'
  | 'initialProfile'
  | 'selfDiscovery'
  | 'careerExploration'
  | 'degreeDecision'
  | 'countryPreferences'
  | 'academicPreparation'
  | 'academicTracking'
  | 'englishTracking'
  | 'standardExams'
  | 'examSchedule'
  | 'activityProfile'
  | 'universityResearch'
  | 'motivationLetters'
  | 'motivationEssay'
  | 'applicationMaterials'
  | 'finalUniversityList'
  | 'scholarshipsBudget'
  | 'scholarshipBudget'
  | 'interviewPreparation'
  | 'interviewPrep'
  | 'finalDecisionRegistration'
  | 'finalDecision'
  | 'visaAccommodation'
  | 'documents'
  | 'reports';

// 7b. STANDART SINAVLAR (SAT/ACT/AP/IB)
export type StandardExamType = 
  | 'SAT' 
  | 'ACT' 
  | 'AP' 
  | 'IB' 
  | 'A-Level' 
  | 'YÖS' 
  | 'IELTS' 
  | 'TOEFL' 
  | 'Duolingo' 
  | 'Üniversiteye Özel Giriş Sınavı' 
  | 'Diğer';

export type StandardExamStatus = 
  | 'Planlandı' 
  | 'Hazırlık Sürüyor' 
  | 'Kayıt Yapıldı' 
  | 'Sınav Girildi' 
  | 'Sonuç Alındı' 
  | 'Tamamlandı' 
  | 'Tekrar Edilecek' 
  | 'İptal';

export type ExamPrepMethod = 
  | 'Bireysel Çalışma' 
  | 'Özel Ders' 
  | 'Hazırlık Kursu' 
  | 'Online Platform' 
  | 'Koçluk Desteği' 
  | 'Kurs' 
  | 'Bireysel' 
  | 'Okul';

export interface StandardExamItem {
  id: string;
  studentId: string;
  examType: StandardExamType | string;
  examName: string;
  subjectName?: string;
  subjectArea?: string;
  targetScore: string;
  officialScore?: string;
  examDate?: string;
  status: StandardExamStatus | string;
  prepMethod?: ExamPrepMethod | string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

// 10. MOTİVASYON VE ESSAY TAKİBİ
export type EssayCategoryType = 
  | 'Ana Motivasyon Mektubu (SOP / Personal Statement)'
  | 'Neden Bu Üniversite?'
  | 'Neden Bu Bölüm?'
  | 'Liderlik Essay’i'
  | 'Zorluk / Başarısızlık Hikayesi'
  | 'Çeşitlilik / Topluluk Katkısı'
  | 'Ek Soru'
  | 'Common App Personal Essay' 
  | 'Supplemental Essay' 
  | 'Statement of Purpose (SOP)' 
  | 'Motivation Letter' 
  | 'Diversity Statement' 
  | 'Activity Essay' 
  | 'Diğer';

export type EssayStatusType = 
  | 'Başlanmadı'
  | 'Taslak 1 Yazılıyor'
  | 'Koç İncelemesinde'
  | 'Revizyonda'
  | 'Final Onaylandı'
  | 'Gönderildi'
  | 'Fikir Aşamasında' 
  | 'İlk Taslak (Draft 1)' 
  | 'Revizyon 1' 
  | 'Revizyon 2' 
  | 'Koç Onayladı' 
  | 'Son Hal (Final)';

export interface MotivationEssayItem {
  id: string;
  studentId: string;
  essayTitle?: string;
  title?: string;
  targetUniversityOrProgram?: string;
  targetUniversity?: string;
  essayCategory?: EssayCategoryType | string;
  category?: EssayCategoryType | string;
  promptOrTopic?: string;
  wordLimit?: string;
  wordCountLimit?: number;
  currentWordCount?: number;
  draft1Date?: string;
  draft2Date?: string;
  draft3Date?: string;
  finalDate?: string;
  coachFeedback?: string;
  studentNote?: string;
  status: EssayStatusType | string;
  draftUrlOrContent?: string;
  deadline?: string;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

// 11. BAŞVURU MATERYALLERİ & RESMİ BELGELER
export type DocumentStatusType = 
  | 'Eksik' 
  | 'Hazırlanıyor' 
  | 'Tercümede' 
  | 'Noter Onayında' 
  | 'Yüklendi / Hazır' 
  | 'Kabul Edildi'
  | 'Revize Edilecek'
  | 'Onaylandı'
  | 'Yüklendi'
  | 'İnceleniyor'
  | 'İstenmedi';

export interface ApplicationDocumentItem {
  id: string;
  studentId: string;
  documentName: string;
  category: string;
  isRequired: boolean;
  status: DocumentStatusType | string;
  targetUniversities?: string;
  deadline?: string;
  fileUrl?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

// 12. NİHAİ ÜNİVERSİTE LİSTESİ VE BAŞVURULAR
export type FinalUniBalanceType = 
  | 'Reach' 
  | 'Target' 
  | 'Safety' 
  | 'Dream / Reach (Hayal)' 
  | 'Target / Match (Hedef)' 
  | 'Safety (Güvenli Liman)';

export type ApplicationRoundType = 
  | 'Numerus Fixus' 
  | 'Early Decision (ED)' 
  | 'Early Action (EA)' 
  | 'Regular Decision (RD)' 
  | 'Rolling Admission' 
  | 'UCAS Round' 
  | 'Diğer';

export type FinalApplicationStatus = 
  | 'Hazırlanıyor'
  | 'Gönderildi'
  | 'Eksik Belge'
  | 'Kabul'
  | 'Ret'
  | 'Bekleme Listesi'
  | 'Araştırılıyor' 
  | 'Başvuru Hazırlığı' 
  | 'Başvuru Gönderildi' 
  | 'Mülakat Aşamasında' 
  | 'Kabul (Offer)' 
  | 'Şartlı Kabul' 
  | 'Ret (Reject)' 
  | 'Bekleme Listesi (Waitlist)';

export interface FinalUniversityApplicationItem {
  id: string;
  studentId: string;
  preferenceOrder?: number;
  universityName: string;
  country: string;
  city?: string;
  majorProgram: string;
  balanceType: FinalUniBalanceType | string;
  roundType: ApplicationRoundType | string;
  deadline: string;
  portalLink?: string;
  applicationFee?: string;
  status: FinalApplicationStatus | string;
  offerDetails?: string;
  scholarshipOffer?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

// 13. BURS VE BÜTÇE PLANLAMA
export type ScholarshipType = 
  | 'Başarı (Merit)'
  | 'İhtiyaç (Need-based)'
  | 'Spor'
  | 'Sanat'
  | 'Merit-Based (Akademik Başarı)' 
  | 'Need-Based (Maddi Destek)' 
  | 'Sport / Talent (Yetenek)' 
  | 'Hükümet Bursu' 
  | 'Vakıf / Kurum'
  | 'Vakıf / Kurum Bursu'
  | 'Diğer';

export type ScholarshipCoverageType = 
  | 'Tam Eğitim (%100 Harç)'
  | 'Kısmi Eğitim Harç İndirimi'
  | 'Konaklama Desteği'
  | 'Aylık Harçlık / Yaşam'
  | 'Tam Kapsamlı (Full Ride)'
  | 'Tam Burs (%100)' 
  | 'Kısmi Harç İndirimi' 
  | 'Yaşam Gideri Desteği' 
  | 'Tek Seferlik Ödül';

export type ScholarshipStatusType = 
  | 'Araştırılıyor' 
  | 'Başvuru Yapıldı' 
  | 'Mülakat Aşaması'
  | 'Mülakata Çağrıldı' 
  | 'Kabul Edildi'
  | 'Kazanıldı' 
  | 'Ret';

export interface ScholarshipItem {
  id: string;
  studentId: string;
  scholarshipName: string;
  provider: string;
  amountOrPercentage: string;
  type: ScholarshipType;
  coverage: ScholarshipCoverageType;
  deadline: string;
  status: ScholarshipStatusType;
  requirements?: string;
  applicationUrl?: string;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

export interface AnnualCostCalculation {
  id: string;
  studentId: string;
  universityName: string;
  country: string;
  currency: 'USD' | 'EUR' | 'GBP' | 'CAD' | 'TRY' | string;
  tuitionFee: number;
  livingCosts: number;
  healthInsurance: number;
  flightAndTravel: number;
  booksAndSupplies: number;
  estimatedScholarship: number;
  netAnnualTotal: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

// 14. MÜLAKAT HAZIRLIĞI
export type InterviewType = 
  | 'Mezun Mülakatı (Alumni Interview)'
  | 'Akademik Mülakat'
  | 'Komite / Kabul Ofisi Mülakatı'
  | 'Video Mülakat (Kira Talent vb.)'
  | 'Alumni Mülakatı' 
  | 'Akademik / Fakülte Mülakatı' 
  | 'Kira / Video (Asenkron)' 
  | 'Vize Mülakatı' 
  | 'Burs Mülakatı'
  | 'Diğer';

export type InterviewFormatType = 
  | 'Zoom / Online' 
  | 'Yüz Yüze' 
  | 'Otomatik Kayıt (Kira/Sonru)' 
  | 'Telefon'
  | 'Asenkron Video (Kira Talent / VidCruiter)'
  | 'Diğer';

export type InterviewResultType = 
  | 'Bekleniyor'
  | 'Başarılı'
  | 'Tekrar Simülasyon'
  | 'Tamamlandı'
  | 'Hazırlık Aşamasında' 
  | 'Simülasyon Tamamlandı' 
  | 'Gerçek Mülakat Yapıldı' 
  | 'Olumlu Geri Bildirim' 
  | 'Geliştirilmeli';

export interface InterviewPrepItem {
  id: string;
  studentId: string;
  institutionOrUniversity?: string;
  universityOrProgram?: string;
  interviewType: InterviewType | string;
  format: InterviewFormatType | string;
  date?: string;
  mockInterviewScore?: number;
  coachNotes?: string;
  studentReflection?: string;
  resultStatus: InterviewResultType | string;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

// 15. NİHAİ KARAR VE KAYIT
export interface FinalDecisionRegistrationRecord {
  id: string;
  studentId: string;
  chosenUniversity: string;
  chosenMajor: string;
  country: string;
  city?: string;
  depositPaid: boolean;
  depositAmount?: string;
  depositDate?: string;
  enrollmentConfirmationCode?: string;
  housingApplicationDone: boolean;
  i20OrCasReceived: boolean;
  coachFinalNote?: string;
  familyConfirmation: boolean;
  celebrationDate?: string;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

// 17. VİZE VE KONAKLAMA
export type VisaStatusType = 
  | 'Başlanmadı'
  | 'Belgeler Hazırlanıyor'
  | 'Randevu Alındı'
  | 'Değerlendirmede'
  | 'Onaylandı'
  | 'Ret'
  | 'Evraklar Toplanıyor' 
  | 'Başvuru Yapıldı' 
  | 'İncelemede' 
  | 'Vize Onaylandı' 
  | 'Ek Belge İstendi' 
  | 'Reddedildi';

export type AccommodationType = 
  | 'Üniversite Yurdu'
  | 'Özel Yurt (Student Housing)'
  | 'Paylaşımlı Ev / Daire'
  | 'Aile Yanı (Homestay)'
  | 'Üniversite Yurdu (On-Campus)' 
  | 'Özel Öğrenci Yurdu' 
  | 'Öğrenci Evi / Daire' 
  | 'Geçici Konaklama'
  | 'Diğer';

export type AccommodationStatusType = 
  | 'Araştırılıyor' 
  | 'Başvuru Yapıldı'
  | 'Bekleme Listesi'
  | 'Onaylandı'
  | 'İptal'
  | 'Başvuru Gönderildi' 
  | 'Depozito Ödendi' 
  | 'Oda Tahsis Edildi' 
  | 'Sözleşme İmzalandı';

export interface VisaProcessRecord {
  id: string;
  studentId: string;
  targetCountry: string;
  visaType: string;
  appointmentDate?: string;
  consulateLocation?: string;
  trackingNumber?: string;
  status: VisaStatusType | string;
  checklistNotes?: string;
  resultDate?: string;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

export interface AccommodationItem {
  id: string;
  studentId: string;
  accommodationType?: AccommodationType | string;
  type?: AccommodationType | string;
  cityOrArea?: string;
  nameOrLocation?: string;
  applicationStartDate?: string;
  deadline?: string;
  monthlyOrAnnualCost?: string;
  monthlyCost?: string;
  depositPaid?: boolean;
  contractSigned?: boolean;
  status: AccommodationStatusType | string;
  leaseStartDate?: string;
  leaseEndDate?: string;
  address?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

export interface AbroadProgressStageStatus {
  stageKey:
    | 'baslangic'
    | 'tanima'
    | 'meslek'
    | 'bolum'
    | 'ulke'
    | 'akademik'
    | 'ingilizce'
    | 'profil'
    | 'universite'
    | 'belgeler'
    | 'basvurular';
  label: string;
  isCompleted: boolean;
  scorePercent: number;
}

export interface AbroadStudentBundle {
  studentId: string;
  profile?: InternationalStudentProfile;
  initialProfile?: InternationalStudentProfile;
  selfDiscovery?: SelfDiscoveryRecord;
  careerExplorations?: CareerExplorationItem[];
  careerSummary?: CareerExplorationSummary;
  degreeDecisions?: DegreeOptionItem[];
  degreeSummary?: DegreeDecisionSummary;
  countryPreferences?: CountryPreferenceRecord;
  courseGrades?: CourseGradeTrackingItem[];
  academicOverall?: AcademicOverallTracking;
  englishTracking?: EnglishTrackingRecord;
  standardExams?: StandardExamItem[];
  activities?: StudentActivityItem[];
  universityResearches?: UniversityResearchItem[];
  motivationEssays?: MotivationEssayItem[];
  applicationDocuments?: ApplicationDocumentItem[];
  roadmap?: RoadmapMilestoneItem[];
  coachingSessions?: AbroadCoachingSession[];
  applicationChecklist?: ApplicationChecklistRecord;
  applications?: UniversityApplicationItem[];
  finalApplications?: FinalUniversityApplicationItem[];
  scholarships?: ScholarshipItem[];
  annualCosts?: AnnualCostCalculation[];
  interviewPreps?: InterviewPrepItem[];
  finalDecisionRegistration?: FinalDecisionRegistrationRecord;
  visaProcess?: VisaProcessRecord;
  accommodations?: AccommodationItem[];
  decisionMatrix?: DecisionMatrixItem[];
  decisionSummary?: DecisionMatrixSummary;
  documents?: AbroadDocumentItem[];
}

export type StudentAbroadBundle = AbroadStudentBundle;

