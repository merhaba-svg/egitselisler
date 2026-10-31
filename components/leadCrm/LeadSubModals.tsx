import React, { useState } from 'react';
import { 
  X, Phone, Users, Calendar, Award, FileText, CheckCircle2, 
  Percent, DollarSign, Clock, ShieldCheck, AlertCircle 
} from 'lucide-react';
import { 
  Lead, 
  CallResult, 
  MeetingType, 
  MeetingPerson, 
  MeetingTopic, 
  NextActionType, 
  AppointmentType, 
  AppointmentStatus, 
  DiscountType, 
  OfferPaymentOption, 
  OfferStatus, 
  NoteType, 
  RegistrationStatus, 
  PaymentStatusType, 
  UnregisteredReason 
} from '../../types/leadCrmTypes';
import { LeadCrmService } from '../../services/leadCrmService';

// ==========================================
// 1. ADD CALL MODAL
// ==========================================
export const AddCallModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  lead: Lead | null;
  onSuccess: () => void;
}> = ({ isOpen, onClose, lead, onSuccess }) => {
  const [callDate, setCallDate] = useState(new Date().toISOString().split('T')[0]);
  const [callTime, setCallTime] = useState(new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }));
  const [result, setResult] = useState<CallResult>('Ulaşıldı');
  const [note, setNote] = useState('');
  const [nextCallDate, setNextCallDate] = useState('');
  const [nextCallTime, setNextCallTime] = useState('14:00');

  if (!isOpen || !lead) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    LeadCrmService.addCall(lead.id, {
      callDate,
      callTime,
      result,
      note: note.trim() || 'Arama kaydı yapıldı.',
      nextCallDate: nextCallDate || undefined,
      nextCallTime: nextCallDate ? nextCallTime : undefined
    });
    onSuccess();
    onClose();
  };

  const callResults: CallResult[] = [
    'Ulaşıldı', 'Ulaşılamadı', 'Telefonu Açmadı', 'Meşgul',
    'Sonra Aranacak', 'WhatsApp’tan Yazılacak', 'Tekrar Arama İstedi',
    'Görüşme Ayarlandı', 'İlgilenmiyor', 'Yanlış Numara', 'Diğer'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100">
        <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Arama Kaydı Ekle</h3>
              <p className="text-xs text-slate-500 font-medium">{lead.studentFirstName} {lead.studentLastName}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100"><X className="w-5 h-5" /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Arama Tarihi</label>
              <input type="date" value={callDate} onChange={e => setCallDate(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium outline-none" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Saat</label>
              <input type="time" value={callTime} onChange={e => setCallTime(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium outline-none" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Arama Sonucu *</label>
            <select value={result} onChange={e => setResult(e.target.value as CallResult)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold outline-none bg-white">
              {callResults.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Arama Notu</label>
            <textarea rows={3} value={note} onChange={e => setNote(e.target.value)} placeholder="Konuşulan konu, velinin geri bildirimi..." className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-medium outline-none" />
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <label className="block text-xs font-bold text-brand-purple">Sonraki Arama Takvimi (Opsiyonel)</label>
            <div className="grid grid-cols-2 gap-2">
              <input type="date" value={nextCallDate} onChange={e => setNextCallDate(e.target.value)} className="w-full px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-medium outline-none" />
              <input type="time" value={nextCallTime} onChange={e => setNextCallTime(e.target.value)} className="w-full px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-medium outline-none" />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <button type="button" onClick={onClose} className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl">İptal</button>
            <button type="submit" className="px-5 py-2 bg-blue-600 text-white text-xs font-bold rounded-xl hover:bg-blue-700 shadow-md">Kaydet</button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ==========================================
// 2. ADD MEETING MODAL
// ==========================================
export const AddMeetingModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  lead: Lead | null;
  onSuccess: () => void;
}> = ({ isOpen, onClose, lead, onSuccess }) => {
  const [meetingDate, setMeetingDate] = useState(new Date().toISOString().split('T')[0]);
  const [meetingTime, setMeetingTime] = useState('14:00');
  const [meetingType, setMeetingType] = useState<MeetingType>('Online Görüşme');
  const [personMet, setPersonMet] = useState<MeetingPerson>('Öğrenci + Veli');
  const [topics, setTopics] = useState<MeetingTopic[]>(['Fixoku Tanıtımı', 'Öğrenci İhtiyaç Analizi']);
  const [meetingNote, setMeetingNote] = useState('');
  const [nextAction, setNextAction] = useState<NextActionType>('Tekrar Ara');
  const [nextActionDate, setNextActionDate] = useState('');
  const [nextActionTime, setNextActionTime] = useState('15:00');

  if (!isOpen || !lead) return null;

  const toggleTopic = (t: MeetingTopic) => {
    if (topics.includes(t)) {
      if (topics.length > 1) setTopics(topics.filter(x => x !== t));
    } else {
      setTopics([...topics, t]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    LeadCrmService.addMeeting(lead.id, {
      meetingDate,
      meetingTime,
      meetingType,
      personMet,
      topics,
      meetingNote: meetingNote.trim() || 'Görüşme tamamlandı.',
      nextAction,
      nextActionDate: nextActionDate || undefined,
      nextActionTime: nextActionDate ? nextActionTime : undefined
    });
    onSuccess();
    onClose();
  };

  const meetingTypes: MeetingType[] = [
    'Telefon', 'WhatsApp', 'Online Görüşme', 'Yüz Yüze', 'Instagram',
    'Veli Görüşmesi', 'Öğrenci Görüşmesi', 'Öğrenci + Veli', 'Diğer'
  ];

  const personList: MeetingPerson[] = [
    'Öğrenci', 'Anne', 'Baba', 'Anne + Baba', 'Öğrenci + Veli', 'Diğer'
  ];

  const allTopics: MeetingTopic[] = [
    'Fixoku Tanıtımı', 'Koçluk Tanıtımı', 'Program Bilgisi', 'Öğrenci İhtiyaç Analizi',
    'Ücretsiz Ölçüm', 'Ders Programı', 'Sınav Hazırlığı', 'Fiyat Bilgisi',
    'İndirim', 'Ödeme', 'Randevu', 'Kayıt', 'Üniversite Danışmanlığı',
    'Yurtdışı Eğitim', 'Portfolyo', 'Takip Görüşmesi', 'Diğer'
  ];

  const nextActions: NextActionType[] = [
    'Tekrar Ara', 'WhatsApp Gönder', 'Bilgi Dosyası Gönder', 'Fiyat Gönder',
    'Randevu Oluştur', 'Ücretsiz Ölçüm Randevusu', 'Yüz Yüze Görüşme', 'Online Görüşme',
    'Teklif Hazırla', 'Veli Kararını Bekle', 'Öğrenciyle Görüş', 'Takip Et', 'Kayıt İşlemi', 'Aksiyon Yok'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-purple-100 text-brand-purple flex items-center justify-center font-bold">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Yeni Görüşme Ekle</h3>
              <p className="text-xs text-slate-500 font-medium">{lead.studentFirstName} {lead.studentLastName}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100"><X className="w-5 h-5" /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Görüşme Tarihi</label>
              <input type="date" value={meetingDate} onChange={e => setMeetingDate(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium outline-none" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Saat</label>
              <input type="time" value={meetingTime} onChange={e => setMeetingTime(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium outline-none" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Görüşme Türü</label>
              <select value={meetingType} onChange={e => setMeetingType(e.target.value as MeetingType)} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium outline-none bg-white">
                {meetingTypes.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Görüşülen Kişi</label>
              <select value={personMet} onChange={e => setPersonMet(e.target.value as MeetingPerson)} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium outline-none bg-white">
                {personList.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Görüşmenin Konusu (Çoklu Seçim)</label>
            <div className="flex flex-wrap gap-1.5">
              {allTopics.map(top => {
                const isSel = topics.includes(top);
                return (
                  <button
                    key={top}
                    type="button"
                    onClick={() => toggleTopic(top)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                      isSel ? 'bg-brand-purple text-white font-bold' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {top}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Görüşme Notları *</label>
            <textarea rows={3} value={meetingNote} onChange={e => setMeetingNote(e.target.value)} placeholder="Öğrenci durumu, test sonuçları, veli talepleri ve varılan mutabakat..." className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium outline-none" required />
          </div>

          <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200/80 space-y-3">
            <h4 className="text-xs font-bold text-amber-950">Sonraki Aksiyon & Takip</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div className="sm:col-span-1">
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Aksiyon Türü</label>
                <select value={nextAction} onChange={e => setNextAction(e.target.value as NextActionType)} className="w-full px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-medium outline-none">
                  {nextActions.map(a => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Tarih</label>
                <input type="date" value={nextActionDate} onChange={e => setNextActionDate(e.target.value)} className="w-full px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-medium outline-none" />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Saat</label>
                <input type="time" value={nextActionTime} onChange={e => setNextActionTime(e.target.value)} className="w-full px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-medium outline-none" />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <button type="button" onClick={onClose} className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl">İptal</button>
            <button type="submit" className="px-6 py-2 bg-brand-purple text-white text-xs font-bold rounded-xl hover:bg-brand-purple/90 shadow-md">Görüşmeyi Kaydet</button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ==========================================
// 3. ADD APPOINTMENT MODAL
// ==========================================
export const AddAppointmentModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  lead: Lead | null;
  onSuccess: () => void;
}> = ({ isOpen, onClose, lead, onSuccess }) => {
  const [appointmentType, setAppointmentType] = useState<AppointmentType>('Fixoku Ölçüm');
  const [appointmentDate, setAppointmentDate] = useState(new Date().toISOString().split('T')[0]);
  const [appointmentTime, setAppointmentTime] = useState('15:00');
  const [location, setLocation] = useState('Online Zoom');
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState<AppointmentStatus>('Planlandı');

  if (!isOpen || !lead) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    LeadCrmService.addAppointment(lead.id, {
      appointmentType,
      appointmentDate,
      appointmentTime,
      location,
      notes,
      status
    });
    onSuccess();
    onClose();
  };

  const apptTypes: AppointmentType[] = [
    'Tanışma Görüşmesi', 'Fixoku Ölçüm', 'Öğrenci Koçluğu Görüşmesi',
    'Veli Görüşmesi', 'Online Görüşme', 'Yüz Yüze Görüşme',
    'Program Tanıtımı', 'Kayıt Görüşmesi', 'Diğer'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100">
        <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 text-brand-orange flex items-center justify-center font-bold">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Randevu Oluştur</h3>
              <p className="text-xs text-slate-500 font-medium">{lead.studentFirstName} {lead.studentLastName}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100"><X className="w-5 h-5" /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Randevu Türü *</label>
            <select value={appointmentType} onChange={e => setAppointmentType(e.target.value as AppointmentType)} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium outline-none bg-white">
              {apptTypes.map(a => <option key={a} value={a}>{a}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Tarih</label>
              <input type="date" value={appointmentDate} onChange={e => setAppointmentDate(e.target.value)} className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-medium outline-none" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Saat</label>
              <input type="time" value={appointmentTime} onChange={e => setAppointmentTime(e.target.value)} className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-medium outline-none" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Randevu Yeri / Platform</label>
            <input type="text" value={location} onChange={e => setLocation(e.target.value)} placeholder="Online Zoom / Merkez Ofis vb." className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium outline-none" />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Randevu Durumu</label>
            <select value={status} onChange={e => setStatus(e.target.value as AppointmentStatus)} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium outline-none bg-white">
              <option value="Planlandı">Planlandı</option>
              <option value="Onaylandı">Onaylandı</option>
              <option value="Geldi">Geldi</option>
              <option value="Gelmedi">Gelmedi</option>
              <option value="Ertelendi">Ertelendi</option>
              <option value="İptal">İptal</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Notlar</label>
            <textarea rows={2} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Ölçüm materyalleri hazırlandı..." className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-medium outline-none" />
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <button type="button" onClick={onClose} className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl">İptal</button>
            <button type="submit" className="px-5 py-2 bg-brand-orange text-white text-xs font-bold rounded-xl hover:bg-brand-orange/90 shadow-md">Randevuyu Kaydet</button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ==========================================
// 4. ADD OFFER MODAL
// ==========================================
export const AddOfferModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  lead: Lead | null;
  onSuccess: () => void;
}> = ({ isOpen, onClose, lead, onSuccess }) => {
  const [program, setProgram] = useState(lead?.interestedPrograms[0] || 'Fixoku Hızlı Okuma ve Anlama');
  const [regularPrice, setRegularPrice] = useState<number>(4500);
  const [discountType, setDiscountType] = useState<DiscountType>('İndirim Yok');
  const [discountRate, setDiscountRate] = useState<number>(0);
  const [discountAmount, setDiscountAmount] = useState<number>(0);
  const [paymentOption, setPaymentOption] = useState<OfferPaymentOption>('Kredi Kartı');
  const [validUntil, setValidUntil] = useState(new Date(Date.now() + 10 * 86400000).toISOString().split('T')[0]);
  const [status, setStatus] = useState<OfferStatus>('Gönderildi');
  const [notes, setNotes] = useState('');

  if (!isOpen || !lead) return null;

  // Calculate final price dynamically
  let finalPrice = regularPrice;
  if (discountType === 'Yüzde İndirim' || discountType === 'Kampanya' || discountType === 'Referans İndirimi') {
    finalPrice = Math.round(regularPrice - (regularPrice * discountRate) / 100);
  } else if (discountType === 'Sabit Tutar İndirimi') {
    finalPrice = Math.max(0, regularPrice - discountAmount);
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    LeadCrmService.addOffer(lead.id, {
      offerDate: new Date().toISOString().split('T')[0],
      program,
      regularPrice,
      discountType,
      discountRate: discountRate || undefined,
      discountAmount: discountAmount || undefined,
      finalPrice,
      paymentOption,
      validUntil,
      notes,
      status
    });
    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <DollarSign className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Teklif / Fiyat Kaydı</h3>
              <p className="text-xs text-slate-500 font-medium">{lead.studentFirstName} {lead.studentLastName}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100"><X className="w-5 h-5" /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Teklif Verilen Program *</label>
            <input type="text" value={program} onChange={e => setProgram(e.target.value)} placeholder="Örn: LGS + Fixoku Yıllık Paket" className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold outline-none" required />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Normal Liste Fiyatı (₺)</label>
              <input type="number" value={regularPrice} onChange={e => setRegularPrice(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold outline-none" required />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">İndirim Türü</label>
              <select value={discountType} onChange={e => setDiscountType(e.target.value as DiscountType)} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium outline-none bg-white">
                <option value="İndirim Yok">İndirim Yok</option>
                <option value="Yüzde İndirim">Yüzde İndirim (%)</option>
                <option value="Sabit Tutar İndirimi">Sabit Tutar İndirimi (₺)</option>
                <option value="Kampanya">Kampanya İndirimi</option>
                <option value="Referans İndirimi">Referans İndirimi</option>
                <option value="Diğer">Diğer</option>
              </select>
            </div>
          </div>

          {discountType !== 'İndirim Yok' && (
            <div className="grid grid-cols-2 gap-3 p-3 bg-amber-50/60 rounded-xl border border-amber-200">
              {discountType.includes('Yüzde') || discountType === 'Kampanya' || discountType === 'Referans İndirimi' ? (
                <div>
                  <label className="block text-xs font-bold text-amber-950 mb-1">İndirim Oranı (%)</label>
                  <input type="number" value={discountRate} onChange={e => setDiscountRate(Number(e.target.value))} placeholder="Örn: 15" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold outline-none" />
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-bold text-amber-950 mb-1">İndirim Tutarı (₺)</label>
                  <input type="number" value={discountAmount} onChange={e => setDiscountAmount(Number(e.target.value))} placeholder="Örn: 1000" className="w-full px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold outline-none" />
                </div>
              )}
              <div className="flex flex-col justify-center">
                <span className="text-[11px] text-slate-500 font-medium">Uygulanan İndirim:</span>
                <span className="text-xs font-black text-rose-600">{(regularPrice - finalPrice).toLocaleString('tr-TR')} ₺</span>
              </div>
            </div>
          )}

          <div className="p-3.5 bg-emerald-50 rounded-2xl border border-emerald-200 flex justify-between items-center">
            <div>
              <span className="text-xs text-emerald-800 font-medium block">Son Teklif Fiyatı:</span>
              <span className="text-xl font-black text-emerald-950">{finalPrice.toLocaleString('tr-TR')} ₺</span>
            </div>
            <div className="text-right">
              <span className="text-[11px] text-emerald-700 font-medium block">Ödeme Seçeneği:</span>
              <span className="text-xs font-bold text-emerald-900">{paymentOption}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Ödeme Seçeneği</label>
              <select value={paymentOption} onChange={e => setPaymentOption(e.target.value as OfferPaymentOption)} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium outline-none bg-white">
                <option value="Peşin">Peşin</option>
                <option value="Kredi Kartı">Kredi Kartı</option>
                <option value="Taksit">Taksit</option>
                <option value="Havale / EFT">Havale / EFT</option>
                <option value="Nakit">Nakit</option>
                <option value="Diğer">Diğer</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Teklif Durumu</label>
              <select value={status} onChange={e => setStatus(e.target.value as OfferStatus)} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium outline-none bg-white">
                <option value="Hazırlanıyor">Hazırlanıyor</option>
                <option value="Gönderildi">Gönderildi</option>
                <option value="İnceleniyor">İnceleniyor</option>
                <option value="Kabul Edildi">Kabul Edildi</option>
                <option value="Reddedildi">Reddedildi</option>
                <option value="Süresi Doldu">Süresi Doldu</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Son Geçerlilik Tarihi</label>
              <input type="date" value={validUntil} onChange={e => setValidUntil(e.target.value)} className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-medium outline-none" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Teklif Notu</label>
              <input type="text" value={notes} onChange={e => setNotes(e.target.value)} placeholder="Taksit detayları vb." className="w-full px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-medium outline-none" />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <button type="button" onClick={onClose} className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl">İptal</button>
            <button type="submit" className="px-6 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl hover:bg-emerald-700 shadow-md">Teklifi Kaydet</button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ==========================================
// 5. ADD NOTE MODAL
// ==========================================
export const AddNoteModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  lead: Lead | null;
  onSuccess: () => void;
}> = ({ isOpen, onClose, lead, onSuccess }) => {
  const [noteType, setNoteType] = useState<NoteType>('Genel Not');
  const [content, setContent] = useState('');
  const [isImportant, setIsImportant] = useState(false);

  if (!isOpen || !lead) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    LeadCrmService.addNote(lead.id, {
      noteType,
      content: content.trim(),
      isImportant
    });
    onSuccess();
    onClose();
  };

  const noteTypes: NoteType[] = [
    'Genel Not', 'Telefon Görüşmesi', 'WhatsApp', 'Veli Notu',
    'Öğrenci Notu', 'Satış Notu', 'Fiyat Notu', 'Takip Notu', 'Önemli Not'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100">
        <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Not Ekle</h3>
              <p className="text-xs text-slate-500 font-medium">{lead.studentFirstName} {lead.studentLastName}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100"><X className="w-5 h-5" /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Not Türü</label>
            <select value={noteType} onChange={e => setNoteType(e.target.value as NoteType)} className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium outline-none bg-white">
              {noteTypes.map(nt => <option key={nt} value={nt}>{nt}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Not İçeriği *</label>
            <textarea rows={4} value={content} onChange={e => setContent(e.target.value)} placeholder="Aday veya veli hakkında önemli bilgi, ilgi alanları..." className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-medium outline-none" required />
          </div>

          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input type="checkbox" checked={isImportant} onChange={e => setIsImportant(e.target.checked)} className="rounded text-brand-purple focus:ring-brand-purple w-4 h-4" />
            <span className="text-xs font-bold text-slate-800">Bu notu Önemli olarak sabitle (Sayfa üstünde göster)</span>
          </label>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <button type="button" onClick={onClose} className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl">İptal</button>
            <button type="submit" className="px-5 py-2 bg-brand-purple text-white text-xs font-bold rounded-xl hover:bg-brand-purple/90 shadow-md">Notu Kaydet</button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ==========================================
// 6. REGISTRATION RESULT MODAL
// ==========================================
export const RegistrationResultModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  lead: Lead | null;
  onSuccess: () => void;
}> = ({ isOpen, onClose, lead, onSuccess }) => {
  const [registrationStatus, setRegistrationStatus] = useState<RegistrationStatus>(
    lead?.registrationResult?.registrationStatus || 'Kayıt Oldu'
  );
  const [registrationDate, setRegistrationDate] = useState(
    lead?.registrationResult?.registrationDate || new Date().toISOString().split('T')[0]
  );
  const [registeredProgram, setRegisteredProgram] = useState(
    lead?.registrationResult?.registeredProgram || lead?.interestedPrograms[0] || 'Fixoku & Koçluk Programı'
  );
  const [tuitionFee, setTuitionFee] = useState<number>(lead?.registrationResult?.tuitionFee || 5000);
  const [paymentStatus, setPaymentStatus] = useState<PaymentStatusType>(
    lead?.registrationResult?.paymentStatus || 'Kapora Alındı'
  );
  const [unregisteredReason, setUnregisteredReason] = useState<UnregisteredReason>(
    lead?.registrationResult?.unregisteredReason || 'Fiyat Yüksek Bulundu'
  );
  const [unregisteredReasonDetail, setUnregisteredReasonDetail] = useState(
    lead?.registrationResult?.unregisteredReasonDetail || ''
  );

  if (!isOpen || !lead) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    LeadCrmService.updateRegistrationResult(lead.id, {
      registrationStatus,
      registrationDate: registrationStatus === 'Kayıt Oldu' ? registrationDate : undefined,
      registeredProgram: registrationStatus === 'Kayıt Oldu' ? registeredProgram : undefined,
      tuitionFee: registrationStatus === 'Kayıt Oldu' ? tuitionFee : undefined,
      paymentStatus: registrationStatus === 'Kayıt Oldu' ? paymentStatus : undefined,
      unregisteredReason: registrationStatus === 'Kayıt Olmadı' ? unregisteredReason : undefined,
      unregisteredReasonDetail: registrationStatus === 'Kayıt Olmadı' ? unregisteredReasonDetail : undefined
    });
    onSuccess();
    onClose();
  };

  const unregisteredReasons: UnregisteredReason[] = [
    'Fiyat Yüksek Bulundu', 'Zaman Uymadı', 'Program Uygun Bulunmadı',
    'Başka Kurum Tercih Edildi', 'Öğrenci İstemedi', 'Veli İstemedi',
    'Ulaşılamadı', 'Daha Sonra Düşünüyor', 'Şehir / Ulaşım',
    'Online Eğitim İstemedi', 'Program Ertelendi', 'Sebep Belirtilmedi', 'Diğer'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-brand-purple/10 text-brand-purple flex items-center justify-center font-bold">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Kayıt Sonucu Belirle</h3>
              <p className="text-xs text-slate-500 font-medium">{lead.studentFirstName} {lead.studentLastName}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100"><X className="w-5 h-5" /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Kayıt Durumu *</label>
            <div className="grid grid-cols-3 gap-2">
              {(['Kayıt Oldu', 'Kayıt Olmadı', 'Karar Bekliyor'] as RegistrationStatus[]).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setRegistrationStatus(st)}
                  className={`py-2.5 px-2 rounded-xl text-xs font-black transition-all ${
                    registrationStatus === st
                      ? st === 'Kayıt Oldu' ? 'bg-emerald-600 text-white shadow-md' : st === 'Kayıt Olmadı' ? 'bg-red-600 text-white shadow-md' : 'bg-amber-500 text-white shadow-md'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {registrationStatus === 'Kayıt Oldu' && (
            <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-3">
              <div>
                <label className="block text-xs font-bold text-emerald-950 mb-1">Kayıt Olunan Program *</label>
                <input type="text" value={registeredProgram} onChange={e => setRegisteredProgram(e.target.value)} className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold outline-none" required />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-emerald-950 mb-1">Kayıt Tarihi</label>
                  <input type="date" value={registrationDate} onChange={e => setRegistrationDate(e.target.value)} className="w-full px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-medium outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-emerald-950 mb-1">Kayıt Ücreti (₺)</label>
                  <input type="number" value={tuitionFee} onChange={e => setTuitionFee(Number(e.target.value))} className="w-full px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold outline-none" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-emerald-950 mb-1">Ödeme Durumu</label>
                <select value={paymentStatus} onChange={e => setPaymentStatus(e.target.value as PaymentStatusType)} className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold outline-none">
                  <option value="Ödenmedi">Ödenmedi</option>
                  <option value="Kapora Alındı">Kapora Alındı</option>
                  <option value="Kısmi Ödeme">Kısmi Ödeme</option>
                  <option value="Tam Ödendi">Tam Ödendi</option>
                </select>
              </div>
            </div>
          )}

          {registrationStatus === 'Kayıt Olmadı' && (
            <div className="p-4 rounded-2xl bg-red-50/70 border border-red-200 space-y-3">
              <div>
                <label className="block text-xs font-bold text-red-950 mb-1">Kayıt Olmama Nedeni *</label>
                <select value={unregisteredReason} onChange={e => setUnregisteredReason(e.target.value as UnregisteredReason)} className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-bold outline-none">
                  {unregisteredReasons.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-red-950 mb-1">Detaylı Açıklama</label>
                <textarea rows={2} value={unregisteredReasonDetail} onChange={e => setUnregisteredReasonDetail(e.target.value)} placeholder="Neden kaydolmadı, ne zaman tekrar aranabilir?" className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium outline-none" />
              </div>
            </div>
          )}

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <button type="button" onClick={onClose} className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl">İptal</button>
            <button type="submit" className="px-6 py-2 bg-brand-purple text-white text-xs font-bold rounded-xl hover:bg-brand-purple/90 shadow-md">Sonucu Kaydet</button>
          </div>
        </form>
      </div>
    </div>
  );
};
