import { 
  Student, 
  StudentHomework, 
  StudentWeeklyPlanItem, 
  StudentScheduleItem, 
  StudentGoalItem, 
  StudentMockExam, 
  StudentSchoolExam, 
  StudentCoachingSession, 
  StudentUniversityTarget, 
  StudentPortfolioItem, 
  StudentParentReport, 
  StudentPrivateNote, 
  StudentDocument, 
  StudentCalendarEvent 
} from '../types';

export const enrichStudentWithCoachingData = (student: Student): Student => {
  const studentId = student.id ? student.id.toString() : 'student-1';
  const name = student.studentName || 'Öğrenci';

  // 1. Ödevler
  const defaultHomeworks: StudentHomework[] = [
    {
      id: `hw-${studentId}-1`,
      studentId,
      subject: 'Matematik',
      topic: 'Türev & İntegral Uygulamaları',
      title: '345 TYT-AYT Soru Bankası Test 12-16',
      description: 'Grafik yorumlama ve maksimum-minimum problemlerine özellikle odaklanılacak. Yanlışlar koçluk seansında analiz edilecek.',
      assignedDate: '2026-08-10',
      dueDate: '2026-08-18',
      estimatedHours: '3.5 saat',
      priority: 'Yüksek',
      status: 'Devam Ediyor',
      completionPercentage: 65,
      studentNote: 'Trigonometrik türev formüllerinde takıldım, tekrar ettim.',
      coachNote: 'Görüşmede 14. sorunun pratik çözüm metodunu inceleyeceğiz.',
      createdAt: '2026-08-10T10:00:00Z'
    },
    {
      id: `hw-${studentId}-2`,
      studentId,
      subject: 'Türkçe',
      topic: 'Paragrafta Anlam & Hızlı Okuma',
      title: 'FixOku Günlük 40 Paragraf & Odaklanma',
      description: 'Süre tutarak çözülecek. Hedef: Soru başına maksimum 50 saniye.',
      assignedDate: '2026-08-12',
      dueDate: '2026-08-17',
      estimatedHours: '2 saat',
      priority: 'Kritik',
      status: 'Tamamlandı',
      completionPercentage: 100,
      studentNote: 'Süre 44 saniyeye düştü, 40 soruda 37 doğru yaptım.',
      coachNote: 'Harika odaklanma artışı!',
      createdAt: '2026-08-12T14:00:00Z'
    },
    {
      id: `hw-${studentId}-3`,
      studentId,
      subject: 'Fizik',
      topic: 'Elektrik & Manyetizma',
      title: 'MEB Kazanım Testleri & Fasikül Tekrarı',
      description: 'Manyetik akı ve indüksiyon akımı formülleri şematize edilecek.',
      assignedDate: '2026-08-05',
      dueDate: '2026-08-14',
      estimatedHours: '3 saat',
      priority: 'Normal',
      status: 'Gecikti',
      completionPercentage: 30,
      studentNote: 'Hafta sonu yoğunluğundan yetiştiremedim.',
      coachNote: 'Bu haftaki çalışma planında ilk sıraya alındı.',
      createdAt: '2026-08-05T09:00:00Z'
    },
    {
      id: `hw-${studentId}-4`,
      studentId,
      subject: 'Kimya',
      topic: 'Organik Kimya - Fonksiyonel Gruplar',
      title: 'Palme AYT Kimya 100 Soru',
      description: 'Alkoller ve eterler tepkimeleri özet tablosu çıkarılacak.',
      assignedDate: '2026-08-15',
      dueDate: '2026-08-22',
      estimatedHours: '2.5 saat',
      priority: 'Normal',
      status: 'Bekliyor',
      completionPercentage: 0,
      createdAt: '2026-08-15T11:30:00Z'
    }
  ];

  // 2. Haftalık Çalışma Programı
  const defaultWeeklyPlans: StudentWeeklyPlanItem[] = [
    {
      id: `wp-${studentId}-1`,
      studentId,
      weekStartDate: '2026-08-17',
      day: 'Pazartesi',
      startTime: '17:30',
      endTime: '19:00',
      subject: 'Matematik',
      topic: 'Türev Alma Kuralları',
      studyType: 'Soru Çözümü',
      targetQuestionCount: 60,
      targetMinutes: 90,
      actualQuestionCount: 55,
      actualMinutes: 85,
      status: 'Tamamlandı',
      note: '5 yanlış çıktı, formül kağıdına not alındı.'
    },
    {
      id: `wp-${studentId}-2`,
      studentId,
      weekStartDate: '2026-08-17',
      day: 'Pazartesi',
      startTime: '19:30',
      endTime: '20:30',
      subject: 'Türkçe',
      topic: 'Paragraf Hız Egzersizi',
      studyType: 'Kitap Okuma',
      targetQuestionCount: 30,
      targetMinutes: 60,
      actualQuestionCount: 30,
      actualMinutes: 50,
      status: 'Tamamlandı'
    },
    {
      id: `wp-${studentId}-3`,
      studentId,
      weekStartDate: '2026-08-17',
      day: 'Salı',
      startTime: '17:00',
      endTime: '19:00',
      subject: 'Fizik',
      topic: 'Manyetizma ve İndüksiyon',
      studyType: 'Konu Çalışması',
      targetQuestionCount: 40,
      targetMinutes: 120,
      actualQuestionCount: 20,
      actualMinutes: 60,
      status: 'Kısmen Tamamlandı',
      note: 'Dershane sonrası yorgunluk nedeniyle erken bırakıldı.'
    },
    {
      id: `wp-${studentId}-4`,
      studentId,
      weekStartDate: '2026-08-17',
      day: 'Çarşamba',
      startTime: '18:00',
      endTime: '20:00',
      subject: 'Kimya',
      topic: 'Organik Kimya Giriş',
      studyType: 'Soru Çözümü',
      targetQuestionCount: 50,
      targetMinutes: 120,
      actualQuestionCount: 50,
      actualMinutes: 110,
      status: 'Tamamlandı'
    },
    {
      id: `wp-${studentId}-5`,
      studentId,
      weekStartDate: '2026-08-17',
      day: 'Perşembe',
      startTime: '17:30',
      endTime: '19:30',
      subject: 'Biyoloji',
      topic: 'Genden Proteine',
      studyType: 'Tekrar',
      targetQuestionCount: 45,
      targetMinutes: 120,
      actualQuestionCount: 0,
      actualMinutes: 0,
      status: 'Planlandı'
    },
    {
      id: `wp-${studentId}-6`,
      studentId,
      weekStartDate: '2026-08-17',
      day: 'Cuma',
      startTime: '18:00',
      endTime: '19:30',
      subject: 'İngilizce',
      topic: 'IELTS Writing Task 2 Essay',
      studyType: 'Portfolyo',
      targetQuestionCount: 1,
      targetMinutes: 90,
      actualQuestionCount: 0,
      actualMinutes: 0,
      status: 'Planlandı'
    },
    {
      id: `wp-${studentId}-7`,
      studentId,
      weekStartDate: '2026-08-17',
      day: 'Cumartesi',
      startTime: '10:00',
      endTime: '12:45',
      subject: 'Genel',
      topic: 'TYT Genel Kurumsal Deneme Sınavı',
      studyType: 'Deneme',
      targetQuestionCount: 120,
      targetMinutes: 165,
      actualQuestionCount: 0,
      actualMinutes: 0,
      status: 'Planlandı'
    },
    {
      id: `wp-${studentId}-8`,
      studentId,
      weekStartDate: '2026-08-17',
      day: 'Pazar',
      startTime: '14:00',
      endTime: '16:00',
      subject: 'Rehberlik / Koçluk',
      topic: 'Haftalık Analiz & Deneme Çözümleri',
      studyType: 'Tekrar',
      targetQuestionCount: 40,
      targetMinutes: 120,
      actualQuestionCount: 0,
      actualMinutes: 0,
      status: 'Planlandı'
    }
  ];

  // 3. Sabit Ders Programı
  const defaultSchedules: StudentScheduleItem[] = [
    {
      id: `sc-${studentId}-1`,
      studentId,
      day: 'Pazartesi',
      startTime: '08:30',
      endTime: '16:00',
      activityType: 'Okul',
      title: 'Okul Dersleri',
      location: student.studentSchool || 'Lise Kampüsü',
      recurrence: 'Her Hafta'
    },
    {
      id: `sc-${studentId}-2`,
      studentId,
      day: 'Salı',
      startTime: '08:30',
      endTime: '16:00',
      activityType: 'Okul',
      title: 'Okul Dersleri',
      location: student.studentSchool || 'Lise Kampüsü',
      recurrence: 'Her Hafta'
    },
    {
      id: `sc-${studentId}-3`,
      studentId,
      day: 'Salı',
      startTime: '18:30',
      endTime: '20:00',
      activityType: 'Özel Ders',
      title: 'Matematik Birebir Özel Ders',
      location: 'Online Zoom',
      recurrence: 'Her Hafta'
    },
    {
      id: `sc-${studentId}-4`,
      studentId,
      day: 'Çarşamba',
      startTime: '08:30',
      endTime: '16:00',
      activityType: 'Okul',
      title: 'Okul Dersleri',
      recurrence: 'Her Hafta'
    },
    {
      id: `sc-${studentId}-5`,
      studentId,
      day: 'Perşembe',
      startTime: '08:30',
      endTime: '16:00',
      activityType: 'Okul',
      title: 'Okul Dersleri',
      recurrence: 'Her Hafta'
    },
    {
      id: `sc-${studentId}-6`,
      studentId,
      day: 'Cuma',
      startTime: '08:30',
      endTime: '15:30',
      activityType: 'Okul',
      title: 'Okul Dersleri',
      recurrence: 'Her Hafta'
    },
    {
      id: `sc-${studentId}-7`,
      studentId,
      day: 'Cumartesi',
      startTime: '09:00',
      endTime: '14:00',
      activityType: 'Dershane',
      title: 'Hafta Sonu YKS Kursu & Etüt',
      location: 'Dershane Şubesi',
      recurrence: 'Her Hafta'
    },
    {
      id: `sc-${studentId}-8`,
      studentId,
      day: 'Pazar',
      startTime: '10:00',
      endTime: '12:00',
      activityType: 'Spor',
      title: 'Yüzme / Fitness Antrenmanı',
      location: 'Spor Salonu',
      recurrence: 'Her Hafta'
    }
  ];

  // 4. Hedefler
  const defaultGoals: StudentGoalItem[] = [
    {
      id: `gl-${studentId}-1`,
      studentId,
      title: 'TYT Toplam Net Hedefi (90+ Net)',
      description: 'Türkçe ve Sosyalde minimum kayıp, Matematikte 30+ net bandına oturma.',
      goalType: 'Net Hedefi',
      startDate: '2026-07-01',
      targetDate: '2026-11-30',
      currentValue: 77,
      targetValue: 92,
      unit: 'Net',
      progressPercentage: 75,
      status: 'Aktif',
      priority: 'Kritik',
      coachComment: 'Son denemede +6 net sıçrama sağlandı, istikrar korunmalı.'
    },
    {
      id: `gl-${studentId}-2`,
      studentId,
      title: 'Matematik AYT Net Hedefi',
      description: 'Limit, Türev, İntegral ve Analitik Geometri eksiklerini sıfırlamak.',
      goalType: 'Ders Hedefi',
      startDate: '2026-08-01',
      targetDate: '2026-12-15',
      currentValue: 23,
      targetValue: 32,
      unit: 'Net',
      progressPercentage: 68,
      status: 'Aktif',
      priority: 'Yüksek',
      coachComment: 'Haftalık soru çözüm hedefi 250 soru olarak planlandı.'
    },
    {
      id: `gl-${studentId}-3`,
      studentId,
      title: 'IELTS Academic Sınavı (7.5 Skor)',
      description: 'Yurtdışı üniversite ve hazırlık muafiyeti için akademik dil belgesi.',
      goalType: 'Sınav Hedefi',
      startDate: '2026-06-15',
      targetDate: '2026-10-25',
      currentValue: 6.5,
      targetValue: 7.5,
      unit: 'Skor',
      progressPercentage: 80,
      status: 'Aktif',
      priority: 'Yüksek',
      coachComment: 'Writing task 2 şablonları üzerinde çalışılıyor.'
    },
    {
      id: `gl-${studentId}-4`,
      studentId,
      title: 'Günlük Telefon Kullanımını 2 Saatin Altına İndirme',
      description: 'Ders çalışma esnasında ekran kilidi uygulaması kullanımı.',
      goalType: 'Kişisel Gelişim Hedefi',
      startDate: '2026-08-01',
      targetDate: '2026-09-01',
      currentValue: 3.5,
      targetValue: 1.5,
      unit: 'Saat',
      progressPercentage: 60,
      status: 'Aktif',
      priority: 'Normal',
      coachComment: 'Odaklanma süresi 25 dk Pomodoro ile kademeli artırılıyor.'
    },
    {
      id: `gl-${studentId}-5`,
      studentId,
      title: 'İTÜ / ODTÜ Bilgisayar veya Endüstri Mühendisliği',
      description: 'İlk 5.000 sıralama baremine ulaşmak.',
      goalType: 'Üniversite Hedefi',
      startDate: '2026-05-01',
      targetDate: '2027-06-20',
      currentValue: 15000,
      targetValue: 4500,
      unit: 'Sıralama',
      progressPercentage: 70,
      status: 'Aktif',
      priority: 'Kritik',
      coachComment: 'Genel motivasyon ve deneme stratejisi bu hedefe göre optimize edildi.'
    }
  ];

  // 5. Deneme Sınavları
  const defaultMockExams: StudentMockExam[] = [
    {
      id: `me-${studentId}-1`,
      studentId,
      examName: 'Özdebir Türkiye Geneli TYT-1',
      examType: 'TYT',
      publisher: 'Özdebir Yayınları',
      date: '2026-07-15',
      totalScore: 362.45,
      rank: 4120,
      totalParticipants: 68500,
      percentile: 6.01,
      generalNote: 'Süre kontrolünde Türkçe paragrafta zaman kaybedildi.',
      totalNet: 68.75,
      subjects: [
        { subject: 'Türkçe (40)', questionCount: 40, correct: 28, wrong: 8, empty: 4, net: 26.0 },
        { subject: 'Sosyal (20)', questionCount: 20, correct: 14, wrong: 3, empty: 3, net: 13.25 },
        { subject: 'Matematik (40)', questionCount: 40, correct: 21, wrong: 4, empty: 15, net: 20.0 },
        { subject: 'Fen Bilimleri (20)', questionCount: 20, correct: 11, wrong: 6, empty: 3, net: 9.5 }
      ]
    },
    {
      id: `me-${studentId}-2`,
      studentId,
      examName: '3D Yayınları Türkiye Geneli TYT Simülasyonu',
      examType: 'TYT',
      publisher: '3D Yayınları',
      date: '2026-07-29',
      totalScore: 378.10,
      rank: 3200,
      totalParticipants: 72000,
      percentile: 4.44,
      generalNote: 'Matematik netlerinde artış gözlendi.',
      totalNet: 71.25,
      subjects: [
        { subject: 'Türkçe (40)', questionCount: 40, correct: 30, wrong: 6, empty: 4, net: 28.5 },
        { subject: 'Sosyal (20)', questionCount: 20, correct: 13, wrong: 4, empty: 3, net: 12.0 },
        { subject: 'Matematik (40)', questionCount: 40, correct: 23, wrong: 5, empty: 12, net: 21.75 },
        { subject: 'Fen Bilimleri (20)', questionCount: 20, correct: 10, wrong: 4, empty: 6, net: 9.0 }
      ]
    },
    {
      id: `me-${studentId}-3`,
      studentId,
      examName: 'Bilgi Sarmal TYT Kamp Denemesi',
      examType: 'TYT',
      publisher: 'Bilgi Sarmal',
      date: '2026-08-12',
      totalScore: 398.80,
      rank: 1840,
      totalParticipants: 79000,
      percentile: 2.32,
      generalNote: 'Hızlı okuma metodu sayesinde Türkçe 32.5 nete çıktı. En yüksek skor!',
      totalNet: 77.25,
      subjects: [
        { subject: 'Türkçe (40)', questionCount: 40, correct: 34, wrong: 6, empty: 0, net: 32.5 },
        { subject: 'Sosyal (20)', questionCount: 20, correct: 15, wrong: 2, empty: 3, net: 14.5 },
        { subject: 'Matematik (40)', questionCount: 40, correct: 22, wrong: 4, empty: 14, net: 21.0 },
        { subject: 'Fen Bilimleri (20)', questionCount: 20, correct: 11, wrong: 7, empty: 2, net: 9.25 }
      ]
    }
  ];

  // 6. Okul Sınavları
  const defaultSchoolExams: StudentSchoolExam[] = [
    {
      id: `se-${studentId}-1`,
      studentId,
      subject: 'Matematik',
      examType: 'Yazılı',
      examName: '1. Dönem 1. Ortak Yazılı',
      date: '2026-04-10',
      score: 88,
      maxScore: 100,
      classAverage: 67.5,
      term: '1. Dönem 1. Yazılı',
      note: 'Trigonometri ve polinom soruları tam puan.'
    },
    {
      id: `se-${studentId}-2`,
      studentId,
      subject: 'Fizik',
      examType: 'Yazılı',
      examName: '1. Dönem 1. Fizik Yazılısı',
      date: '2026-04-14',
      score: 76,
      maxScore: 100,
      classAverage: 58.0,
      term: '1. Dönem 1. Yazılı',
      note: 'Dinamik bölümünde işlem hatası yapıldı.'
    },
    {
      id: `se-${studentId}-3`,
      studentId,
      subject: 'Kimya',
      examType: 'Yazılı',
      examName: '1. Dönem 1. Kimya Yazılısı',
      date: '2026-04-18',
      score: 92,
      maxScore: 100,
      classAverage: 71.0,
      term: '1. Dönem 1. Yazılı',
      note: 'Mükemmel gaz yasaları çözümü.'
    },
    {
      id: `se-${studentId}-4`,
      studentId,
      subject: 'Biyoloji',
      examType: 'Quiz',
      examName: 'Hücre Bölünmeleri Quiz',
      date: '2026-05-02',
      score: 95,
      maxScore: 100,
      classAverage: 74.0,
      term: '2. Dönem 1. Yazılı'
    },
    {
      id: `se-${studentId}-5`,
      studentId,
      subject: 'İngilizce',
      examType: 'Proje',
      examName: 'Global Issues Academic Research Essay',
      date: '2026-05-20',
      score: 98,
      maxScore: 100,
      classAverage: 82.0,
      term: '2. Dönem 2. Yazılı',
      note: 'Özgün argümantasyon ve zengin kelime kullanımı.'
    }
  ];

  // 7. Koçluk Görüşmeleri
  const defaultCoachingSessions: StudentCoachingSession[] = [
    {
      id: `cs-${studentId}-1`,
      studentId,
      sessionNo: 1,
      date: '2026-07-10',
      sessionType: 'Online',
      durationMinutes: 60,
      location: 'Google Meet',
      topics: ['Ders çalışma', 'Hedef belirleme', 'Zaman yönetimi', 'Motivasyon'],
      studentFeedback: 'Kendimi ifade edebilmek ve net bir yol haritası görmek beni çok rahatlattı.',
      coachEvaluation: 'Öğrencinin potansiyeli yüksek fakat zaman yönetimi ve ders çalışma alışkanlıklarında bölünmeler var. İlk olarak haftalık sabit blok planlaması yapıldı.',
      challenges: 'Akşam saatlerinde odaklanma güçlüğü ve sosyal medya bildirimleri.',
      decisions: 'Günlük 1.5 saat telefon limiti koyulacak, ders çalışma süreleri Pomodoro ile takip edilecek.',
      nextWeekGoals: 'Haftalık 400 soru barajını aşmak ve 1 deneme çözümü.',
      assignedHomework: '345 Matematik Test 1-5, FixOku ilk hafta egzersizleri.',
      nextSessionDate: '2026-07-24',
      parentInformed: true,
      status: 'Tamamlandı'
    },
    {
      id: `cs-${studentId}-2`,
      studentId,
      sessionNo: 2,
      date: '2026-07-24',
      sessionType: 'Online',
      durationMinutes: 50,
      location: 'Google Meet',
      topics: ['Deneme değerlendirme', 'Sınav kaygısı', 'Ders çalışma'],
      studentFeedback: 'Deneme analizi yapmayı öğrendim, yanlışların üzerine gitmek güven verdi.',
      coachEvaluation: 'Öğrenci ilk haftanın hedeflerine %80 uyum sağladı. Denemede Türkçe süresi uzadığı için fen bölümüne yetişemediği görüldü.',
      decisions: 'Türkçe paragraf sorularında soru başına kronometre tutulacak. Sınav turlama tekniği öğretildi.',
      nextWeekGoals: 'TYT Türkçe netini 30 bandına taşımak.',
      assignedHomework: 'Günlük 30 paragraf sorusu + Hızlı okuma göz koordinasyon testi.',
      nextSessionDate: '2026-08-07',
      parentInformed: true,
      status: 'Tamamlandı'
    },
    {
      id: `cs-${studentId}-3`,
      studentId,
      sessionNo: 3,
      date: '2026-08-07',
      sessionType: 'Yüz Yüze',
      durationMinutes: 65,
      location: 'Eğitsel İşler Akademi Ofisi',
      topics: ['Üniversite seçimi', 'Kariyer', 'Portfolyo', 'Motivasyon'],
      studentFeedback: 'Bölüm hedeflerimi netleştirmek ders çalışma isteğimi iki katına çıkardı.',
      coachEvaluation: 'Akademik Karakter Analizi ve Enneagram sonuçları incelendi. Analitik ve tasarım yönü güçlü. İTÜ / ODTÜ ve Avrupa teknik üniversiteleri hedeflendi.',
      decisions: 'IELTS hazırlığı haftalık 2 blok halinde programa eklendi.',
      nextWeekGoals: 'IELTS Writing Task 2 taslağı ve 3D TYT Deneme Sınavı.',
      assignedHomework: 'Ödev modülündeki Matematik ve Fizik görevleri.',
      nextSessionDate: '2026-08-21',
      parentInformed: true,
      status: 'Tamamlandı'
    }
  ];

  // 8. Üniversite & Bölüm Hedefleri
  const defaultUniversityTargets: StudentUniversityTarget[] = [
    {
      id: `ut-${studentId}-1`,
      studentId,
      university: 'İstanbul Teknik Üniversitesi (İTÜ)',
      major: 'Bilgisayar Mühendisliği (İngilizce)',
      country: 'Türkiye',
      city: 'İstanbul',
      universityType: 'Devlet',
      language: '%100 İngilizce',
      applicationType: 'YKS Merkezi Yerleştirme',
      priority: '1. Tercih / Rüya Hedef',
      requiredScoreRank: 'İlk 2.500 Sıralama (530+ Puan)',
      currentStanding: 'Mevcut deneme projeksiyonu 6.000 bandında.',
      applicationDeadline: '2027-08-05',
      website: 'https://itu.edu.tr',
      notes: 'Teknokent imkanları ve yapay zeka laboratuvarları çok gelişmiş.',
      status: 'Hedef'
    },
    {
      id: `ut-${studentId}-2`,
      studentId,
      university: 'Orta Doğu Teknik Üniversitesi (ODTÜ)',
      major: 'Endüstri Mühendisliği',
      country: 'Türkiye',
      city: 'Ankara',
      universityType: 'Devlet',
      language: '%100 İngilizce',
      applicationType: 'YKS Merkezi Yerleştirme',
      priority: '2. Tercih / Gerçekçi Hedef',
      requiredScoreRank: 'İlk 4.500 Sıralama',
      currentStanding: 'Mevcut netlerle yakalanabilir seviyede.',
      applicationDeadline: '2027-08-05',
      website: 'https://metu.edu.tr',
      notes: 'Yönetim, analitik planlama ve global değişim programları.',
      status: 'Hedef'
    },
    {
      id: `ut-${studentId}-3`,
      studentId,
      university: 'Technical University of Munich (TUM)',
      major: 'B.Sc. Informatics / Information Engineering',
      country: 'Almanya',
      city: 'Münih',
      universityType: 'Yurtdışı',
      language: 'İngilizce / Almanca (B2)',
      applicationType: 'Yurtdışı Lisans',
      priority: '1. Tercih / Rüya Hedef',
      requiredScoreRank: 'YKS Yerleştirme Belgesi + IELTS 7.0 + Abitur/Not Ortalaması 90+',
      currentStanding: 'IELTS hazırlanıyor, lise ortalaması 93.4.',
      applicationDeadline: '2027-07-15',
      website: 'https://tum.de',
      notes: 'Avrupa’nın 1 numaralı teknik üniversitesi.',
      status: 'Başvuru Hazırlanıyor'
    },
    {
      id: `ut-${studentId}-4`,
      studentId,
      university: 'Koç Üniversitesi',
      major: 'Elektrik & Elektronik Mühendisliği (%100 Burslu)',
      country: 'Türkiye',
      city: 'İstanbul',
      universityType: 'Vakıf',
      language: '%100 İngilizce',
      applicationType: 'Burslu Başvuru',
      priority: '1. Tercih / Rüya Hedef',
      requiredScoreRank: 'İlk 1.000 Sıralama',
      currentStanding: 'Matematik ve Fen fullenmeli.',
      applicationDeadline: '2027-08-05',
      website: 'https://ku.edu.tr',
      status: 'Listeye Alındı'
    }
  ];

  // 9. Portfolyo / Başvuru Hazırlığı
  const defaultPortfolioItems: StudentPortfolioItem[] = [
    {
      id: `pf-${studentId}-1`,
      studentId,
      category: 'AKADEMİK BELGELER',
      subType: 'Transkript (9, 10, 11. Sınıf)',
      title: 'Resmi İngilizce Not Dökümü (GPA: 93.4 / 100)',
      description: 'Okul müdürlüğü ve e-okul onaylı ıslak imzalı & barkodlu belge.',
      startDate: '2026-06-01',
      dueDate: '2026-09-15',
      score: '93.4 / 100',
      status: 'Tamamlandı',
      completionPercentage: 100,
      fileName: 'Official_Transcript_TR_EN.pdf',
      coachNote: 'Not ortalaması Avrupa ve Türkiye başvuruları için çok iyi düzeyde.'
    },
    {
      id: `pf-${studentId}-2`,
      studentId,
      category: 'DİL SINAVLARI',
      subType: 'IELTS Academic',
      title: 'IELTS Academic Hazırlık & Deneme Testleri',
      description: 'Listening 7.5, Reading 8.0, Writing 6.5, Speaking 7.0 hedefleniyor.',
      startDate: '2026-06-15',
      dueDate: '2026-10-20',
      score: 'Hedef: 7.5 (Mevcut: 6.5)',
      status: 'Hazırlanıyor',
      completionPercentage: 70,
      coachNote: 'Writing Essay kalıpları üzerinde çalışılacak.'
    },
    {
      id: `pf-${studentId}-3`,
      studentId,
      category: 'BAŞVURU EVRAKLARI',
      subType: 'Personal Statement (Niyet Mektubu)',
      title: 'Mühendislik & Teknoloji Tutkusu Motivasyon Mektubu',
      description: 'TÜBİTAK projesi ve robotik kulübü deneyimlerini harmanlayan 650 kelimelik özgün metin.',
      startDate: '2026-07-01',
      dueDate: '2026-09-30',
      status: 'Revizyonda',
      completionPercentage: 80,
      fileName: 'Personal_Statement_Draft_v2.docx',
      coachNote: 'Giriş paragrafı güçlendirildi, 2. revizyon bekleniyor.'
    },
    {
      id: `pf-${studentId}-4`,
      studentId,
      category: 'BAŞVURU EVRAKLARI',
      subType: 'Recommendation Letter',
      title: 'Matematik & Fizik Öğretmeni Tavsiye Mektupları',
      description: '2 branş öğretmeninden akademik merak ve takım çalışması odaklı referans mektupları.',
      startDate: '2026-08-01',
      dueDate: '2026-10-15',
      status: 'Hazırlanıyor',
      completionPercentage: 50,
      coachNote: 'Öğretmenlerle görüşüldü, taslaklar iletildi.'
    },
    {
      id: `pf-${studentId}-5`,
      studentId,
      category: 'PORTFOLYO PROJELERİ',
      subType: 'Yazılım / Donanım Projesi',
      title: 'Akıllı Tarım IoT Sensör & Mobil Takip Uygulaması',
      description: 'Arduino + Flutter ile geliştirilen, toprak nemi ve hava kalitesini analiz eden prototip proje.',
      startDate: '2026-03-10',
      dueDate: '2026-09-01',
      status: 'Kontrol Edilecek',
      completionPercentage: 90,
      link: 'https://github.com/student/agri-iot-project',
      coachNote: 'Portfolyoya dahil edilecek görsel slayt hazırlandı.'
    }
  ];

  // 10. Veli Bilgilendirme Raporları
  const defaultParentReports: StudentParentReport[] = [
    {
      id: `pr-${studentId}-1`,
      studentId,
      date: '2026-08-14',
      dateRange: '1 Ağustos - 14 Ağustos 2026',
      reportType: 'Detaylı Veli Raporu',
      content: `Sayın Veli,\n\nÖğrencimiz ${name} ile yürüttüğümüz Ağustos ayı koçluk sürecinde öne çıkan gelişmeler:\n\n1. ÇALIŞMA PROGRAMI & UYUM: Öğrencimiz son iki haftada toplam 22 saat 40 dakika planlı çalışma gerçekleştirmiş olup program uyum oranı %82 seviyesindedir.\n\n2. DENEME & NET GELİŞİMİ: Yapılan son denemede Türkçe hızlı okuma tekniğinin etkisiyle +6 net artış kaydedilmiş ve 77.25 nete ulaşılmıştır.\n\n3. ÖDEV TAKİBİ: Verilen 4 ödevden 3'ü zamanında teslim edilmiş, ertelenen Fizik konusu bu haftanın ilk seansında telafi edilecektir.\n\n4. KOÇ DEĞERLENDİRMESİ: Motivasyonu oldukça yüksek, ev ortamındaki ders çalışma disiplinine verdiğiniz destek için teşekkür ederiz.\n\nEğitsel İşler Akademisi Öğrenci Koçluğu`,
      sentViaWhatsApp: true,
      sentViaEmail: true,
      createdAt: '2026-08-14T16:00:00Z'
    },
    {
      id: `pr-${studentId}-2`,
      studentId,
      date: '2026-08-07',
      dateRange: 'Haftalık Bilgilendirme',
      reportType: 'WhatsApp Bilgilendirme Metni',
      content: `📌 *Eğitsel İşler Akademisi - Haftalık Koçluk Özeti*\n\n👤 *Öğrenci:* ${name}\n🎯 *Haftalık Çalışma:* 11 saat 20 dk (%81 Uyum)\n📊 *Son Deneme Neti:* 77 Net (+6 Artış)\n✅ *Ödev Durumu:* 3/4 Tamamlandı\n🗓️ *Sıradaki Görüşme:* 21 Ağustos Cuma 16:00\n\n💡 *Koç Notu:* ${name} bu hafta özellikle paragraf hızında harika bir ivme yakaladı. Tebrik ederiz!`,
      sentViaWhatsApp: true,
      createdAt: '2026-08-07T18:30:00Z'
    }
  ];

  // 11. Özel Koç Notları (Gizli)
  const defaultPrivateNotes: StudentPrivateNote[] = [
    {
      id: `pn-${studentId}-1`,
      studentId,
      date: '2026-08-14',
      title: 'Sınav Kaygısı & Deneme Süre Yönetimi',
      content: 'Öğrenci denemenin ilk 15 dakikasında heyecanlanıyor ve soruları iki kez okuma ihtiyacı hissediyor. Nefes egzersizi ve soruya ilk 3 saniyede nötr odaklanma pratiği yaptırıldı. Ailenin yüksek beklenti baskısı hafifçe hissediliyor.',
      category: 'Motivasyon',
      importance: 'Yüksek'
    },
    {
      id: `pn-${studentId}-2`,
      studentId,
      date: '2026-08-07',
      title: 'Yurtdışı Eğitim & Kariyer Yönelimi',
      content: 'Almanya TUM başvurusu konusunda oldukça istekli. İngilizce Writing seviyesini güçlendirirsek kabul ihtimali %85 üzerinde. Anne ile yapılan kısa görüşmede yurtdışı hedefine sıcak baktıkları teyit edildi.',
      category: 'Kariyer',
      importance: 'Normal'
    },
    {
      id: `pn-${studentId}-3`,
      studentId,
      date: '2026-07-28',
      title: 'Matematik Temel Algı & Soru Çözüm Hızı',
      content: 'Geometri ve analitik kısmında görselleştirme kabiliyeti mükemmel. Ancak işlem adımlarını zihinden yapmaya çalışıp ufak işlem hatalarına düşebiliyor. Kalem oynatarak adım adım yazması kuralı getirildi.',
      category: 'Akademik',
      importance: 'Normal'
    }
  ];

  // 12. Belgeler
  const defaultDocuments: StudentDocument[] = [
    {
      id: `doc-${studentId}-1`,
      studentId,
      fileName: '11_Sinif_Karne_ve_Not_Dokumu.pdf',
      category: 'Karne',
      uploadDate: '2026-06-20',
      description: '11. sınıf yıl sonu karne ve ağırlıklı başarı puanı belgesi (94.2).',
      fileSize: '1.4 MB',
      fileType: 'application/pdf'
    },
    {
      id: `doc-${studentId}-2`,
      studentId,
      fileName: 'Akademik_Karakter_Analizi_BNO_Raporu.pdf',
      category: 'Sınav Sonucu',
      uploadDate: '2026-07-12',
      description: 'Eğitsel İşler Akademisi BNO Potansiyel & Mizaç Analiz Sonuç Raporu.',
      fileSize: '3.2 MB',
      fileType: 'application/pdf'
    },
    {
      id: `doc-${studentId}-3`,
      studentId,
      fileName: 'IELTS_Deneme_Sinavi_Skor_Karti.pdf',
      category: 'Sertifika',
      uploadDate: '2026-08-02',
      description: 'British Council resmi seviye tespit ve deneme sınavı sonuç karnesi.',
      fileSize: '890 KB',
      fileType: 'application/pdf'
    },
    {
      id: `doc-${studentId}-4`,
      studentId,
      fileName: 'Ogrenci_Kocluk_Sozlesmesi_2026.pdf',
      category: 'Sözleşme',
      uploadDate: '2026-07-01',
      description: 'Veli onaylı koçluk hizmet sözleşmesi ve gizlilik taahhütnamesi.',
      fileSize: '540 KB',
      fileType: 'application/pdf'
    }
  ];

  // 13. Takvim Kayıtları
  const defaultCalendarEvents: StudentCalendarEvent[] = [
    {
      id: `ce-${studentId}-1`,
      studentId,
      title: 'Birebir Koçluk Görüşmesi #4',
      date: '2026-08-21',
      startTime: '16:00',
      endTime: '17:00',
      category: 'Koçluk Görüşmesi',
      status: 'Planlandı',
      linkTab: 'meetings'
    },
    {
      id: `ce-${studentId}-2`,
      studentId,
      title: 'Matematik Türev Ödevi Teslimi',
      date: '2026-08-18',
      startTime: '23:59',
      category: 'Ödev Son Tarihi',
      status: 'Planlandı',
      linkTab: 'homeworks'
    },
    {
      id: `ce-${studentId}-3`,
      studentId,
      title: 'Türkiye Geneli Kurumsal TYT Denemesi',
      date: '2026-08-22',
      startTime: '10:00',
      endTime: '12:45',
      category: 'Deneme Sınavı',
      status: 'Planlandı',
      linkTab: 'mockExams'
    },
    {
      id: `ce-${studentId}-4`,
      studentId,
      title: 'IELTS Writing Essay Teslimi',
      date: '2026-08-25',
      startTime: '18:00',
      category: 'Portfolyo Teslimi',
      status: 'Planlandı',
      linkTab: 'portfolio'
    },
    {
      id: `ce-${studentId}-5`,
      studentId,
      title: 'Veli Aylık Değerlendirme Toplantısı',
      date: '2026-08-28',
      startTime: '19:30',
      endTime: '20:15',
      category: 'Koçluk Görüşmesi',
      status: 'Planlandı',
      linkTab: 'parentReports'
    }
  ];

  return {
    ...student,
    assignedCoach: student.assignedCoach || 'Ferzan Yuka',
    targetExam: student.targetExam || 'YKS 2027 (TYT-AYT)',
    targetMajor: student.targetMajor || 'Bilgisayar / Endüstri Mühendisliği',
    targetUniversity: student.targetUniversity || 'İTÜ / ODTÜ / TUM',
    nextMeetingDate: student.nextMeetingDate || '2026-08-21',
    lastSessionDate: student.lastSessionDate || '2026-08-07',
    coachQuickNote: student.coachQuickNote || 'Paragraf hızında belirgin gelişme var. Bu hafta Fizik indüksiyon ve Matematik türev ödevlerine yoğunlaşılacak.',
    homeworks: student.homeworks && student.homeworks.length > 0 ? student.homeworks : defaultHomeworks,
    weeklyPlans: student.weeklyPlans && student.weeklyPlans.length > 0 ? student.weeklyPlans : defaultWeeklyPlans,
    schedules: student.schedules && student.schedules.length > 0 ? student.schedules : defaultSchedules,
    studentGoals: student.studentGoals && student.studentGoals.length > 0 ? student.studentGoals : defaultGoals,
    mockExams: student.mockExams && student.mockExams.length > 0 ? student.mockExams : defaultMockExams,
    schoolExams: student.schoolExams && student.schoolExams.length > 0 ? student.schoolExams : defaultSchoolExams,
    coachingSessionsList: student.coachingSessionsList && student.coachingSessionsList.length > 0 ? student.coachingSessionsList : defaultCoachingSessions,
    universityTargets: student.universityTargets && student.universityTargets.length > 0 ? student.universityTargets : defaultUniversityTargets,
    portfolioItems: student.portfolioItems && student.portfolioItems.length > 0 ? student.portfolioItems : defaultPortfolioItems,
    parentReports: student.parentReports && student.parentReports.length > 0 ? student.parentReports : defaultParentReports,
    privateCoachNotes: student.privateCoachNotes && student.privateCoachNotes.length > 0 ? student.privateCoachNotes : defaultPrivateNotes,
    documents: student.documents && student.documents.length > 0 ? student.documents : defaultDocuments,
    calendarEvents: student.calendarEvents && student.calendarEvents.length > 0 ? student.calendarEvents : defaultCalendarEvents,
  };
};

