export type ClassLevel = 
  | '4. Sınıf'
  | '5. Sınıf'
  | '6. Sınıf'
  | '7. Sınıf'
  | '8. Sınıf'
  | '9. Sınıf'
  | '10. Sınıf'
  | '11. Sınıf'
  | '12. Sınıf'
  | 'Mezun'
  | 'Üniversite'
  | 'Yetişkin'
  | 'Diğer';

export type ParentRelation = 
  | 'Anne'
  | 'Baba'
  | 'Öğrenci Kendisi'
  | 'Kardeş'
  | 'Diğer';

export type PreferredContactChannel = 
  | 'Telefon'
  | 'WhatsApp'
  | 'E-posta'
  | 'Instagram'
  | 'Yüz Yüze';

export type InterestedProgram = 
  | 'Fixoku Hızlı Okuma ve Anlama'
  | 'Fixoku Sınav Programı'
  | 'Öğrenci Koçluğu'
  | 'LGS Koçluğu'
  | 'TYT Koçluğu'
  | 'AYT Koçluğu'
  | 'TYT + AYT Koçluğu'
  | 'Kitap & Fikir Kulübü'
  | 'Oku Düşün Konuş Atölyesi'
  | 'Yurt Dışı Eğitim'
  | 'Zaman Yönetimi'
  | 'Dikkat ve Odaklanma'
  | 'Ders Çalışma Programı'
  | 'Motivasyon Çalışması'
  | 'Kariyer Danışmanlığı'
  | 'Üniversite / Bölüm Seçimi'
  | 'YKS Tercih Danışmanlığı'
  | 'Yurtdışı Eğitim Danışmanlığı'
  | 'Yurtdışı Üniversite Başvurusu'
  | 'Portfolyo Hazırlığı'
  | 'İngilizce / Dil Sınavı Hazırlığı'
  | 'Bilim Doğum Günü'
  | 'Bilim Gösterisi'
  | 'Bilim Tiyatrosu'
  | 'İnteraktif Bilim Tiyatrosu'
  | 'Bilim Şenliği'
  | 'Planetaryum'
  | 'Diğer';

export type StudentNeed = 
  | 'Yavaş okuma'
  | 'Okuduğunu anlamakta zorlanma'
  | 'Paragraf sorularında süre sorunu'
  | 'Dikkat eksikliği / odaklanma sorunu'
  | 'Ders çalışma düzeni yok'
  | 'Zaman yönetimi sorunu'
  | 'Ödev takibi sorunu'
  | 'Motivasyon düşüklüğü'
  | 'Sınav kaygısı'
  | 'Deneme sonuçları düşük'
  | 'Netlerde ilerleme yok'
  | 'Hedef belirleme sorunu'
  | 'Ders planlama sorunu'
  | 'Telefon / ekran kullanımı'
  | 'Üniversite bölümü konusunda kararsız'
  | 'Meslek seçimi konusunda kararsız'
  | 'Yurtdışında eğitim araştırıyor'
  | 'Portfolyo hazırlaması gerekiyor'
  | 'Akademik başarı desteği'
  | 'Diğer';

export type LeadSource = 
  | 'Instagram'
  | 'Facebook'
  | 'Google'
  | 'Web Sitesi'
  | 'WhatsApp'
  | 'Arkadaş Tavsiyesi'
  | 'Öğrenci Tavsiyesi'
  | 'Veli Tavsiyesi'
  | 'Eğitim Kurumu'
  | 'Okul'
  | 'Öğretmen'
  | 'Rehberlik Servisi'
  | 'Broşür'
  | 'Etkinlik / Seminer'
  | 'Fixoku Merkezi'
  | 'Daha Önceki Müşteri'
  | 'Kişisel Çevre'
  | 'Diğer';

export type InitialContactInitiator = 
  | 'Biz Aradık'
  | 'Aday Aradı'
  | 'Veli Aradı'
  | 'WhatsApp Mesajı Geldi'
  | 'Instagram Mesajı Geldi'
  | 'Web Formu Geldi'
  | 'Referans Üzerinden Geldi';

export type LeadStatus = 
  | 'Yeni Aday'
  | 'İlk Arama Yapılacak'
  | 'İlk Görüşme Yapıldı'
  | 'Bilgi Verildi'
  | 'WhatsApp Bilgisi Gönderildi'
  | 'Randevu Verildi'
  | 'Ücretsiz Ölçüm Planlandı'
  | 'Ücretsiz Ölçüm Yapıldı'
  | 'Program Anlatıldı'
  | 'Fiyat Verildi'
  | 'Teklif Verildi'
  | 'Karar Bekleniyor'
  | 'Takip Edilecek'
  | 'Tekrar Aranacak'
  | 'Sıcak Aday'
  | 'Orta Aday'
  | 'Soğuk Aday'
  | 'Kayıt Aşamasında'
  | 'Kayıt Oldu'
  | 'Şimdilik Düşünmüyor'
  | 'İlgilenmiyor'
  | 'Kayıt Olmadı'
  | 'Ulaşılamıyor'
  | 'Arşiv';

