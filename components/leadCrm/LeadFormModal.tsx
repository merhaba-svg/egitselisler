import React, { useState, useEffect } from 'react';
import { 
  X, Save, AlertCircle, Phone, User, Check, ArrowRight, 
  BookOpen, Sparkles, Target, Compass, MessageCircle, Calendar,
  Clock, Shield, Plus, Minus
} from 'lucide-react';
import { 
  Lead,
  ClassLevel, 
  ParentRelation, 
  PreferredContactChannel, 
  InterestedProgram, 
  StudentNeed, 
  LeadSource, 
  InitialContactInitiator, 
  LeadStatus, 
  LeadTemperature, 
  CallResult 
} from '../../types/leadCrmTypes';
import { LeadCrmService } from '../../services/leadCrmService';

interface LeadFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (leadId: string, actionType?: 'view' | 'meeting' | 'followup') => void;
  leadToEdit?: Lead | null;
  onViewExistingLead?: (leadId: string) => void;
}

export const LeadFormModal: React.FC<LeadFormModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  leadToEdit,
  onViewExistingLead
}) => {
  // Student Info
  const [studentFirstName, setStudentFirstName] = useState('');
  const [studentLastName, setStudentLastName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [age, setAge] = useState<number | undefined>(undefined);
  const [classLevel, setClassLevel] = useState<ClassLevel>('8. Sınıf');
  const [school, setSchool] = useState('');
  const [city, setCity] = useState('');
  const [district, setDistrict] = useState('');
  const [studentPhone, setStudentPhone] = useState('');
  const [studentEmail, setStudentEmail] = useState('');

  // Parent Info
  const [parentName, setParentName] = useState('');
  const [parentRelation, setParentRelation] = useState<ParentRelation>('Anne');
  const [parentPhone, setParentPhone] = useState('');
  const [whatsappPhone, setWhatsappPhone] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [preferredContactChannel, setPreferredContactChannel] = useState<PreferredContactChannel>('WhatsApp');

  // Programs & Needs (Multi-select)
  const [interestedPrograms, setInterestedPrograms] = useState<InterestedProgram[]>(['Fixoku Hızlı Okuma ve Anlama']);
  const [interestedProgramsOther, setInterestedProgramsOther] = useState('');
  const [studentNeeds, setStudentNeeds] = useState<StudentNeed[]>(['Paragraf sorularında süre sorunu']);
  const [studentNeedsOther, setStudentNeedsOther] = useState('');

  // Lead Source
  const [leadSource, setLeadSource] = useState<LeadSource>('Instagram');
  const [leadSourceOther, setLeadSourceOther] = useState('');
  const [referenceName, setReferenceName] = useState('');

  // Initial Contact
  const [initialContactDate, setInitialContactDate] = useState(new Date().toISOString().split('T')[0]);
  const [initialContactTime, setInitialContactTime] = useState(new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }));
  const [initialContactChannel, setInitialContactChannel] = useState<PreferredContactChannel | 'Web Sitesi Formu' | 'Referans' | 'Diğer'>('WhatsApp');
  const [initialContactInitiator, setInitialContactInitiator] = useState<InitialContactInitiator>('Veli Aradı');

  // Call & Follow-up
  const [lastCallResult, setLastCallResult] = useState<CallResult>('Ulaşıldı');
  const [lastCallNote, setLastCallNote] = useState('');
  const [nextCallDate, setNextCallDate] = useState(new Date().toISOString().split('T')[0]);
  const [nextCallTime, setNextCallTime] = useState('14:00');

  // Status & Temperature
  const [leadStatus, setLeadStatus] = useState<LeadStatus>('Yeni Aday');
  const [leadTemperature, setLeadTemperature] = useState<LeadTemperature>('Sıcak');

  // Duplicate Check
  const [duplicateWarning, setDuplicateWarning] = useState<string | null>(null);
  const [duplicateLeadId, setDuplicateLeadId] = useState<string | null>(null);

  useEffect(() => {
    if (leadToEdit) {
      setStudentFirstName(leadToEdit.studentFirstName || '');
      setStudentLastName(leadToEdit.studentLastName || '');
      setBirthDate(leadToEdit.birthDate || '');
      setAge(leadToEdit.age);
      setClassLevel(leadToEdit.classLevel || '8. Sınıf');
      setSchool(leadToEdit.school || '');
      setCity(leadToEdit.city || '');
      setDistrict(leadToEdit.district || '');
      setStudentPhone(leadToEdit.studentPhone || '');
      setStudentEmail(leadToEdit.studentEmail || '');

      setParentName(leadToEdit.parentName || '');
      setParentRelation(leadToEdit.parentRelation || 'Anne');
      setParentPhone(leadToEdit.parentPhone || '');
      setWhatsappPhone(leadToEdit.whatsappPhone || '');
      setParentEmail(leadToEdit.parentEmail || '');
      setPreferredContactChannel(leadToEdit.preferredContactChannel || 'WhatsApp');

      setInterestedPrograms(leadToEdit.interestedPrograms || ['Fixoku Hızlı Okuma ve Anlama']);
      setInterestedProgramsOther(leadToEdit.interestedProgramsOther || '');
      setStudentNeeds(leadToEdit.studentNeeds || []);
      setStudentNeedsOther(leadToEdit.studentNeedsOther || '');

      setLeadSource(leadToEdit.leadSource || 'Instagram');
      setLeadSourceOther(leadToEdit.leadSourceOther || '');
      setReferenceName(leadToEdit.referenceName || '');

      setInitialContactDate(leadToEdit.initialContactDate || new Date().toISOString().split('T')[0]);
      setInitialContactTime(leadToEdit.initialContactTime || '12:00');
      setInitialContactChannel(leadToEdit.initialContactChannel || 'WhatsApp');
      setInitialContactInitiator(leadToEdit.initialContactInitiator || 'Aday Aradı');

      setLastCallResult(leadToEdit.lastCallResult || 'Ulaşıldı');
      setLastCallNote(leadToEdit.lastCallNote || '');
      setNextCallDate(leadToEdit.nextCallDate || '');
      setNextCallTime(leadToEdit.nextCallTime || '');

      setLeadStatus(leadToEdit.leadStatus || 'Yeni Aday');
      setLeadTemperature(leadToEdit.leadTemperature || 'Sıcak');
    } else {
      // Reset form
      setStudentFirstName('');
      setStudentLastName('');
      setBirthDate('');
      setAge(undefined);
      setClassLevel('8. Sınıf');
      setSchool('');
      setCity('');
      setDistrict('');
      setStudentPhone('');
      setStudentEmail('');
      setParentName('');
      setParentRelation('Anne');
      setParentPhone('');
      setWhatsappPhone('');
      setParentEmail('');
      setPreferredContactChannel('WhatsApp');
      setInterestedPrograms(['Fixoku Hızlı Okuma ve Anlama']);
      setInterestedProgramsOther('');
      setStudentNeeds(['Paragraf sorularında süre sorunu']);
      setStudentNeedsOther('');
      setLeadSource('Instagram');
      setLeadSourceOther('');
      setReferenceName('');
      setInitialContactDate(new Date().toISOString().split('T')[0]);
      setInitialContactTime(new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }));
      setInitialContactChannel('WhatsApp');
      setInitialContactInitiator('Veli Aradı');
      setLastCallResult('Ulaşıldı');
      setLastCallNote('');
      setNextCallDate(new Date().toISOString().split('T')[0]);
      setNextCallTime('14:00');
      setLeadStatus('Yeni Aday');
      setLeadTemperature('Sıcak');
    }
  }, [leadToEdit, isOpen]);

  if (!isOpen) return null;

  const handlePhoneCheck = (phoneVal: string) => {
    setParentPhone(phoneVal);
    if (!whatsappPhone) setWhatsappPhone(phoneVal);
    if (phoneVal.length >= 8) {
      const dup = LeadCrmService.checkDuplicatePhone(phoneVal, leadToEdit?.id);
      if (dup) {
        setDuplicateWarning(`Bu telefon numarası (${phoneVal}) ile sistemde zaten bir kayıt var: ${dup.studentFirstName} ${dup.studentLastName} (${dup.parentName || 'Veli'})`);
        setDuplicateLeadId(dup.id);
      } else {
        setDuplicateWarning(null);
        setDuplicateLeadId(null);
      }
    } else {
      setDuplicateWarning(null);
      setDuplicateLeadId(null);
    }
  };

  const toggleProgram = (prog: InterestedProgram) => {
    if (interestedPrograms.includes(prog)) {
      if (interestedPrograms.length > 1) {
        setInterestedPrograms(interestedPrograms.filter(p => p !== prog));
      }
    } else {
      setInterestedPrograms([...interestedPrograms, prog]);
    }
  };

  const toggleNeed = (need: StudentNeed) => {
    if (studentNeeds.includes(need)) {
      setStudentNeeds(studentNeeds.filter(n => n !== need));
    } else {
      setStudentNeeds([...studentNeeds, need]);
    }
  };

  const handleSubmit = (actionType?: 'view' | 'meeting' | 'followup') => {
    if (!studentFirstName.trim() || !parentPhone.trim()) {
      alert('Lütfen öğrenci adını ve iletişim telefon numarasını doldurunuz.');
      return;
    }

    try {
      if (leadToEdit) {
        LeadCrmService.updateLead(leadToEdit.id, {
          studentFirstName: studentFirstName.trim(),
          studentLastName: studentLastName.trim(),
          birthDate: birthDate || undefined,
          age: age || undefined,
          classLevel,
          school: school.trim() || undefined,
          city: city.trim() || undefined,
          district: district.trim() || undefined,
          studentPhone: studentPhone.trim() || undefined,
          studentEmail: studentEmail.trim() || undefined,

          parentName: parentName.trim() || 'Veli',
          parentRelation,
          parentPhone: parentPhone.trim(),
          whatsappPhone: whatsappPhone.trim() || undefined,
          parentEmail: parentEmail.trim() || undefined,
          preferredContactChannel,

          interestedPrograms,
          interestedProgramsOther: interestedProgramsOther.trim() || undefined,
          studentNeeds,
          studentNeedsOther: studentNeedsOther.trim() || undefined,

          leadSource,
          leadSourceOther: leadSourceOther.trim() || undefined,
          referenceName: referenceName.trim() || undefined,

          initialContactDate,
          initialContactTime,
          initialContactChannel,
          initialContactInitiator,

          leadStatus,
          leadTemperature,

          nextCallDate: nextCallDate || undefined,
          nextCallTime: nextCallTime || undefined,
          lastCallResult,
          lastCallNote: lastCallNote || undefined
        });
        onSuccess(leadToEdit.id, actionType);
      } else {
        const created = LeadCrmService.createLead({
          studentFirstName: studentFirstName.trim(),
          studentLastName: studentLastName.trim(),
          birthDate: birthDate || undefined,
          age: age || undefined,
          classLevel,
          school: school.trim() || undefined,
          city: city.trim() || undefined,
          district: district.trim() || undefined,
          studentPhone: studentPhone.trim() || undefined,
          studentEmail: studentEmail.trim() || undefined,

          parentName: parentName.trim() || 'Veli',
          parentRelation,
          parentPhone: parentPhone.trim(),
          whatsappPhone: whatsappPhone.trim() || undefined,
          parentEmail: parentEmail.trim() || undefined,
          preferredContactChannel,

          interestedPrograms,
          interestedProgramsOther: interestedProgramsOther.trim() || undefined,
          studentNeeds,
          studentNeedsOther: studentNeedsOther.trim() || undefined,

          leadSource,
          leadSourceOther: leadSourceOther.trim() || undefined,
          referenceName: referenceName.trim() || undefined,

          initialContactDate,
          initialContactTime,
          initialContactChannel,
          initialContactInitiator,

          leadStatus,
          leadTemperature,

          firstCallDate: initialContactDate,
          lastCallDate: initialContactDate,
          nextCallDate: nextCallDate || undefined,
          nextCallTime: nextCallTime || undefined,
          lastCallResult,
          lastCallNote: lastCallNote || 'Aday girişi yapıldı.',
          nextActionType: 'Tekrar Ara',
          nextActionDate: nextCallDate || undefined,
          nextActionTime: nextCallTime || undefined
        });
        onSuccess(created.id, actionType);
      }
      onClose();
    } catch (err: any) {
      alert('İşlem sırasında hata: ' + err.message);
    }
  };

  // Option sets
  const classLevels: ClassLevel[] = [
    '4. Sınıf', '5. Sınıf', '6. Sınıf', '7. Sınıf', '8. Sınıf',
    '9. Sınıf', '10. Sınıf', '11. Sınıf', '12. Sınıf', 'Mezun', 'Üniversite', 'Yetişkin', 'Diğer'
  ];

  const parentRelations: ParentRelation[] = [
    'Anne', 'Baba', 'Öğrenci Kendisi', 'Kardeş', 'Diğer'
  ];

  const contactChannels: PreferredContactChannel[] = [
    'Telefon', 'WhatsApp', 'E-posta', 'Instagram', 'Yüz Yüze'
  ];

  const allPrograms: InterestedProgram[] = [
    'Fixoku Hızlı Okuma ve Anlama',
    'Fixoku Sınav Programı',
    'Öğrenci Koçluğu',
    'LGS Koçluğu',
    'TYT Koçluğu',
    'AYT Koçluğu',
    'TYT + AYT Koçluğu',
    'Zaman Yönetimi',
    'Dikkat ve Odaklanma',
    'Ders Çalışma Programı',
    'Motivasyon Çalışması',
    'Kariyer Danışmanlığı',
    'Üniversite / Bölüm Seçimi',
    'YKS Tercih Danışmanlığı',
    'Yurtdışı Eğitim Danışmanlığı',
    'Yurtdışı Üniversite Başvurusu',
    'Portfolyo Hazırlığı',
    'İngilizce / Dil Sınavı Hazırlığı',
    'Diğer'
  ];

  const allNeeds: StudentNeed[] = [
    'Yavaş okuma',
    'Okuduğunu anlamakta zorlanma',
    'Paragraf sorularında süre sorunu',
    'Dikkat eksikliği / odaklanma sorunu',
    'Ders çalışma düzeni yok',
    'Zaman yönetimi sorunu',
    'Ödev takibi sorunu',
    'Motivasyon düşüklüğü',
    'Sınav kaygısı',
    'Deneme sonuçları düşük',
    'Netlerde ilerleme yok',
    'Hedef belirleme sorunu',
    'Ders planlama sorunu',
    'Telefon / ekran kullanımı',
    'Üniversite bölümü konusunda kararsız',
    'Meslek seçimi konusunda kararsız',
    'Yurtdışında eğitim araştırıyor',
    'Portfolyo hazırlaması gerekiyor',
    'Akademik başarı desteği',
    'Diğer'
  ];

  const allSources: LeadSource[] = [
    'Instagram', 'Facebook', 'Google', 'Web Sitesi', 'WhatsApp',
    'Arkadaş Tavsiyesi', 'Öğrenci Tavsiyesi', 'Veli Tavsiyesi',
    'Eğitim Kurumu', 'Okul', 'Öğretmen', 'Rehberlik Servisi',
    'Broşür', 'Etkinlik / Seminer', 'Fixoku Merkezi',
    'Daha Önceki Müşteri', 'Kişisel Çevre', 'Diğer'
  ];

  const allStatuses: LeadStatus[] = [
    'Yeni Aday', 'İlk Arama Yapılacak', 'İlk Görüşme Yapıldı',
    'Bilgi Verildi', 'WhatsApp Bilgisi Gönderildi', 'Randevu Verildi',
    'Ücretsiz Ölçüm Planlandı', 'Ücretsiz Ölçüm Yapıldı', 'Program Anlatıldı',
    'Fiyat Verildi', 'Teklif Verildi', 'Karar Bekleniyor',
    'Takip Edilecek', 'Tekrar Aranacak', 'Sıcak Aday',
    'Orta Aday', 'Soğuk Aday', 'Kayıt Aşamasında',
    'Kayıt Oldu', 'Şimdilik Düşünmüyor', 'İlgilenmiyor',
    'Kayıt Olmadı', 'Ulaşılamıyor', 'Arşiv'
  ];

  const allTemperatures: LeadTemperature[] = ['Çok Sıcak', 'Sıcak', 'Orta', 'Soğuk'];

  const callResults: CallResult[] = [
    'Ulaşıldı', 'Ulaşılamadı', 'Telefonu Açmadı', 'Meşgul',
    'Sonra Aranacak', 'WhatsApp’tan Yazılacak', 'Tekrar Arama İstedi',
    'Görüşme Ayarlandı', 'İlgilenmiyor', 'Yanlış Numara', 'Diğer'
  ];

  const initiators: InitialContactInitiator[] = [
    'Biz Aradık', 'Aday Aradı', 'Veli Aradı', 'WhatsApp Mesajı Geldi',
    'Instagram Mesajı Geldi', 'Web Formu Geldi', 'Referans Üzerinden Geldi'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-md animate-fade-in">
      <div className="bg-white rounded-3xl max-w-4xl w-full p-6 sm:p-10 shadow-2xl border border-slate-100 max-h-[92vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex justify-between items-center pb-5 border-b border-slate-100 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-brand-purple/10 text-brand-purple flex items-center justify-center font-bold">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-900">
                {leadToEdit ? 'Adayı Düzenle' : 'Yeni Aday & Görüşme Kaydı'}
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Öğrenci, veli, program ve ilk görüşme bilgilerini eksiksiz tanımlayın
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Duplicate Warning */}
        {duplicateWarning && (
          <div className="mb-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-medium space-y-2">
            <div className="flex items-center gap-2 font-bold text-amber-950">
              <AlertCircle className="w-4 h-4 text-amber-600" />
              <span>Mükerrer Kayıt Uyarısı!</span>
            </div>
            <p>{duplicateWarning}</p>
            {duplicateLeadId && onViewExistingLead && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onViewExistingLead(duplicateLeadId);
                }}
                className="inline-flex items-center gap-1 text-xs font-bold text-brand-purple hover:underline mt-1"
              >
                Mevcut Kaydı Görüntüle <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        )}

        <div className="space-y-8">
          {/* SECTION 1: ÖĞRENCİ BİLGİLERİ */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4">
            <h3 className="text-sm font-black text-brand-purple uppercase tracking-wider flex items-center gap-2">
              <User className="w-4 h-4" />
              <span>1. Öğrenci Bilgileri</span>
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Öğrenci Adı *</label>
                <input
                  type="text"
                  required
                  value={studentFirstName}
                  onChange={(e) => setStudentFirstName(e.target.value)}
                  placeholder="Örn: Zeynep"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Öğrenci Soyadı</label>
                <input
                  type="text"
                  value={studentLastName}
                  onChange={(e) => setStudentLastName(e.target.value)}
                  placeholder="Örn: Kaya"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Sınıf Seviyesi *</label>
                <select
                  value={classLevel}
                  onChange={(e) => setClassLevel(e.target.value as ClassLevel)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                >
                  {classLevels.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Okul</label>
                <input
                  type="text"
                  value={school}
                  onChange={(e) => setSchool(e.target.value)}
                  placeholder="Örn: Bahçeşehir Koleji"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Şehir</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Örn: İstanbul"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">İlçe</label>
                <input
                  type="text"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  placeholder="Örn: Kadıköy"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Doğum Tarihi / Yaş</label>
                <div className="flex gap-2">
                  <input
                    type="date"
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    className="w-2/3 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium outline-none"
                  />
                  <input
                    type="number"
                    value={age || ''}
                    onChange={(e) => setAge(e.target.value ? parseInt(e.target.value) : undefined)}
                    placeholder="Yaş"
                    className="w-1/3 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Öğrenci Telefonu</label>
                <input
                  type="tel"
                  value={studentPhone}
                  onChange={(e) => setStudentPhone(e.target.value)}
                  placeholder="05XX XXX XX XX"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Öğrenci E-posta</label>
                <input
                  type="email"
                  value={studentEmail}
                  onChange={(e) => setStudentEmail(e.target.value)}
                  placeholder="ogrenci@gmail.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium outline-none"
                />
              </div>
            </div>
          </div>

          {/* SECTION 2: VELİ / İLETİŞİM BİLGİLERİ */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4">
            <h3 className="text-sm font-black text-brand-purple uppercase tracking-wider flex items-center gap-2">
              <Phone className="w-4 h-4" />
              <span>2. Veli / İletişim Bilgileri</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Veli Adı Soyadı</label>
                <input
                  type="text"
                  value={parentName}
                  onChange={(e) => setParentName(e.target.value)}
                  placeholder="Örn: Ayşe Kaya"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Yakınlık Derecesi</label>
                <select
                  value={parentRelation}
                  onChange={(e) => setParentRelation(e.target.value as ParentRelation)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium outline-none"
                >
                  {parentRelations.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Veli Telefonu *</label>
                <input
                  type="tel"
                  required
                  value={parentPhone}
                  onChange={(e) => handlePhoneCheck(e.target.value)}
                  placeholder="05XX XXX XX XX"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">WhatsApp Telefonu</label>
                <input
                  type="tel"
                  value={whatsappPhone}
                  onChange={(e) => setWhatsappPhone(e.target.value)}
                  placeholder="05XX XXX XX XX"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Veli E-posta</label>
                <input
                  type="email"
                  value={parentEmail}
                  onChange={(e) => setParentEmail(e.target.value)}
                  placeholder="veli@gmail.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Tercih Edilen Kanal</label>
                <select
                  value={preferredContactChannel}
                  onChange={(e) => setPreferredContactChannel(e.target.value as PreferredContactChannel)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium outline-none"
                >
                  {contactChannels.map(ch => <option key={ch} value={ch}>{ch}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* SECTION 3: İLGİLENDİĞİ PROGRAM (ÇOKLU SEÇİM) */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-black text-brand-purple uppercase tracking-wider flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                <span>3. İlgilendiği Program (Çoklu Seçim)</span>
              </h3>
              <span className="text-xs text-slate-500 font-medium">Birden fazla program seçebilirsiniz</span>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {allPrograms.map((prog) => {
                const isSelected = interestedPrograms.includes(prog);
                return (
                  <button
                    key={prog}
                    type="button"
                    onClick={() => toggleProgram(prog)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-brand-purple text-white shadow-md ring-2 ring-brand-purple/30'
                        : 'bg-white text-slate-700 border border-slate-200 hover:border-brand-purple/40 hover:bg-slate-100'
                    }`}
                  >
                    {isSelected ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5 text-slate-400" />}
                    <span>{prog}</span>
                  </button>
                );
              })}
            </div>

            {interestedPrograms.includes('Diğer') && (
              <div className="pt-2">
                <input
                  type="text"
                  value={interestedProgramsOther}
                  onChange={(e) => setInterestedProgramsOther(e.target.value)}
                  placeholder="Diğer ilgilenilen programı açıklayınız..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium outline-none"
                />
              </div>
            )}
          </div>

          {/* SECTION 4: ÖĞRENCİNİN İHTİYACI (ÇOKLU SEÇİM) */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-black text-brand-purple uppercase tracking-wider flex items-center gap-2">
                <Target className="w-4 h-4" />
                <span>4. Öğrencinin İhtiyacı / Yaşadığı Zorluklar (Çoklu Seçim)</span>
              </h3>
              <span className="text-xs text-slate-500 font-medium">Tanı & Analiz için işaretleyin</span>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {allNeeds.map((need) => {
                const isSelected = studentNeeds.includes(need);
                return (
                  <button
                    key={need}
                    type="button"
                    onClick={() => toggleNeed(need)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-brand-orange text-white shadow-md ring-2 ring-brand-orange/30'
                        : 'bg-white text-slate-700 border border-slate-200 hover:border-brand-orange/40 hover:bg-slate-100'
                    }`}
                  >
                    {isSelected ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5 text-slate-400" />}
                    <span>{need}</span>
                  </button>
                );
              })}
            </div>

            {studentNeeds.includes('Diğer') && (
              <div className="pt-2">
                <input
                  type="text"
                  value={studentNeedsOther}
                  onChange={(e) => setStudentNeedsOther(e.target.value)}
                  placeholder="Diğer ihtiyacı belirtiniz..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium outline-none"
                />
              </div>
            )}
          </div>

          {/* SECTION 5: GELİŞ KAYNAĞI & İLK İLETİŞİM */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4">
            <h3 className="text-sm font-black text-brand-purple uppercase tracking-wider flex items-center gap-2">
              <Compass className="w-4 h-4" />
              <span>5. Geliş Kaynağı & İlk İletişim</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Bizi Nereden Buldu? *</label>
                <select
                  value={leadSource}
                  onChange={(e) => setLeadSource(e.target.value as LeadSource)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium outline-none"
                >
                  {allSources.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Referans Adı (Varsa)</label>
                <input
                  type="text"
                  value={referenceName}
                  onChange={(e) => setReferenceName(e.target.value)}
                  placeholder="Örn: Dr. Ceyda Arslan"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">İlk İletişimi Kim Başlattı?</label>
                <select
                  value={initialContactInitiator}
                  onChange={(e) => setInitialContactInitiator(e.target.value as InitialContactInitiator)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium outline-none"
                >
                  {initiators.map(i => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">İlk İletişim Tarihi & Saati</label>
                <div className="flex gap-2">
                  <input
                    type="date"
                    value={initialContactDate}
                    onChange={(e) => setInitialContactDate(e.target.value)}
                    className="w-2/3 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium outline-none"
                  />
                  <input
                    type="time"
                    value={initialContactTime}
                    onChange={(e) => setInitialContactTime(e.target.value)}
                    className="w-1/3 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">İlk İletişim Kanalı</label>
                <select
                  value={initialContactChannel}
                  onChange={(e) => setInitialContactChannel(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium outline-none"
                >
                  <option value="Telefon">Telefon</option>
                  <option value="WhatsApp">WhatsApp</option>
                  <option value="Instagram DM">Instagram DM</option>
                  <option value="Web Sitesi Formu">Web Sitesi Formu</option>
                  <option value="E-posta">E-posta</option>
                  <option value="Yüz Yüze">Yüz Yüze</option>
                  <option value="Referans">Referans</option>
                  <option value="Diğer">Diğer</option>
                </select>
              </div>
            </div>
          </div>

          {/* SECTION 6: ARAMA / TAKİP & DURUM */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4">
            <h3 className="text-sm font-black text-brand-purple uppercase tracking-wider flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>6. Arama Takibi, CRM Durumu & Sıcaklık</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Aday Durumu *</label>
                <select
                  value={leadStatus}
                  onChange={(e) => setLeadStatus(e.target.value as LeadStatus)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-black text-brand-purple outline-none"
                >
                  {allStatuses.map(st => <option key={st} value={st}>{st}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Aday Sıcaklığı *</label>
                <select
                  value={leadTemperature}
                  onChange={(e) => setLeadTemperature(e.target.value as LeadTemperature)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-bold outline-none"
                >
                  {allTemperatures.map(tp => <option key={tp} value={tp}>{tp}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">İlk / Son Arama Sonucu</label>
                <select
                  value={lastCallResult}
                  onChange={(e) => setLastCallResult(e.target.value as CallResult)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium outline-none"
                >
                  {callResults.map(cr => <option key={cr} value={cr}>{cr}</option>)}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 mb-1">Arama & Görüşme Notu</label>
                <input
                  type="text"
                  value={lastCallNote}
                  onChange={(e) => setLastCallNote(e.target.value)}
                  placeholder="Görüşmede konuşulan detaylar, hedefler, bütçe veya öğrenci durumu..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Sonraki Arama / Takip Tarihi</label>
                <div className="flex gap-2">
                  <input
                    type="date"
                    value={nextCallDate}
                    onChange={(e) => setNextCallDate(e.target.value)}
                    className="w-2/3 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium outline-none"
                  />
                  <input
                    type="time"
                    value={nextCallTime}
                    onChange={(e) => setNextCallTime(e.target.value)}
                    className="w-1/3 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-end gap-3 pt-6 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
            >
              Vazgeç
            </button>
            
            <button
              type="button"
              onClick={() => handleSubmit('meeting')}
              className="px-5 py-3 bg-brand-yellow/30 text-amber-900 border border-brand-yellow/50 text-xs font-bold rounded-xl hover:bg-brand-yellow/50 transition-all flex items-center gap-2"
            >
              <Calendar className="w-4 h-4 text-brand-orange" />
              <span>Kaydet & Görüşme Ekle</span>
            </button>

            <button
              type="button"
              onClick={() => handleSubmit('view')}
              className="px-6 py-3 bg-brand-purple text-white text-xs font-bold rounded-xl hover:bg-brand-purple/90 transition-all shadow-lg flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>{leadToEdit ? 'Değişiklikleri Kaydet' : 'Adayı Kaydet'}</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
