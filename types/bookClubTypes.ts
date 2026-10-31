export type BookClubAgeGroup = 'ortaokul' | 'lise';
export type BookClubMemberStatus = 'Yeni Başvuru' | 'Aktif' | 'Pasif' | 'Tamamladı';
export type BookClubBookStatus = 'Planlandı' | 'Okunuyor' | 'Tartışma Bekliyor' | 'Tamamlandı';
export type MeetingStatus = 'Planlandı' | 'Yapıldı' | 'İptal';

export interface BookClubMember {
  id: string;
  studentName: string;
  age: number | string;
  grade: string;
  group: BookClubAgeGroup;
  parentName: string;
  phone: string;
  email: string;
  favoriteGenres: string[];
  previousClubExperience: boolean;
  notes?: string;
  adminNotes?: string;
  moderatorNotes?: string;
  booksRead: string[];
  attendanceStatus: BookClubMemberStatus;
  lastMeetingDate?: string;
  createdAt: string;
  passportData?: BookClubPassportItem[];
}

export interface BookClubBook {
  id: string;
  title: string;
  author: string;
  ageGroup: 'Ortaokul' | 'Lise' | 'Tümü';
  theme: string;
  startDate: string;
  endDate: string;
  discussionDate: string;
  coverImage?: string;
  discussionQuestions: string[];
  creativeActivity: string;
  status: BookClubBookStatus;
  pagesCount?: number;
  description?: string;
}

export interface BookClubMeeting {
  id: string;
  date: string;
  time: string;
  group: 'Ortaokul' | 'Lise';
  bookId: string;
  bookTitle: string;
  participantIds: string[];
  moderator: string;
  questions: string[];
  activity: string;
  postMeetingNotes?: string;
  status: MeetingStatus;
  locationOrPlatform?: string;
}

export interface BookClubPassportItem {
  id: string;
  bookTitle: string;
  rating: number; // 1-5
  favoriteCharacter: string;
  favoriteQuote: string;
  newWords: string[];
  reflections: string;
  wouldRecommend: boolean;
  completedDate: string;
  stamp: string;
}

export interface BookClubRegistrationFormData {
  studentName: string;
  grade: string;
  age: string;
  parentName: string;
  phone: string;
  email: string;
  preferredGroup: BookClubAgeGroup;
  favoriteGenres: string;
  previousClubExperience: 'Evet' | 'Hayır';
  extraNotes: string;
}

export interface BookClubActivityTemplate {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: string;
  durationMinutes: number;
}