// Automatic Analytics / KPI Calculator
export const calculateStudentKPIs = (student: Student) => {
  const s = enrichStudentWithCoachingData(student);
  
  // 1. Ödev Tamamlama Oranı
  const totalHomeworks = s.homeworks?.length || 0;
  const completedHomeworks = s.homeworks?.filter(h => h.status === 'Tamamlandı').length || 0;
  const delayedHomeworks = s.homeworks?.filter(h => h.status === 'Gecikti').length || 0;
  const homeworkCompletionRate = totalHomeworks > 0 ? Math.round((completedHomeworks / totalHomeworks) * 100) : 0;

  // 2. Haftalık Çalışma Gerçekleşme & Süresi
  const plannedMinutes = s.weeklyPlans?.reduce((acc, p) => acc + (p.targetMinutes || 0), 0) || 0;
  const actualMinutes = s.weeklyPlans?.reduce((acc, p) => acc + (p.actualMinutes || 0), 0) || 0;
  const weeklyComplianceRate = plannedMinutes > 0 ? Math.min(100, Math.round((actualMinutes / plannedMinutes) * 100)) : 0;
  
  const actualHours = Math.floor(actualMinutes / 60);
  const remainingMins = actualMinutes % 60;
  const totalStudyTimeString = `${actualHours} sa ${remainingMins} dk`;

  const plannedQuestions = s.weeklyPlans?.reduce((acc, p) => acc + (p.targetQuestionCount || 0), 0) || 0;
  const solvedQuestions = s.weeklyPlans?.reduce((acc, p) => acc + (p.actualQuestionCount || 0), 0) || 0;

  // 3. Deneme Sınavları & Net Değişimi
  const sortedMocks = [...(s.mockExams || [])].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const lastMock = sortedMocks.length > 0 ? sortedMocks[sortedMocks.length - 1] : null;
  const previousMock = sortedMocks.length > 1 ? sortedMocks[sortedMocks.length - 2] : null;
  
  const lastMockNet = lastMock ? lastMock.totalNet : 0;
  const previousMockNet = previousMock ? previousMock.totalNet : lastMockNet;
  const netChange = Number((lastMockNet - previousMockNet).toFixed(2));
  const netChangeSign = netChange > 0 ? `+${netChange}` : `${netChange}`;

  // 4. Aktif Hedef Sayısı
  const activeGoalsCount = s.studentGoals?.filter(g => g.status === 'Aktif').length || 0;

  // 5. Portfolyo İlerlemesi
  const totalPortfolioItems = s.portfolioItems?.length || 0;
  const avgPortfolioProgress = totalPortfolioItems > 0 
    ? Math.round((s.portfolioItems?.reduce((acc, p) => acc + (p.completionPercentage || 0), 0) || 0) / totalPortfolioItems)
    : 0;

  return {
    homeworkCompletionRate,
    totalHomeworks,
    completedHomeworks,
    delayedHomeworks,
    weeklyComplianceRate,
    actualMinutes,
    plannedMinutes,
    totalStudyTimeString,
    plannedQuestions,
    solvedQuestions,
    lastMock,
    lastMockNet,
    previousMockNet,
    netChange,
    netChangeSign,
    activeGoalsCount,
    avgPortfolioProgress,
    nextMeetingDate: s.nextMeetingDate || 'Tanımlanmadı',
    lastSessionDate: s.lastSessionDate || 'Henüz yapılmadı',
    assignedCoach: s.assignedCoach || 'Ferzan Yuka'
  };
};
