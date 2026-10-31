import { 
  BookClubMember, 
  BookClubBook, 
  BookClubMeeting, 
  BookClubRegistrationFormData, 
  BookClubActivityTemplate,
  BookClubPassportItem
} from '../types/bookClubTypes';
import { LeadCrmService } from './leadCrmService';

const STORAGE_KEYS = {
  MEMBERS: 'eia_book_club_members',
  BOOKS: 'eia_book_club_books',
  MEETINGS: 'eia_book_club_meetings',
  ACTIVITIES: 'eia_book_club_activities',
};

const INITIAL_BOOKS: BookClubBook[] = [
  {
    id: 'book-1',
    title: 'Küçük Prens',
    author: 'Antoine de Saint-Exupéry',
    ageGroup: 'Ortaokul',
    theme: 'Dostluk, sevgi, yetişkinlerin dünyasını sorgulama',
    startDate: '2026-09-05',
    endDate: '2026-09-25',
    discussionDate: '2026-09-26',
    status: 'Okunuyor',
    pagesCount: 96,
    description: 'Bir çocuğun gözünden yetişkinlerin anlamsız telaşları ve gerçek bağ kurmanın anlamı.',
    discussionQuestions: [
      'Gül neden Küçük Prens için bu kadar özeldi?',
      'Tilkinin "Evcilleştirmek" tanımı bugün arkadaşlıklarımızda ne anlama geliyor?',
      'Gezegenlerdeki yetişkinlerin temsil ettiği tipler günlük hayatımızda kimlere benziyor?'
    ],
    creativeActivity: 'Sen Olsaydın? & Alternatif Gezegen Tasarımı'
  },
  {
    id: 'book-2',
    title: 'Hayvan Çiftliği',
    author: 'George Orwell',
    ageGroup: 'Lise',
    theme: 'Güç, adalet, eşitlik ve liderlik',
    startDate: '2026-09-01',
    endDate: '2026-09-22',
    discussionDate: '2026-09-23',
    status: 'Okunuyor',
    pagesCount: 152,
    description: 'Bir çiftlikteki hayvanların eşitlik vaadiyle başlattığı devrimin güç sarhoşluğuna dönüşmesi.',
    discussionQuestions: [
      '"Bütün hayvanlar eşittir ama bazı hayvanlar daha eşittir" sözü neyi ifade eder?',
      'Boxer karakterinin fedakarlığı bize sadakat ve kör inanç hakkında ne öğretir?',
      'Dili manipüle etmek toplumları nasıl yönlendirir?'
    ],
    creativeActivity: 'Karakter Mahkemesi: Domuzların Yönetim Kararları'
  },
  {
    id: 'book-3',
    title: 'Momo',
    author: 'Michael Ende',
    ageGroup: 'Ortaokul',
    theme: 'Zaman yönetimi, dinleme sanatı, dostluk',
    startDate: '2026-10-01',
    endDate: '2026-10-24',
    discussionDate: '2026-10-25',
    status: 'Planlandı',
    pagesCount: 304,
    description: 'Zaman hırsızları olan Duman Adamlar’a karşı küçük bir kızın gerçek zamanı kurtarma mücadelesi.',
    discussionQuestions: [
      'Momo’nun insanları sadece "dinleyerek" iyileştirmesi neden bu kadar güçlü?',
      'Bugün bizim zamanımızı çalan modern "Duman Adamlar" nelerdir?',
      'Zaman tasarruf edilir mi, yoksa yaşanır mı?'
    ],
    creativeActivity: 'Kitabın Playlist’i & Zaman Kum Saati Atölyesi'
  },
  {
    id: 'book-4',
    title: '1984',
    author: 'George Orwell',
    ageGroup: 'Lise',
    theme: 'Gözetim toplumu, özgür irade, hakikat',
    startDate: '2026-10-01',
    endDate: '2026-10-28',
    discussionDate: '2026-10-29',
    status: 'Planlandı',
    pagesCount: 352,
    description: 'Büyük Birader’in her adımı izlediği distopik bir dünyada bireysel düşüncenin savaşı.',
    discussionQuestions: [
      'Düşünce suçu ve "Çiftdüşün" kavramları günümüz dijital dünyasında nasıl karşılık buluyor?',
      'Winston’ın günlüğü neden bir direniş eylemiydi?',
      'Tarihin yeniden yazılması gerçeği nasıl yok eder?'
    ],
    creativeActivity: 'Alternatif Son & Distopya Gazetesi Yazımı'
  },
  {
    id: 'book-5',
    title: 'Şeker Portakalı',
    author: 'José Mauro de Vasconcelos',
    ageGroup: 'Ortaokul',
    theme: 'Şefkat, büyüme sancısı, hayal gücü',
    startDate: '2026-08-01',
    endDate: '2026-08-25',
    discussionDate: '2026-08-26',
    status: 'Tamamlandı',
    pagesCount: 184,
    description: 'Yoksul ama hayal gücü zengin Zeze’nin büyüme ve sevgi hikayesi.',
    discussionQuestions: [
      'Portuga Zeze’nin hayatında neden bir dönüm noktası oldu?',
      'Acı çekmek insanı büyütür mü?'
    ],
    creativeActivity: 'Zeze’ye Mektup & Favori Alıntım Sunumu'
  }
];