export type LeadTemperature = 'Çok Sıcak' | 'Sıcak' | 'Orta' | 'Soğuk';

export type CallResult = 
  | 'Ulaşıldı'
  | 'Ulaşılamadı'
  | 'Telefonu Açmadı'
  | 'Meşgul'
  | 'Sonra Aranacak'
  | 'WhatsApp’tan Yazılacak'
  | 'Tekrar Arama İstedi'
  | 'Görüşme Ayarlandı'
  | 'İlgilenmiyor'
  | 'Yanlış Numara'
  | 'Diğer';

export type MeetingType = 
  | 'Telefon'
  | 'WhatsApp'
  | 'Online Görüşme'
  | 'Yüz Yüze'
  | 'Instagram'
  | 'Veli Görüşmesi'
  | 'Öğrenci Görüşmesi'
  | 'Öğrenci + Veli'
  | 'Diğer';

export type MeetingPerson = 
  | 'Öğrenci'
  | 'Anne'
  | 'Baba'
  | 'Anne + Baba'
  | 'Öğrenci + Veli'
  | 'Diğer';

export type MeetingTopic = 
  | 'Fixoku Tanıtımı'
  | 'Koçluk Tanıtımı'
  | 'Program Bilgisi'
  | 'Öğrenci İhtiyaç Analizi'
  | 'Ücretsiz Ölçüm'
  | 'Ders Programı'
  | 'Sınav Hazırlığı'
  | 'Fiyat Bilgisi'
  | 'İndirim'
  | 'Ödeme'
  | 'Randevu'
  | 'Kayıt'
  | 'Üniversite Danışmanlığı'
  | 'Yurtdışı Eğitim'
  | 'Portfolyo'
  | 'Takip Görüşmesi'
  | 'Diğer';

export type NextActionType = 
  | 'Tekrar Ara'
  | 'WhatsApp Gönder'
  | 'Bilgi Dosyası Gönder'
  | 'Fiyat Gönder'
  | 'Randevu Oluştur'
  | 'Ücretsiz Ölçüm Randevusu'
  | 'Yüz Yüze Görüşme'
  | 'Online Görüşme'
  | 'Teklif Hazırla'
  | 'Veli Kararını Bekle'
  | 'Öğrenciyle Görüş'
  | 'Takip Et'
  | 'Kayıt İşlemi'
  | 'Aksiyon Yok';

export type AppointmentType = 
  | 'Tanışma Görüşmesi'
  | 'Fixoku Ölçüm'
  | 'Öğrenci Koçluğu Görüşmesi'
  | 'Veli Görüşmesi'
  | 'Online Görüşme'
  | 'Yüz Yüze Görüşme'
  | 'Program Tanıtımı'
  | 'Kayıt Görüşmesi'
  | 'Diğer';

export type AppointmentStatus = 
  | 'Planlandı'
  | 'Onaylandı'
  | 'Geldi'
  | 'Gelmedi'
  | 'Ertelendi'
  | 'İptal';

export type DiscountType = 
  | 'İndirim Yok'
  | 'Yüzde İndirim'
  | 'Sabit Tutar İndirimi'
  | 'Kampanya'
  | 'Referans İndirimi'
  | 'Diğer';

export type OfferPaymentOption = 
  | 'Peşin'
  | 'Kredi Kartı'
  | 'Taksit'
  | 'Havale / EFT'
  | 'Nakit'
  | 'Diğer';

export type OfferStatus = 
  | 'Hazırlanıyor'
  | 'Gönderildi'
  | 'İnceleniyor'
  | 'Kabul Edildi'
  | 'Reddedildi'
  | 'Süresi Doldu';

export type RegistrationStatus = 'Kayıt Oldu' | 'Kayıt Olmadı' | 'Karar Bekliyor';

export type PaymentStatusType = 'Ödenmedi' | 'Kapora Alındı' | 'Kısmi Ödeme' | 'Tam Ödendi';

export type UnregisteredReason = 
  | 'Fiyat Yüksek Bulundu'
  | 'Zaman Uymadı'
  | 'Program Uygun Bulunmadı'
  | 'Başka Kurum Tercih Edildi'
  | 'Öğrenci İstemedi'
  | 'Veli İstemedi'
  | 'Ulaşılamadı'
  | 'Daha Sonra Düşünüyor'
  | 'Şehir / Ulaşım'
  | 'Online Eğitim İstemedi'
  | 'Program Ertelendi'
  | 'Sebep Belirtilmedi'
  | 'Diğer';

