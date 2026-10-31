export type TargetCustomerTag = 
  | 'Özel Okul'
  | 'Kolej'
  | 'Anaokulu'
  | 'Belediye'
  | 'AVM'
  | 'Otel'
  | 'Kids Club'
  | 'Yaz Okulu'
  | 'Festival'
  | 'Kurumsal Etkinlik'
  | 'Doğum Günü'
  | 'Site Etkinliği';

export type NuttyProgramId = 
  | 'bilim-dogum-gunu'
  | 'bilim-gosterisi'
  | 'bilim-tiyatrosu'
  | 'bilim-senligi'
  | 'planetaryum';

export type NuttyProgramName = 
  | 'Bilim Doğum Günü'
  | 'Bilim Gösterisi'
  | 'İnteraktif Bilim Tiyatrosu'
  | 'Bilim Şenliği'
  | 'Planetaryum';

export interface NuttyPackage {
  id: string;
  name: string;
  capacityOrShows: string; // e.g. "0–14 çocuk", "Tek Gösteri (1)", "4 İstasyon"
  duration: string;        // e.g. "50 dk", "45 dk", "3 saat"
  nuttyCost: number;       // Nutty Avantajlı Fiyatı (Maliyet)
  profitMarginPercent: number; // Default 20%
  salesPrice: number;      // nuttyCost * (1 + profitMargin/100)
  details?: string;
  badge?: string;
  // Admin expense fields
  extraOperationExpense?: number;
  transportExpense?: number;
  venueExpense?: number;
  otherExpense?: number;
}

export interface NuttyProgram {
  id: NuttyProgramId;
  name: NuttyProgramName;
  shortTitle: string;
  subtitle: string;
  slogan?: string;
  startingPrice: number;
  durationInfo?: string;
  capacityInfo?: string;
  description?: string;
  includes: string[];
  features: string[];
  targetTags: TargetCustomerTag[];
  packages: NuttyPackage[];
  iconName: string;
  gradient: string;
  accentColor: string;
  image?: string;
}

export type NuttyProposalStatus = 
  | 'Yeni Talep'
  | 'Görüşülecek'
  | 'Bilgi Verildi'
  | 'Teklif Hazırlandı'
  | 'Teklif Gönderildi'
  | 'Pazarlık'
  | 'Onaylandı'
  | 'Etkinlik Planlandı'
  | 'Etkinlik Gerçekleşti'
  | 'İptal'
  | 'Olumsuz';

export interface NuttyProposal {
  id: string;
  proposalNumber: string;
  createdAt: string;
  clientName: string;      // Müşteri / Kurum Adı
  contactPerson: string;   // Yetkili
  phone: string;
  email: string;
  eventDate: string;       // Etkinlik Tarihi
  eventLocation: string;   // Etkinlik Yeri (Okul, AVM, Adres vb.)
  targetTag?: TargetCustomerTag;
  
  programId: NuttyProgramId;
  programName: string;
  packageId: string;
  packageName: string;
  participantCount?: string;
  
  nuttyCost: number;       // Internal cost
  standardSalesPrice: number; // KDV hariç
  discountPercent: number;
  discountAmount: number;
  discountedPrice: number; // KDV hariç
  kdvPercent: number;      // e.g. 20
  kdvAmount: number;
  transportExpenseFee?: number; // Müşteriye yansıtılan ulaşım bedeli
  grandTotal: number;      // KDV dahil genel toplam
  
  // Internal admin financials
  internalExpenses: {
    transport: number;
    operation: number;
    venue: number;
    other: number;
  };
  netProfit: number;       // discountedPrice - nuttyCost - internalExpenses
  
  notes?: string;
  status: NuttyProposalStatus;
  leadId?: string;         // Synced EIA Lead CRM ID
}

export interface PricingSettings {
  defaultProfitMargin: number; // default 20
  defaultKdvRate: number;      // default 20
  companyTitle: string;
  companySubtitle: string;
  companyPhone: string;
  companyEmail: string;
  companyWeb: string;
  bankInfo?: string;
  termsConditions: string[];
}
