import { 
  Lead, 
  LeadCall, 
  LeadMeeting, 
  LeadAppointment, 
  LeadOffer, 
  LeadNote, 
  LeadActivity, 
  LeadRegistrationResult, 
  LeadFilterOptions,
  LeadStatus,
  LeadTemperature
} from '../types/leadCrmTypes';
import { Student } from '../types';

const STORAGE_KEY = 'yuka_crm_leads';

const getTodayString = () => new Date().toISOString().split('T')[0];

export const INITIAL_LEADS: Lead[] = [
  {
    id: 'lead_001',
    studentFirstName: 'Zeynep',
    studentLastName: 'Kaya',
    birthDate: '2012-04-15',
    age: 14,
    classLevel: '8. Sınıf',
    school: 'Bahçeşehir Koleji',
    city: 'İstanbul',
    district: 'Kadıköy',
    studentPhone: '0532 111 22 33',
    studentEmail: 'zeynep.kaya@gmail.com',
    parentName: 'Ayşe Kaya',
    parentRelation: 'Anne',
    parentPhone: '0532 999 88 77',
    whatsappPhone: '0532 999 88 77',
    parentEmail: 'ayse.kaya@gmail.com',
    preferredContactChannel: 'WhatsApp',
    interestedPrograms: ['LGS Koçluğu', 'Fixoku Hızlı Okuma ve Anlama'],
    studentNeeds: ['Paragraf sorularında süre sorunu', 'Dikkat eksikliği / odaklanma sorunu', 'Deneme sonuçları düşük'],
    leadSource: 'Instagram',
    initialContactDate: '2026-08-14',
    initialContactTime: '14:30',
    initialContactChannel: 'Instagram',
    initialContactInitiator: 'Veli Aradı',
    leadStatus: 'Teklif Verildi',
    leadTemperature: 'Çok Sıcak',
    firstCallDate: '2026-08-14',
    lastCallDate: '2026-08-16',
    nextCallDate: getTodayString(),
    nextCallTime: '15:00',
    lastCallResult: 'Görüşme Ayarlandı',
    lastCallNote: 'LGS + Fixoku ikili paketi anlatıldı, teklif inceleniyor.',
    nextAction: 'Tekrar Ara',
    nextActionType: 'Tekrar Ara',
    nextActionDate: getTodayString(),
    nextActionTime: '15:00',
    calls: [
      {
        id: 'call_1',
        leadId: 'lead_001',
        callDate: '2026-08-14',
        callTime: '14:35',
        result: 'Ulaşıldı',
        note: 'Anneyle ilk görüşme yapıldı. Zeynep denemelerde süre yetiştiremiyormuş.',
        nextCallDate: '2026-08-16',
        createdAt: '2026-08-14T14:35:00Z'
      },
      {
        id: 'call_2',
        leadId: 'lead_001',
        callDate: '2026-08-16',
        callTime: '11:00',
        result: 'Görüşme Ayarlandı',
        note: 'Online tanışma ve ihtiyaç analizi görüşmesi gerçekleştirildi. Fiyat teklifi gönderildi.',
        nextCallDate: getTodayString(),
        createdAt: '2026-08-16T11:00:00Z'
      }
    ],
    meetings: [
      {
        id: 'meet_1',
        leadId: 'lead_001',
        meetingDate: '2026-08-16',
        meetingTime: '11:00',
        meetingType: 'Online Görüşme',
        personMet: 'Öğrenci + Veli',
        topics: ['Fixoku Tanıtımı', 'Sınav Hazırlığı', 'Fiyat Bilgisi'],
        meetingNote: 'Öğrencinin okuma hızı 140 kelime/dk ölçüldü. Fixoku ve haftalık LGS koçluğu takvimi oluşturuldu.',
        nextAction: 'Tekrar Ara',
        nextActionDate: getTodayString(),
        nextActionTime: '15:00',
        createdAt: '2026-08-16T11:00:00Z'
      }
    ],
    appointments: [
      {
        id: 'app_1',
        leadId: 'lead_001',
        appointmentType: 'Fixoku Ölçüm',
        appointmentDate: '2026-08-16',
        appointmentTime: '11:00',
        location: 'Online Zoom',
        notes: 'Ölçüm başarıyla tamamlandı.',
        status: 'Geldi',
        createdAt: '2026-08-15T10:00:00Z'
      }
    ],
    offers: [
      {
        id: 'off_1',
        leadId: 'lead_001',
        offerDate: '2026-08-16',
        program: 'LGS + Fixoku Eğitim Koçluğu (Aylık Takip)',
        regularPrice: 4500,
        discountType: 'Kampanya',
        discountRate: 15,
        finalPrice: 3825,
        paymentOption: 'Kredi Kartı',
        validUntil: '2026-08-25',
        notes: 'Erken kayıt LGS kampanyası uygulandı.',
        status: 'İnceleniyor',
        createdAt: '2026-08-16T12:00:00Z'
      }
    ],
    notes: [
      {
        id: 'note_1',
        leadId: 'lead_001',
        noteType: 'Önemli Not',
        content: 'Hedef Lise: Kadıköy Anadolu Lisesi. Matematikte 14 net, Türkçede 16 net yapıyor. Süre sıkıntısı çözülürse +6 net potansiyeli var.',
        isImportant: true,
        author: 'Eğitim Danışmanı',
        createdAt: '2026-08-14T15:00:00Z'
      }
    ],
    activities: [
      {
        id: 'act_1',
        leadId: 'lead_001',
        title: 'Aday oluşturuldu',
        description: 'Instagram üzerinden gelen talep ile aday sisteme kaydedildi.',
        type: 'lead_created',
        timestamp: '2026-08-14T14:30:00Z'
      },
      {
        id: 'act_2',
        leadId: 'lead_001',
        title: 'Online Görüşme yapıldı',
        description: 'Öğrenci ve anne ile Fixoku ölçümü ve ihtiyaç analizi yapıldı.',
        type: 'meeting',
        timestamp: '2026-08-16T11:00:00Z'
      },
      {
        id: 'act_3',
        leadId: 'lead_001',
        title: 'Teklif gönderildi',
        description: '3.825 ₺ tutarında LGS + Fixoku teklifi iletildi.',
        type: 'offer',
        timestamp: '2026-08-16T12:00:00Z'
      }
    ],
    createdAt: '2026-08-14T14:30:00Z',
    updatedAt: '2026-08-16T12:00:00Z'
  },
  {
    id: 'lead_002',
    studentFirstName: 'Mert',
    studentLastName: 'Demir',
    birthDate: '2008-09-20',
    age: 18,
    classLevel: '12. Sınıf',
    school: 'Atatürk Fen Lisesi',
    city: 'Ankara',
    district: 'Çankaya',
    studentPhone: '0544 222 33 44',
    studentEmail: 'mert.demir@gmail.com',
    parentName: 'Mehmet Demir',
    parentRelation: 'Baba',
    parentPhone: '0544 888 77 66',
    whatsappPhone: '0544 888 77 66',
    parentEmail: 'mehmet.demir@gmail.com',
    preferredContactChannel: 'Telefon',
    interestedPrograms: ['TYT + AYT Koçluğu', 'Zaman Yönetimi'],
    studentNeeds: ['Ders çalışma düzeni yok', 'Zaman yönetimi sorunu', 'Sınav kaygısı'],
    leadSource: 'Web Sitesi',
    initialContactDate: '2026-08-15',
    initialContactTime: '10:15',
    initialContactChannel: 'Web Sitesi Formu',
    initialContactInitiator: 'Web Formu Geldi',
    leadStatus: 'Karar Bekleniyor',
    leadTemperature: 'Sıcak',
    firstCallDate: '2026-08-15',
    lastCallDate: '2026-08-16',
    nextCallDate: getTodayString(),
    nextCallTime: '16:30',
    lastCallResult: 'Ulaşıldı',
    lastCallNote: 'Baba ile görüşüldü, TYT çalışma programı ve deneme takibi anlatıldı.',
    nextActionType: 'Veli Kararını Bekle',
    nextActionDate: getTodayString(),
    nextActionTime: '16:30',
    calls: [
      {
        id: 'call_3',
        leadId: 'lead_002',
        callDate: '2026-08-15',
        callTime: '10:45',
        result: 'Ulaşıldı',
        note: 'Baba çalışma düzeni ve deneme netleri hakkında bilgi verdi.',
        nextCallDate: '2026-08-16',
        createdAt: '2026-08-15T10:45:00Z'
      }
    ],
    meetings: [
      {
        id: 'meet_2',
        leadId: 'lead_002',
        meetingDate: '2026-08-16',
        meetingTime: '15:30',
        meetingType: 'Telefon',
        personMet: 'Baba',
        topics: ['Koçluk Tanıtımı', 'Fiyat Bilgisi', 'Ders Programı'],
        meetingNote: 'Haftalık 1 seans bireysel koçluk + deneme analiz sistemi teklif edildi.',
        nextAction: 'Teklif Hazırla',
        nextActionDate: getTodayString(),
        createdAt: '2026-08-16T15:30:00Z'
      }
    ],
    appointments: [],
    offers: [
      {
        id: 'off_2',
        leadId: 'lead_002',
        offerDate: '2026-08-16',
        program: 'YKS (TYT+AYT) Yıllık Koçluk Paketi',
        regularPrice: 28000,
        discountType: 'Sabit Tutar İndirimi',
        discountAmount: 3000,
        finalPrice: 25000,
        paymentOption: 'Havale / EFT',
        validUntil: '2026-08-30',
        status: 'Gönderildi',
        createdAt: '2026-08-16T16:00:00Z'
      }
    ],
    notes: [
      {
        id: 'note_2',
        leadId: 'lead_002',
        noteType: 'Genel Not',
        content: 'Hedef: ODTÜ Bilgisayar Mühendisliği. Sayısal ilk 5.000 hedefi var.',
        isImportant: true,
        createdAt: '2026-08-15T11:00:00Z'
      }
    ],
    activities: [
      {
        id: 'act_4',
        leadId: 'lead_002',
        title: 'Web formundan aday oluşturuldu',
        type: 'lead_created',
        timestamp: '2026-08-15T10:15:00Z'
      },
      {
        id: 'act_5',
        leadId: 'lead_002',
        title: 'YKS Koçluk teklifi iletildi',
        type: 'offer',
        timestamp: '2026-08-16T16:00:00Z'
      }
    ],
    createdAt: '2026-08-15T10:15:00Z',
    updatedAt: '2026-08-16T16:00:00Z'
  },
  {
    id: 'lead_003',
    studentFirstName: 'Deniz',
    studentLastName: 'Yılmaz',
    birthDate: '2009-02-10',
    age: 17,
    classLevel: '11. Sınıf',
    school: 'Özel İzmir Amerikan Koleji',
    city: 'İzmir',
    district: 'Konak',
    studentPhone: '0533 333 44 55',
    studentEmail: 'deniz.yilmaz@gmail.com',
    parentName: 'Selin Yılmaz',
    parentRelation: 'Anne',
    parentPhone: '0533 777 66 55',
    whatsappPhone: '0533 777 66 55',
    parentEmail: 'selin.yilmaz@gmail.com',
    preferredContactChannel: 'WhatsApp',
    interestedPrograms: ['Yurtdışı Eğitim Danışmanlığı', 'Portfolyo Hazırlığı', 'İngilizce / Dil Sınavı Hazırlığı'],
    studentNeeds: ['Yurtdışında eğitim araştırıyor', 'Portfolyo hazırlaması gerekiyor'],
    leadSource: 'Veli Tavsiyesi',
    referenceName: 'Dr. Ceyda Arslan',
    initialContactDate: '2026-08-12',
    initialContactTime: '16:00',
    initialContactChannel: 'WhatsApp',
    initialContactInitiator: 'Referans Üzerinden Geldi',
    leadStatus: 'Kayıt Oldu',
    leadTemperature: 'Çok Sıcak',
    firstCallDate: '2026-08-12',
    lastCallDate: '2026-08-14',
    nextCallDate: undefined,
    lastCallResult: 'Ulaşıldı',
    lastCallNote: 'Kayıt sözleşmesi tamamlandı, öğrenci sistemine aktarılacak.',
    calls: [
      {
        id: 'call_4',
        leadId: 'lead_003',
        callDate: '2026-08-12',
        callTime: '16:30',
        result: 'Ulaşıldı',
        note: 'Referansla ulaştılar. İngiltere ve Hollanda üniversite başvuruları hedefleniyor.',
        createdAt: '2026-08-12T16:30:00Z'
      }
    ],
    meetings: [
      {
        id: 'meet_3',
        leadId: 'lead_003',
        meetingDate: '2026-08-13',
        meetingTime: '14:00',
        meetingType: 'Yüz Yüze',
        personMet: 'Öğrenci + Veli',
        topics: ['Yurtdışı Eğitim', 'Portfolyo', 'Kayıt'],
        meetingNote: 'Yurtdışı başvuru takvimi ve portfolyo gereksinimleri netleştirildi.',
        nextAction: 'Kayıt İşlemi',
        createdAt: '2026-08-13T14:00:00Z'
      }
    ],
    appointments: [],
    offers: [
      {
        id: 'off_3',
        leadId: 'lead_003',
        offerDate: '2026-08-13',
        program: 'Yurtdışı Üniversite Başvuru & Portfolyo Danışmanlığı',
        regularPrice: 45000,
        discountType: 'Referans İndirimi',
        discountRate: 10,
        finalPrice: 40500,
        paymentOption: 'Taksit',
        validUntil: '2026-08-20',
        status: 'Kabul Edildi',
        createdAt: '2026-08-13T15:00:00Z'
      }
    ],
    notes: [
      {
        id: 'note_3',
        leadId: 'lead_003',
        noteType: 'Önemli Not',
        content: 'IELTS hazırlığı sürüyor (hedef: 7.5). Hollanda Delft Üniversitesi Mimarlık bölümü birincil hedef.',
        isImportant: true,
        createdAt: '2026-08-12T17:00:00Z'
      }
    ],
    registrationResult: {
      registrationStatus: 'Kayıt Oldu',
      registrationDate: '2026-08-14',
      registeredProgram: 'Yurtdışı Üniversite Başvuru & Portfolyo Danışmanlığı',
      tuitionFee: 40500,
      paymentStatus: 'Kapora Alındı'
    },
    isTransferredToStudentSystem: false,
    activities: [
      {
        id: 'act_6',
        leadId: 'lead_003',
        title: 'Referansla Aday Oluşturuldu',
        type: 'lead_created',
        timestamp: '2026-08-12T16:00:00Z'
      },
      {
        id: 'act_7',
        leadId: 'lead_003',
        title: 'Yüz Yüze Görüşme Yapıldı',
        type: 'meeting',
        timestamp: '2026-08-13T14:00:00Z'
      },
      {
        id: 'act_8',
        leadId: 'lead_003',
        title: 'Kayıt Gerçekleşti',
        description: 'Öğrenci 40.500 ₺ tutarında programa kaydoldu.',
        type: 'status_change',
        timestamp: '2026-08-14T11:00:00Z'
      }
    ],
    createdAt: '2026-08-12T16:00:00Z',
    updatedAt: '2026-08-14T11:00:00Z'
  },
  {
    id: 'lead_004',
    studentFirstName: 'Can',
    studentLastName: 'Öztürk',
    birthDate: '2014-06-05',
    age: 12,
    classLevel: '6. Sınıf',
    school: 'TED Koleji',
    city: 'Bursa',
    district: 'Nilüfer',
    parentName: 'Burak Öztürk',
    parentRelation: 'Baba',
    parentPhone: '0535 444 55 66',
    whatsappPhone: '0535 444 55 66',
    preferredContactChannel: 'Telefon',
    interestedPrograms: ['Fixoku Hızlı Okuma ve Anlama', 'Dikkat ve Odaklanma'],
    studentNeeds: ['Yavaş okuma', 'Okuduğunu anlamakta zorlanma', 'Dikkat eksikliği / odaklanma sorunu'],
    leadSource: 'Google',
    initialContactDate: '2026-08-10',
    initialContactTime: '11:20',
    initialContactChannel: 'Telefon',
    initialContactInitiator: 'Veli Aradı',
    leadStatus: 'Randevu Verildi',
    leadTemperature: 'Sıcak',
    firstCallDate: '2026-08-10',
    lastCallDate: '2026-08-15',
    nextCallDate: getTodayString(),
    nextCallTime: '14:00',
    lastCallResult: 'Görüşme Ayarlandı',
    lastCallNote: 'Bugün saat 14:00 için online Fixoku ölçüm randevusu oluşturuldu.',
    nextActionType: 'Ücretsiz Ölçüm Randevusu',
    nextActionDate: getTodayString(),
    nextActionTime: '14:00',
    calls: [
      {
        id: 'call_5',
        leadId: 'lead_004',
        callDate: '2026-08-10',
        result: 'Ulaşıldı',
        note: 'Fixoku yaş grupları hakkında bilgi verildi.',
        createdAt: '2026-08-10T11:30:00Z'
      }
    ],
    meetings: [],
    appointments: [
      {
        id: 'app_2',
        leadId: 'lead_004',
        appointmentType: 'Fixoku Ölçüm',
        appointmentDate: getTodayString(),
        appointmentTime: '14:00',
        location: 'Online Zoom',
        notes: 'Okuma hızı ve dikkat ölçüm testi yapılacak.',
        status: 'Onaylandı',
        createdAt: '2026-08-15T15:00:00Z'
      }
    ],
    offers: [],
    notes: [],
    activities: [
      {
        id: 'act_9',
        leadId: 'lead_004',
        title: 'Ölçüm Randevusu Oluşturuldu',
        type: 'appointment',
        timestamp: '2026-08-15T15:00:00Z'
      }
    ],
    createdAt: '2026-08-10T11:20:00Z',
    updatedAt: '2026-08-15T15:00:00Z'
  },
  {
    id: 'lead_005',
    studentFirstName: 'Ece',
    studentLastName: 'Aydın',
    classLevel: '10. Sınıf',
    school: 'İstek Koleji',
    city: 'Antalya',
    parentName: 'Gamze Aydın',
    parentRelation: 'Anne',
    parentPhone: '0536 555 66 77',
    preferredContactChannel: 'WhatsApp',
    interestedPrograms: ['Öğrenci Koçluğu', 'Motivasyon Çalışması'],
    studentNeeds: ['Motivasyon düşüklüğü', 'Ders çalışma düzeni yok'],
    leadSource: 'Fixoku Merkezi',
    initialContactDate: '2026-08-01',
    initialContactInitiator: 'Aday Aradı',
    initialContactChannel: 'Telefon',
    leadStatus: 'Kayıt Olmadı',
    leadTemperature: 'Soğuk',
    firstCallDate: '2026-08-01',
    lastCallDate: '2026-08-05',
    lastCallResult: 'İlgilenmiyor',
    lastCallNote: 'Fiyat bütçelerine yüksek geldi, seneye tekrar görüşülecek.',
    calls: [],
    meetings: [],
    appointments: [],
    offers: [
      {
        id: 'off_4',
        leadId: 'lead_005',
        offerDate: '2026-08-03',
        program: 'Lise Öğrenci Koçluğu (Aylık)',
        regularPrice: 3500,
        discountType: 'İndirim Yok',
        finalPrice: 3500,
        paymentOption: 'Havale / EFT',
        status: 'Reddedildi',
        createdAt: '2026-08-03T10:00:00Z'
      }
    ],
    notes: [],
    registrationResult: {
      registrationStatus: 'Kayıt Olmadı',
      unregisteredReason: 'Fiyat Yüksek Bulundu',
      unregisteredReasonDetail: 'Aile bütçesi aylık koçluğu karşılayamadı.'
    },
    activities: [
      {
        id: 'act_10',
        leadId: 'lead_005',
        title: 'Kayıt Olmadı olarak kapatıldı',
        description: 'Sebep: Fiyat Yüksek Bulundu',
        type: 'status_change',
        timestamp: '2026-08-05T14:00:00Z'
      }
    ],
    createdAt: '2026-08-01T10:00:00Z',
    updatedAt: '2026-08-05T14:00:00Z'
  },
  {
    id: 'lead_006',
    studentFirstName: 'Ali',
    studentLastName: 'Kurt',
    classLevel: '8. Sınıf',
    school: 'Gazi Ortaokulu',
    city: 'Eskişehir',
    parentName: 'Kemal Kurt',
    parentRelation: 'Baba',
    parentPhone: '0537 666 77 88',
    preferredContactChannel: 'Telefon',
    interestedPrograms: ['LGS Koçluğu'],
    studentNeeds: ['Netlerde ilerleme yok', 'Paragraf sorularında süre sorunu'],
    leadSource: 'Öğretmen',
    referenceName: 'Mustafa Hoca (Türkçe Zümre)',
    initialContactDate: '2026-08-11',
    initialContactChannel: 'Telefon',
    initialContactInitiator: 'Referans Üzerinden Geldi',
    leadStatus: 'İlk Arama Yapılacak',
    leadTemperature: 'Sıcak',
    nextCallDate: '2026-08-13', // Past date -> triggers Delayed Call!
    nextCallTime: '10:00',
    calls: [],
    meetings: [],
    appointments: [],
    offers: [],
    notes: [
      {
        id: 'note_4',
        leadId: 'lead_006',
        noteType: 'Önemli Not',
        content: 'Mustafa Hoca tavsiyesiyle geldi. Mutlaka aranacak.',
        isImportant: true,
        createdAt: '2026-08-11T12:00:00Z'
      }
    ],
    activities: [
      {
        id: 'act_11',
        leadId: 'lead_006',
        title: 'Aday oluşturuldu',
        type: 'lead_created',
        timestamp: '2026-08-11T12:00:00Z'
      }
    ],
    createdAt: '2026-08-11T12:00:00Z',
    updatedAt: '2026-08-11T12:00:00Z'
  }
];