export type NoteType = 
  | 'Genel Not'
  | 'Telefon Görüşmesi'
  | 'WhatsApp'
  | 'Veli Notu'
  | 'Öğrenci Notu'
  | 'Satış Notu'
  | 'Fiyat Notu'
  | 'Takip Notu'
  | 'Önemli Not';

// ----------------------------------------------------
// ENTITY INTERFACES
// ----------------------------------------------------

export interface LeadCall {
  id: string;
  leadId: string;
  callDate: string; // YYYY-MM-DD
  callTime?: string; // HH:mm
  result: CallResult;
  note: string;
  nextCallDate?: string;
  nextCallTime?: string;
  createdAt: string;
}

export interface LeadMeeting {
  id: string;
  leadId: string;
  meetingDate: string;
  meetingTime: string;
  meetingType: MeetingType;
  personMet: MeetingPerson;
  topics: MeetingTopic[];
  topicsOther?: string;
  meetingNote: string;
  nextAction: NextActionType;
  nextActionDate?: string;
  nextActionTime?: string;
  createdAt: string;
}

export interface LeadAppointment {
  id: string;
  leadId: string;
  appointmentType: AppointmentType;
  appointmentDate: string;
  appointmentTime: string;
  location?: string;
  notes?: string;
  status: AppointmentStatus;
  createdAt: string;
}

export interface LeadOffer {
  id: string;
  leadId: string;
  offerDate: string;
  program: string;
  regularPrice: number;
  discountType: DiscountType;
  discountRate?: number; // %
  discountAmount?: number; // ₺
  finalPrice: number;
  paymentOption: OfferPaymentOption;
  validUntil?: string;
  notes?: string;
  status: OfferStatus;
  createdAt: string;
}

export interface LeadNote {
  id: string;
  leadId: string;
  noteType: NoteType;
  content: string;
  isImportant: boolean;
  author?: string;
  createdAt: string;
}

export interface LeadActivity {
  id: string;
  leadId: string;
  title: string;
  description?: string;
  type: 'lead_created' | 'call' | 'meeting' | 'appointment' | 'offer' | 'status_change' | 'note' | 'transfer';
  timestamp: string;
}

export interface LeadRegistrationResult {
  registrationStatus: RegistrationStatus;
  registrationDate?: string;
  registeredProgram?: string;
  tuitionFee?: number;
  paymentStatus?: PaymentStatusType;
  unregisteredReason?: UnregisteredReason;
  unregisteredReasonDetail?: string;
}

export interface Lead {
  id: string;
  
  // Student Info
  studentFirstName: string;
  studentLastName: string;
  birthDate?: string;
  age?: number;
  classLevel: ClassLevel;
  school?: string;
  city?: string;
  district?: string;
  studentPhone?: string;
  studentEmail?: string;

  // Parent / Contact Info
  parentName: string;
  parentRelation: ParentRelation;
  parentPhone: string;
  whatsappPhone?: string;
  parentEmail?: string;
  preferredContactChannel: PreferredContactChannel;

  // Programs & Needs
  interestedPrograms: InterestedProgram[];
  interestedProgramsOther?: string;
  studentNeeds: StudentNeed[];
  studentNeedsOther?: string;

  // Lead Source & Attribution
  leadSource: LeadSource;
  leadSourceOther?: string;
  referenceName?: string;

  // Initial Contact
  initialContactDate: string;
  initialContactTime?: string;
  initialContactChannel: PreferredContactChannel | 'Web Sitesi Formu' | 'Referans' | 'Diğer';
  initialContactInitiator: InitialContactInitiator;

  // Current CRM Status & Temperature
  leadStatus: LeadStatus;
  leadTemperature: LeadTemperature;

  // Call & Follow-up Scheduling
  firstCallDate?: string;
  lastCallDate?: string;
  nextCallDate?: string;
  nextCallTime?: string;
  lastCallResult?: CallResult;
  lastCallNote?: string;

  // Next Action
  nextAction?: NextActionType;
  nextActionType?: NextActionType;
  nextActionDate?: string;
  nextActionTime?: string;

  // Related Sub-records
  calls: LeadCall[];
  meetings: LeadMeeting[];
  appointments: LeadAppointment[];
  offers: LeadOffer[];
  notes: LeadNote[];
  activities: LeadActivity[];

  // Registration Outcome
  registrationResult?: LeadRegistrationResult;

  // System flags
  isTransferredToStudentSystem?: boolean;
  transferredStudentId?: string;
  transferredAt?: string;

  createdAt: string;
  updatedAt: string;
  createdBy?: string;
}

export interface LeadFilterOptions {
  search?: string;
  program?: string;
  classLevel?: string;
  status?: string;
  temperature?: string;
  source?: string;
  initialContactDateFrom?: string;
  initialContactDateTo?: string;
  nextFollowupDateFrom?: string;
  nextFollowupDateTo?: string;
  registrationStatus?: string;
}