const INITIAL_MEMBERS: BookClubMember[] = [
  {
    id: 'mem-1',
    studentName: 'Zeynep Kaya',
    age: 13,
    grade: '7. Sınıf',
    group: 'ortaokul',
    parentName: 'Ayşe Kaya',
    phone: '0532 555 12 34',
    email: 'ayse.kaya@example.com',
    favoriteGenres: ['Macera', 'Fantastik', 'Gençlik Edebiyatı'],
    previousClubExperience: true,
    notes: 'Oldukça istekli, kitap okumayı seviyor ama topluluk önünde çekingen.',
    adminNotes: 'Okul tiyatro kulübüne de katılmış. Moderatör söz hakkı vererek cesaretlendirmeli.',
    moderatorNotes: 'İlk buluşmada Küçük Prens karakter analizinde harika bir benzetme yaptı.',
    booksRead: ['Küçük Prens', 'Şeker Portakalı'],
    attendanceStatus: 'Aktif',
    lastMeetingDate: '2026-08-26',
    createdAt: '2026-08-15',
    passportData: [
      {
        id: 'pass-1',
        bookTitle: 'Şeker Portakalı',
        rating: 5,
        favoriteCharacter: 'Portuga',
        favoriteQuote: 'Daha çok anlat, dedim. Hoşuna gidiyor mu? Çok. Elimden gelse seninle sekiz yüz elli iki kilometre hiç durmadan konuşurdum.',
        newWords: ['İçtenlik', 'Duyarlılık', 'Mülayim'],
        reflections: 'Gerçek sevginin bir çocuğun kalbini nasıl değiştirebileceğini anladım.',
        wouldRecommend: true,
        completedDate: '2026-08-26',
        stamp: '⭐ Üstün Katılım'
      }
    ]
  },
  {
    id: 'mem-2',
    studentName: 'Eren Demir',
    age: 16,
    grade: '10. Sınıf',
    group: 'lise',
    parentName: 'Mehmet Demir',
    phone: '0544 444 56 78',
    email: 'mehmet.demir@example.com',
    favoriteGenres: ['Distopya', 'Felsefe', 'Tarih'],
    previousClubExperience: false,
    notes: 'Eleştirel düşünme becerisi yüksek, münazara deneyimi var.',
    adminNotes: 'Lise grubu münazara ve fikir savunma etkinliklerinde liderlik yapabilir.',
    moderatorNotes: 'Hayvan Çiftliği tartışmasında Boxer karakterinin rolünü çok iyi açıkladı.',
    booksRead: ['Hayvan Çiftliği'],
    attendanceStatus: 'Aktif',
    lastMeetingDate: '2026-08-28',
    createdAt: '2026-08-18'
  },
  {
    id: 'mem-3',
    studentName: 'Duru Yılmaz',
    age: 12,
    grade: '6. Sınıf',
    group: 'ortaokul',
    parentName: 'Fatma Yılmaz',
    phone: '0533 111 22 33',
    email: 'fatma.yilmaz@example.com',
    favoriteGenres: ['Dedektiflik', 'Mizah'],
    previousClubExperience: false,
    notes: 'Yeni kayıt yaptırdı, kitap kulübü deneyimi ilk kez olacak.',
    adminNotes: 'Veli ile ön görüşme yapıldı. Haftalık hatırlatıcılar veli WhatsApp hattına gönderilecek.',
    booksRead: [],
    attendanceStatus: 'Yeni Başvuru',
    createdAt: '2026-08-30'
  },
  {
    id: 'mem-4',
    studentName: 'Berk Aksoy',
    age: 17,
    grade: '11. Sınıf',
    group: 'lise',
    parentName: 'Serdar Aksoy',
    phone: '0555 777 88 99',
    email: 'serdar.aksoy@example.com',
    favoriteGenres: ['Klasikler', 'Bilim Kurgu', 'Psikoloji'],
    previousClubExperience: true,
    notes: 'YKS öncesi okuma hızını ve anlama derinliğini korumak istiyor.',
    adminNotes: 'BNO Kariyer programından yönlendirildi.',
    booksRead: ['1984', 'Hayvan Çiftliği'],
    attendanceStatus: 'Aktif',
    lastMeetingDate: '2026-08-20',
    createdAt: '2026-08-10'
  }
];