export class LeadCrmService {
  private static getLeadsFromStorage(): Lead[] {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_LEADS));
      return INITIAL_LEADS;
    }
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : INITIAL_LEADS;
    } catch {
      return INITIAL_LEADS;
    }
  }

  private static saveLeadsToStorage(leads: Lead[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
  }

  public static getAllLeads(): Lead[] {
    return this.getLeadsFromStorage();
  }

  public static getLeadById(id: string): Lead | undefined {
    return this.getLeadsFromStorage().find(l => l.id === id);
  }

  public static checkDuplicatePhone(phone: string, excludeLeadId?: string): Lead | undefined {
    if (!phone || phone.trim().length < 7) return undefined;
    const cleanPhone = phone.replace(/[\s()-]/g, '');
    const leads = this.getAllLeads();
    return leads.find(l => {
      if (excludeLeadId && l.id === excludeLeadId) return false;
      const pPhone = (l.parentPhone || '').replace(/[\s()-]/g, '');
      const sPhone = (l.studentPhone || '').replace(/[\s()-]/g, '');
      const wPhone = (l.whatsappPhone || '').replace(/[\s()-]/g, '');
      return (
        (pPhone && pPhone === cleanPhone) ||
        (sPhone && sPhone === cleanPhone) ||
        (wPhone && wPhone === cleanPhone)
      );
    });
  }

  public static createLead(data: Omit<Lead, 'id' | 'createdAt' | 'updatedAt' | 'calls' | 'meetings' | 'appointments' | 'offers' | 'notes' | 'activities'> & {
    initialCallNote?: string;
    initialMeetingNote?: string;
  }): Lead {
    const leads = this.getAllLeads();
    const id = 'lead_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 5);
    const now = new Date().toISOString();

    const activities: LeadActivity[] = [
      {
        id: 'act_' + Date.now(),
        leadId: id,
        title: 'Aday Kaydı Oluşturuldu',
        description: `${data.studentFirstName} ${data.studentLastName} (${data.classLevel}) adayı sisteme eklendi.`,
        type: 'lead_created',
        timestamp: now
      }
    ];

    const calls: LeadCall[] = [];
    if (data.firstCallDate && data.lastCallResult) {
      calls.push({
        id: 'call_' + Date.now(),
        leadId: id,
        callDate: data.firstCallDate,
        result: data.lastCallResult,
        note: data.lastCallNote || 'İlk arama kaydı oluşturuldu.',
        nextCallDate: data.nextCallDate,
        nextCallTime: data.nextCallTime,
        createdAt: now
      });
      activities.push({
        id: 'act_call_' + Date.now(),
        leadId: id,
        title: `İlk Arama: ${data.lastCallResult}`,
        description: data.lastCallNote,
        type: 'call',
        timestamp: now
      });
    }

    const newLead: Lead = {
      ...data,
      id,
      calls,
      meetings: [],
      appointments: [],
      offers: [],
      notes: [],
      activities,
      createdAt: now,
      updatedAt: now
    };

    leads.unshift(newLead);
    this.saveLeadsToStorage(leads);
    return newLead;
  }

  public static updateLead(id: string, updates: Partial<Lead>): Lead | undefined {
    const leads = this.getAllLeads();
    const index = leads.findIndex(l => l.id === id);
    if (index === -1) return undefined;

    const prev = leads[index];
    const updated: Lead = {
      ...prev,
      ...updates,
      updatedAt: new Date().toISOString()
    };

    // Log status change if changed
    if (updates.leadStatus && updates.leadStatus !== prev.leadStatus) {
      updated.activities = [
        {
          id: 'act_' + Date.now(),
          leadId: id,
          title: `Durum Değiştirildi: ${updates.leadStatus}`,
          description: `Önceki durum: ${prev.leadStatus}`,
          type: 'status_change',
          timestamp: new Date().toISOString()
        },
        ...(updated.activities || [])
      ];
    }

    leads[index] = updated;
    this.saveLeadsToStorage(leads);
    return updated;
  }

  public static deleteLead(id: string): boolean {
    const leads = this.getAllLeads();
    const filtered = leads.filter(l => l.id !== id);
    if (filtered.length === leads.length) return false;
    this.saveLeadsToStorage(filtered);
    return true;
  }

  public static addCall(leadId: string, callData: Omit<LeadCall, 'id' | 'leadId' | 'createdAt'>): LeadCall | undefined {
    const lead = this.getLeadById(leadId);
    if (!lead) return undefined;

    const callId = 'call_' + Date.now();
    const now = new Date().toISOString();
    const newCall: LeadCall = {
      ...callData,
      id: callId,
      leadId,
      createdAt: now
    };

    const updatedCalls = [newCall, ...(lead.calls || [])];
    const activities: LeadActivity[] = [
      {
        id: 'act_' + Date.now(),
        leadId,
        title: `Arama Kaydı: ${callData.result}`,
        description: callData.note,
        type: 'call',
        timestamp: now
      },
      ...(lead.activities || [])
    ];

    this.updateLead(leadId, {
      calls: updatedCalls,
      activities,
      lastCallDate: callData.callDate,
      lastCallResult: callData.result,
      lastCallNote: callData.note,
      nextCallDate: callData.nextCallDate,
      nextCallTime: callData.nextCallTime
    });

    return newCall;
  }

  public static addMeeting(leadId: string, meetingData: Omit<LeadMeeting, 'id' | 'leadId' | 'createdAt'>): LeadMeeting | undefined {
    const lead = this.getLeadById(leadId);
    if (!lead) return undefined;

    const meetingId = 'meet_' + Date.now();
    const now = new Date().toISOString();
    const newMeeting: LeadMeeting = {
      ...meetingData,
      id: meetingId,
      leadId,
      createdAt: now
    };

    const updatedMeetings = [newMeeting, ...(lead.meetings || [])];
    const activities: LeadActivity[] = [
      {
        id: 'act_' + Date.now(),
        leadId,
        title: `Görüşme Yapıldı: ${meetingData.meetingType} (${meetingData.personMet})`,
        description: `${meetingData.topics.join(', ')} - ${meetingData.meetingNote}`,
        type: 'meeting',
        timestamp: now
      },
      ...(lead.activities || [])
    ];

    this.updateLead(leadId, {
      meetings: updatedMeetings,
      activities,
      nextActionType: meetingData.nextAction,
      nextActionDate: meetingData.nextActionDate,
      nextActionTime: meetingData.nextActionTime
    });

    return newMeeting;
  }

  public static addAppointment(leadId: string, appData: Omit<LeadAppointment, 'id' | 'leadId' | 'createdAt'>): LeadAppointment | undefined {
    const lead = this.getLeadById(leadId);
    if (!lead) return undefined;

    const apptId = 'app_' + Date.now();
    const now = new Date().toISOString();
    const newAppt: LeadAppointment = {
      ...appData,
      id: apptId,
      leadId,
      createdAt: now
    };

    const updatedAppts = [newAppt, ...(lead.appointments || [])];
    const activities: LeadActivity[] = [
      {
        id: 'act_' + Date.now(),
        leadId,
        title: `Randevu Oluşturuldu: ${appData.appointmentType}`,
        description: `${appData.appointmentDate} ${appData.appointmentTime} - ${appData.location || ''}`,
        type: 'appointment',
        timestamp: now
      },
      ...(lead.activities || [])
    ];

    this.updateLead(leadId, {
      appointments: updatedAppts,
      activities,
      leadStatus: 'Randevu Verildi'
    });

    return newAppt;
  }

  public static addOffer(leadId: string, offerData: Omit<LeadOffer, 'id' | 'leadId' | 'createdAt'>): LeadOffer | undefined {
    const lead = this.getLeadById(leadId);
    if (!lead) return undefined;

    const offerId = 'off_' + Date.now();
    const now = new Date().toISOString();
    const newOffer: LeadOffer = {
      ...offerData,
      id: offerId,
      leadId,
      createdAt: now
    };

    const updatedOffers = [newOffer, ...(lead.offers || [])];
    const activities: LeadActivity[] = [
      {
        id: 'act_' + Date.now(),
        leadId,
        title: `Teklif Verildi: ${offerData.finalPrice.toLocaleString('tr-TR')} ₺`,
        description: `${offerData.program} - ${offerData.paymentOption}`,
        type: 'offer',
        timestamp: now
      },
      ...(lead.activities || [])
    ];

    this.updateLead(leadId, {
      offers: updatedOffers,
      activities,
      leadStatus: 'Teklif Verildi'
    });

    return newOffer;
  }

  public static addNote(leadId: string, noteData: Omit<LeadNote, 'id' | 'leadId' | 'createdAt'>): LeadNote | undefined {
    const lead = this.getLeadById(leadId);
    if (!lead) return undefined;

    const noteId = 'note_' + Date.now();
    const now = new Date().toISOString();
    const newNote: LeadNote = {
      ...noteData,
      id: noteId,
      leadId,
      createdAt: now
    };

    const updatedNotes = [newNote, ...(lead.notes || [])];
    const activities: LeadActivity[] = [
      {
        id: 'act_' + Date.now(),
        leadId,
        title: `Not Eklendi (${noteData.noteType})`,
        description: noteData.content,
        type: 'note',
        timestamp: now
      },
      ...(lead.activities || [])
    ];

    this.updateLead(leadId, {
      notes: updatedNotes,
      activities
    });

    return newNote;
  }

  public static updateRegistrationResult(leadId: string, result: LeadRegistrationResult): boolean {
    const lead = this.getLeadById(leadId);
    if (!lead) return false;

    const isRegistered = result.registrationStatus === 'Kayıt Oldu';
    const isUnregistered = result.registrationStatus === 'Kayıt Olmadı';

    const newStatus: LeadStatus = isRegistered 
      ? 'Kayıt Oldu' 
      : isUnregistered 
      ? 'Kayıt Olmadı' 
      : 'Karar Bekleniyor';

    const now = new Date().toISOString();
    const activities: LeadActivity[] = [
      {
        id: 'act_' + Date.now(),
        leadId,
        title: isRegistered ? `Kayıt Tamamlandı (${result.registeredProgram})` : isUnregistered ? `Kayıt Olmadı (${result.unregisteredReason})` : 'Kayıt Durumu Güncellendi',
        description: isRegistered ? `Ücret: ${result.tuitionFee?.toLocaleString('tr-TR')} ₺` : result.unregisteredReasonDetail || '',
        type: 'status_change',
        timestamp: now
      },
      ...(lead.activities || [])
    ];

    this.updateLead(leadId, {
      registrationResult: result,
      leadStatus: newStatus,
      activities
    });

    return true;
  }

  // Transfer registered lead to Existing Student CRM (yuka_crm_students)
  public static transferLeadToStudentSystem(leadId: string): { success: boolean; message: string; studentId?: string } {
    const lead = this.getLeadById(leadId);
    if (!lead) {
      return { success: false, message: 'Aday bulunamadı.' };
    }

    if (lead.isTransferredToStudentSystem) {
      return { success: false, message: 'Bu aday zaten öğrenci sistemine aktarılmış.' };
    }

    try {
      const studentsRaw = localStorage.getItem('yuka_crm_students');
      const students: Student[] = studentsRaw ? JSON.parse(studentsRaw) : [];

      const newStudentId = 'std_from_lead_' + Date.now().toString(36);
      const programTitle = lead.registrationResult?.registeredProgram || lead.interestedPrograms.join(', ') || 'Fixoku & Koçluk';
      const fee = lead.registrationResult?.tuitionFee ? `₺${lead.registrationResult.tuitionFee.toLocaleString('tr-TR')}` : undefined;

      const newStudent: Student = {
        id: newStudentId,
        studentName: `${lead.studentFirstName} ${lead.studentLastName}`.trim(),
        studentSchool: lead.school || 'Belirtilmedi',
        studentGrade: lead.classLevel,
        studentAge: lead.age?.toString(),
        studentEmail: lead.studentEmail,
        studentPhone: lead.studentPhone || lead.parentPhone,
        parentName: lead.parentName,
        parentPhone: lead.parentPhone,
        parentEmail: lead.parentEmail,
        targetExam: lead.interestedPrograms.some(p => p.includes('LGS')) ? 'LGS' : lead.interestedPrograms.some(p => p.includes('YKS') || p.includes('TYT') || p.includes('AYT')) ? 'YKS' : 'Fixoku',
        programName: programTitle,
        selectedPackagePrice: fee,
        registrationDate: lead.registrationResult?.registrationDate || new Date().toISOString(),
        status: 'Aktif',
        statusTag: 'Yeni Kayıt',
        paymentStatus: lead.registrationResult?.paymentStatus === 'Tam Ödendi' ? 'Ödendi' : 'Beklemede',
        coachQuickNote: `Aday CRM'den aktarıldı. İhtiyaçlar: ${lead.studentNeeds.join(', ')}. Geliş Kaynağı: ${lead.leadSource}`
      };

      students.unshift(newStudent);
      localStorage.setItem('yuka_crm_students', JSON.stringify(students));

      // Mark lead as transferred
      const now = new Date().toISOString();
      const activities: LeadActivity[] = [
        {
          id: 'act_tr_' + Date.now(),
          leadId,
          title: 'Öğrenci Sistemine Aktarıldı',
          description: 'Aday koçluk öğrenci takip sistemine başarıyla transfer edildi.',
          type: 'transfer',
          timestamp: now
        },
        ...(lead.activities || [])
      ];

      this.updateLead(leadId, {
        isTransferredToStudentSystem: true,
        transferredStudentId: newStudentId,
        transferredAt: now,
        activities
      });

      return { 
        success: true, 
        message: `${lead.studentFirstName} ${lead.studentLastName} başarıyla Öğrenci Koçluk Sistemine aktarıldı.`,
        studentId: newStudentId
      };
    } catch (e: any) {
      return { success: false, message: 'Aktarım sırasında bir hata oluştu: ' + e.message };
    }
  }

  // Dashboard Metrics & Stats
  public static getDashboardMetrics() {
    const leads = this.getAllLeads();
    const today = getTodayString();

    const totalLeads = leads.length;
    const newLeads = leads.filter(l => l.leadStatus === 'Yeni Aday' || l.leadStatus === 'İlk Arama Yapılacak').length;
    
    // Today Calls
    const todayCalls = leads.filter(l => l.nextCallDate === today || l.nextActionDate === today);
    
    // Delayed Calls (nextCallDate < today or nextActionDate < today and status is active)
    const delayedFollowups = leads.filter(l => {
      if (l.leadStatus === 'Kayıt Oldu' || l.leadStatus === 'Kayıt Olmadı' || l.leadStatus === 'Arşiv') return false;
      const targetDate = l.nextCallDate || l.nextActionDate;
      return targetDate && targetDate < today;
    });

    const followupsPending = leads.filter(l => {
      if (l.leadStatus === 'Kayıt Oldu' || l.leadStatus === 'Kayıt Olmadı' || l.leadStatus === 'Arşiv') return false;
      return !!(l.nextCallDate || l.nextActionDate);
    }).length;

    const meetingsConducted = leads.filter(l => (l.meetings && l.meetings.length > 0) || l.leadStatus.includes('Görüşme')).length;
    const offersMade = leads.filter(l => (l.offers && l.offers.length > 0) || l.leadStatus === 'Teklif Verildi').length;
    const decisionsPending = leads.filter(l => l.leadStatus === 'Karar Bekleniyor').length;
    const registered = leads.filter(l => l.leadStatus === 'Kayıt Oldu' || l.registrationResult?.registrationStatus === 'Kayıt Oldu').length;
    const unregistered = leads.filter(l => l.leadStatus === 'Kayıt Olmadı' || l.registrationResult?.registrationStatus === 'Kayıt Olmadı').length;

    // Sales Funnel Counts
    const funnel = {
      yeniAday: leads.length,
      ilkGorusme: leads.filter(l => l.calls.length > 0 || l.meetings.length > 0 || !['Yeni Aday', 'İlk Arama Yapılacak'].includes(l.leadStatus)).length,
      bilgiGonderildi: leads.filter(l => ['Bilgi Verildi', 'WhatsApp Bilgisi Gönderildi', 'Program Anlatıldı', 'Randevu Verildi', 'Ücretsiz Ölçüm Planlandı', 'Ücretsiz Ölçüm Yapıldı', 'Fiyat Verildi', 'Teklif Verildi', 'Karar Bekleniyor', 'Kayıt Aşamasında', 'Kayıt Oldu'].includes(l.leadStatus) || l.offers.length > 0).length,
      randevuOlcum: leads.filter(l => l.appointments.length > 0 || ['Randevu Verildi', 'Ücretsiz Ölçüm Planlandı', 'Ücretsiz Ölçüm Yapıldı'].includes(l.leadStatus) || l.meetings.some(m => m.topics.includes('Ücretsiz Ölçüm'))).length,
      teklifVerildi: leads.filter(l => l.offers.length > 0 || ['Teklif Verildi', 'Karar Bekleniyor', 'Kayıt Aşamasında', 'Kayıt Oldu'].includes(l.leadStatus)).length,
      kararBekleniyor: leads.filter(l => l.leadStatus === 'Karar Bekleniyor' || l.leadStatus === 'Kayıt Aşamasında' || l.leadStatus === 'Kayıt Oldu').length,
      kayitOldu: registered
    };

    return {
      totalLeads,
      newLeads,
      todayCallsCount: todayCalls.length,
      todayCallsList: todayCalls,
      delayedFollowupsCount: delayedFollowups.length,
      delayedFollowupsList: delayedFollowups,
      followupsPending,
      meetingsConducted,
      offersMade,
      decisionsPending,
      registered,
      unregistered,
      conversionRate: totalLeads > 0 ? Math.round((registered / totalLeads) * 100) : 0,
      funnel
    };
  }

  // Filter Helper
  public static filterLeads(options: LeadFilterOptions): Lead[] {
    const leads = this.getAllLeads();
    return leads.filter(lead => {
      if (options.search) {
        const q = options.search.toLowerCase();
        const matchName = `${lead.studentFirstName} ${lead.studentLastName}`.toLowerCase().includes(q);
        const matchParent = (lead.parentName || '').toLowerCase().includes(q);
        const matchPhone = (lead.parentPhone || '').includes(q) || (lead.studentPhone || '').includes(q);
        const matchSchool = (lead.school || '').toLowerCase().includes(q);
        if (!matchName && !matchParent && !matchPhone && !matchSchool) return false;
      }

      if (options.program) {
        const hasProg = lead.interestedPrograms.some(p => p.toLowerCase().includes(options.program!.toLowerCase()));
        if (!hasProg) return false;
      }

      if (options.classLevel && lead.classLevel !== options.classLevel) {
        return false;
      }

      if (options.status && lead.leadStatus !== options.status) {
        return false;
      }

      if (options.temperature && lead.leadTemperature !== options.temperature) {
        return false;
      }

      if (options.source && lead.leadSource !== options.source) {
        return false;
      }

      if (options.registrationStatus) {
        if (options.registrationStatus === 'Kayıt Oldu' && lead.leadStatus !== 'Kayıt Oldu') return false;
        if (options.registrationStatus === 'Kayıt Olmadı' && lead.leadStatus !== 'Kayıt Olmadı') return false;
        if (options.registrationStatus === 'Karar Bekliyor' && lead.leadStatus !== 'Karar Bekleniyor') return false;
      }

      return true;
    });
  }
}