const INITIAL_MEETINGS: BookClubMeeting[] = [
  {
    id: 'meet-1',
    date: '2026-09-23',
    time: '19:00 - 20:30',
    group: 'Lise',
    bookId: 'book-2',
    bookTitle: 'Hayvan Çiftliği (George Orwell)',
    participantIds: ['mem-2', 'mem-4'],
    moderator: 'Elif Sena Aydın (Karşılaştırmalı Edebiyat 3. Sınıf)',
    questions: [
      'Yedi Emir’in zamanla değişmesi toplumun hafızası hakkında ne söyler?',
      'Özgürlük ve güvenlik arasındaki denge nasıl bozuldu?'
    ],
    activity: 'Karakter Mahkemesi & 60 Saniyede Kitabı Bana Sat',
    status: 'Planlandı',
    locationOrPlatform: 'Akademi Seminer Salonu & Hibrit Zoom'
  },
  {
    id: 'meet-2',
    date: '2026-09-26',
    time: '14:00 - 15:30',
    group: 'Ortaokul',
    bookId: 'book-1',
    bookTitle: 'Küçük Prens (Antoine de Saint-Exupéry)',
    participantIds: ['mem-1', 'mem-3'],
    moderator: 'Elif Sena Aydın (Karşılaştırmalı Edebiyat 3. Sınıf)',
    questions: [
      'Gözle görülemeyen, sadece kalple anlaşılan gerçekler nelerdir?',
      'Yetişkinler dünyası ile çocuk dünyası arasındaki en temel fark nedir?'
    ],
    activity: 'Sen Olsaydın? & Kitap Kapağı Tasarlama',
    status: 'Planlandı',
    locationOrPlatform: 'Eğitsel İşler Kütüphane Alanı'
  }
];

const INITIAL_ACTIVITIES: BookClubActivityTemplate[] = [
  {
    id: 'act-1',
    title: 'Bir Cümleyle Kitap',
    description: 'Her öğrenci kitabı veya ana duygusunu tek bir çarpıcı cümleyle özetler.',
    icon: '💬',
    category: 'Isınma & Özet',
    durationMinutes: 10
  },
  {
    id: 'act-2',
    title: 'Karakter Mahkemesi',
    description: 'Bir karakterin yaptığı kritik seçim tartışılır. Bir grup savunur, diğer grup eleştirir.',
    icon: '⚖️',
    category: 'Münazara & Eleştiri',
    durationMinutes: 25
  },
  {
    id: 'act-3',
    title: 'Sen Olsaydın?',
    description: 'Hikayedeki kırılma anı sorulur: "Sen onun yerinde olsaydın ne yapardın?"',
    icon: '🤔',
    category: 'Empati & Karar',
    durationMinutes: 15
  },
  {
    id: 'act-4',
    title: 'Alternatif Son',
    description: 'Öğrenciler kitabın sonunu kendi kurgularıyla yeniden tasarlar ve paylaşır.',
    icon: '✍️',
    category: 'Yaratıcı Yazarlık',
    durationMinutes: 20
  },
  {
    id: 'act-5',
    title: 'Kitaptan Filme',
    description: 'Film uyarlaması olan eserlerde sahneler, eksik kalan detaylar ve görsel yorumlar karşılaştırılır.',
    icon: '🎬',
    category: 'Karşılaştırmalı Sanat',
    durationMinutes: 15
  },
  {
    id: 'act-6',
    title: 'Kitabı Bana Sat',
    description: 'Öğrenci, kitabı okumamış bir arkadaşını 60 saniye içinde okumaya ikna etmeye çalışır.',
    icon: '🎯',
    category: 'İkna & Hitabet',
    durationMinutes: 15
  },
  {
    id: 'act-7',
    title: 'Favori Alıntım',
    description: 'Öğrenciler altını çizdikleri etkileyici bir alıntıyı seslendirir ve nedenini açıklar.',
    icon: '⭐',
    category: 'Derin Anlam & Paylaşım',
    durationMinutes: 10
  },
  {
    id: 'act-8',
    title: 'Karakterle Röportaj',
    description: 'Bir öğrenci kitaptaki bir karaktere bürünür, diğer öğrenciler ona merak edilenleri sorar.',
    icon: '🎙️',
    category: 'Rol & Drama',
    durationMinutes: 20
  },
  {
    id: 'act-9',
    title: 'Kitabın Playlist’i',
    description: 'Öğrenciler kitaba veya belirli sahnelere uygun 2-3 müzik seçip ruh halini anlatır.',
    icon: '🎵',
    category: 'Müzik & Duygu',
    durationMinutes: 10
  },
  {
    id: 'act-10',
    title: 'Kapak Tasarla',
    description: 'Öğrenciler kendi mesajlarını vurgulayan özgün bir kitap kapağı ve arka kapak yazısı tasarlar.',
    icon: '🎨',
    category: 'Görsel Tasarım & Sembolizm',
    durationMinutes: 15
  }
];

export const BookClubService = {
  getMembers(): BookClubMember[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.MEMBERS);
      if (!data) {
        localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(INITIAL_MEMBERS));
        return INITIAL_MEMBERS;
      }
      return JSON.parse(data);
    } catch {
      return INITIAL_MEMBERS;
    }
  },

  saveMembers(members: BookClubMember[]) {
    localStorage.setItem(STORAGE_KEYS.MEMBERS, JSON.stringify(members));
  },

  addMember(memberData: Omit<BookClubMember, 'id' | 'createdAt' | 'booksRead' | 'attendanceStatus'>): BookClubMember {
    const members = this.getMembers();
    const newMember: BookClubMember = {
      ...memberData,
      id: 'mem-' + Date.now(),
      createdAt: new Date().toISOString().split('T')[0],
      booksRead: [],
      attendanceStatus: 'Yeni Başvuru'
    };
    const updated = [newMember, ...members];
    this.saveMembers(updated);
    return newMember;
  },

  updateMember(id: string, updates: Partial<BookClubMember>): BookClubMember | null {
    const members = this.getMembers();
    const idx = members.findIndex(m => m.id === id);
    if (idx === -1) return null;
    members[idx] = { ...members[idx], ...updates };
    this.saveMembers(members);
    return members[idx];
  },

  deleteMember(id: string): boolean {
    const members = this.getMembers();
    const filtered = members.filter(m => m.id !== id);
    this.saveMembers(filtered);
    return true;
  },

  getBooks(): BookClubBook[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.BOOKS);
      if (!data) {
        localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(INITIAL_BOOKS));
        return INITIAL_BOOKS;
      }
      return JSON.parse(data);
    } catch {
      return INITIAL_BOOKS;
    }
  },

  saveBooks(books: BookClubBook[]) {
    localStorage.setItem(STORAGE_KEYS.BOOKS, JSON.stringify(books));
  },

  addBook(bookData: Omit<BookClubBook, 'id'>): BookClubBook {
    const books = this.getBooks();
    const newBook: BookClubBook = {
      ...bookData,
      id: 'book-' + Date.now()
    };
    const updated = [newBook, ...books];
    this.saveBooks(updated);
    return newBook;
  },

  updateBook(id: string, updates: Partial<BookClubBook>): BookClubBook | null {
    const books = this.getBooks();
    const idx = books.findIndex(b => b.id === id);
    if (idx === -1) return null;
    books[idx] = { ...books[idx], ...updates };
    this.saveBooks(books);
    return books[idx];
  },

  deleteBook(id: string): boolean {
    const books = this.getBooks();
    const filtered = books.filter(b => b.id !== id);
    this.saveBooks(filtered);
    return true;
  },

  getMeetings(): BookClubMeeting[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.MEETINGS);
      if (!data) {
        localStorage.setItem(STORAGE_KEYS.MEETINGS, JSON.stringify(INITIAL_MEETINGS));
        return INITIAL_MEETINGS;
      }
      return JSON.parse(data);
    } catch {
      return INITIAL_MEETINGS;
    }
  },

  saveMeetings(meetings: BookClubMeeting[]) {
    localStorage.setItem(STORAGE_KEYS.MEETINGS, JSON.stringify(meetings));
  },

  addMeeting(meetingData: Omit<BookClubMeeting, 'id'>): BookClubMeeting {
    const meetings = this.getMeetings();
    const newMeeting: BookClubMeeting = {
      ...meetingData,
      id: 'meet-' + Date.now()
    };
    const updated = [newMeeting, ...meetings];
    this.saveMeetings(updated);
    return newMeeting;
  },

  updateMeeting(id: string, updates: Partial<BookClubMeeting>): BookClubMeeting | null {
    const meetings = this.getMeetings();
    const idx = meetings.findIndex(m => m.id === id);
    if (idx === -1) return null;
    meetings[idx] = { ...meetings[idx], ...updates };
    this.saveMeetings(meetings);
    return meetings[idx];
  },

  getActivities(): BookClubActivityTemplate[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.ACTIVITIES);
      if (!data) {
        localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(INITIAL_ACTIVITIES));
        return INITIAL_ACTIVITIES;
      }
      return JSON.parse(data);
    } catch {
      return INITIAL_ACTIVITIES;
    }
  },

  registerNewLead(formData: BookClubRegistrationFormData): BookClubMember {
    // 1. Add to Book Club Members
    const members = this.getMembers();
    const newMember: BookClubMember = {
      id: 'mem-' + Date.now(),
      studentName: formData.studentName.trim(),
      age: formData.age || '14',
      grade: formData.grade,
      group: formData.preferredGroup,
      parentName: formData.parentName.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      favoriteGenres: formData.favoriteGenres ? formData.favoriteGenres.split(',').map(s => s.trim()) : [],
      previousClubExperience: formData.previousClubExperience === 'Evet',
      notes: formData.extraNotes || 'Ön kayıt formundan geldi.',
      adminNotes: `Ön Kayıt Tarihi: ${new Date().toLocaleDateString('tr-TR')}. Tercih: ${formData.preferredGroup.toUpperCase()}`,
      booksRead: [],
      attendanceStatus: 'Yeni Başvuru',
      createdAt: new Date().toISOString().split('T')[0]
    };
    this.saveMembers([newMember, ...members]);

    // 2. Also register into Lead CRM for unified pipeline tracking
    try {
      const nameParts = formData.studentName.trim().split(' ');
      const studentFirstName = nameParts.slice(0, -1).join(' ') || nameParts[0] || 'Öğrenci';
      const studentLastName = nameParts.length > 1 ? nameParts[nameParts.length - 1] : '';

      const validClassLevels: Array<import('../types/leadCrmTypes').ClassLevel> = [
        '4. Sınıf', '5. Sınıf', '6. Sınıf', '7. Sınıf', '8. Sınıf', 
        '9. Sınıf', '10. Sınıf', '11. Sınıf', '12. Sınıf', 'Mezun', 'Üniversite', 'Yetişkin', 'Diğer'
      ];
      const matchedGrade = validClassLevels.find(c => c === formData.grade) || 'Diğer';

      LeadCrmService.createLead({
        studentFirstName,
        studentLastName,
        classLevel: matchedGrade,
        age: formData.age ? parseInt(formData.age, 10) : 13,
        parentName: formData.parentName.trim(),
        parentRelation: 'Anne',
        parentPhone: formData.phone.trim(),
        whatsappPhone: formData.phone.trim(),
        parentEmail: formData.email?.trim() || '',
        preferredContactChannel: 'WhatsApp',
        interestedPrograms: ['Kitap & Fikir Kulübü', 'Oku Düşün Konuş Atölyesi'],
        leadSource: 'Web Sitesi',
        leadStatus: 'Yeni Aday',
        leadTemperature: 'Sıcak',
        initialContactDate: new Date().toISOString().split('T')[0],
        initialContactTime: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
        initialContactChannel: 'Web Sitesi Formu',
        initialContactInitiator: 'Veli Aradı',
        studentNeeds: ['Diğer'],
        lastCallNote: `Oku • Düşün • Konuş Kitap Kulübü Ön Kaydı. Tercih: ${formData.preferredGroup.toUpperCase()}. Türler: ${formData.favoriteGenres || 'Belirtilmedi'}. Deneyim: ${formData.previousClubExperience}. Ek Not: ${formData.extraNotes || 'Yok'}`
      });
    } catch (e) {
      console.warn('Lead CRM sync notice:', e);
    }

    return newMember;
  }
};
