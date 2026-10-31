import React, { useState } from 'react';
import { X, Sparkles, AlertCircle, Phone, User, Check, ArrowRight } from 'lucide-react';
import { ClassLevel, InterestedProgram, LeadSource } from '../../types/leadCrmTypes';
import { LeadCrmService } from '../../services/leadCrmService';

interface QuickLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (leadId: string) => void;
  onViewExistingLead?: (leadId: string) => void;
}

export const QuickLeadModal: React.FC<QuickLeadModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  onViewExistingLead
}) => {
  const [studentFirstName, setStudentFirstName] = useState('');
  const [studentLastName, setStudentLastName] = useState('');
  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [classLevel, setClassLevel] = useState<ClassLevel>('8. Sınıf');
  const [interestedProgram, setInterestedProgram] = useState<InterestedProgram>('Fixoku Hızlı Okuma ve Anlama');
  const [leadSource, setLeadSource] = useState<LeadSource>('Instagram');
  const [initialNote, setInitialNote] = useState('');
  const [nextCallDate, setNextCallDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [duplicateWarning, setDuplicateWarning] = useState<string | null>(null);
  const [duplicateLeadId, setDuplicateLeadId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handlePhoneChange = (val: string) => {
    setPhone(val);
    if (val.length >= 8) {
      const dup = LeadCrmService.checkDuplicatePhone(val);
      if (dup) {
        setDuplicateWarning(`Bu telefon numarası (${val}) ile zaten bir kayıt mevcut: ${dup.studentFirstName} ${dup.studentLastName} (${dup.parentName || 'Veli'})`);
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentFirstName.trim() || !phone.trim()) {
      alert('Lütfen öğrenci adı ve iletişim telefon numarasını doldurunuz.');
      return;
    }

    try {
      const created = LeadCrmService.createLead({
        studentFirstName: studentFirstName.trim(),
        studentLastName: studentLastName.trim(),
        classLevel,
        parentName: parentName.trim() || 'Veli',
        parentRelation: 'Anne',
        parentPhone: phone.trim(),
        whatsappPhone: phone.trim(),
        preferredContactChannel: 'WhatsApp',
        interestedPrograms: [interestedProgram],
        studentNeeds: ['Paragraf sorularında süre sorunu', 'Dikkat eksikliği / odaklanma sorunu'],
        leadSource,
        initialContactDate: new Date().toISOString().split('T')[0],
        initialContactTime: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
        initialContactChannel: 'WhatsApp',
        initialContactInitiator: 'Aday Aradı',
        leadStatus: 'Yeni Aday',
        leadTemperature: 'Sıcak',
        firstCallDate: new Date().toISOString().split('T')[0],
        nextCallDate: nextCallDate || undefined,
        lastCallResult: 'Ulaşıldı',
        lastCallNote: initialNote || 'Hızlı kayıt ile eklendi.',
        nextActionType: 'Tekrar Ara',
        nextActionDate: nextCallDate || undefined
      });

      if (initialNote.trim()) {
        LeadCrmService.addNote(created.id, {
          noteType: 'Genel Not',
          content: initialNote.trim(),
          isImportant: false
        });
      }

      onSuccess(created.id);
      onClose();
    } catch (err: any) {
      alert('Kayıt sırasında hata oluştu: ' + err.message);
    }
  };

  const classOptions: ClassLevel[] = [
    '4. Sınıf', '5. Sınıf', '6. Sınıf', '7. Sınıf', '8. Sınıf',
    '9. Sınıf', '10. Sınıf', '11. Sınıf', '12. Sınıf', 'Mezun', 'Üniversite', 'Yetişkin', 'Diğer'
  ];

  const programOptions: InterestedProgram[] = [
    'Fixoku Hızlı Okuma ve Anlama',
    'Fixoku Sınav Programı',
    'Öğrenci Koçluğu',
    'LGS Koçluğu',
    'TYT Koçluğu',
    'AYT Koçluğu',
    'TYT + AYT Koçluğu',
    'Zaman Yönetimi',
    'Dikkat ve Odaklanma',
    'Kariyer Danışmanlığı',
    'Yurtdışı Eğitim Danışmanlığı',
    'Portfolyo Hazırlığı'
  ];

  const sourceOptions: LeadSource[] = [
    'Instagram', 'Facebook', 'Google', 'Web Sitesi', 'WhatsApp',
    'Arkadaş Tavsiyesi', 'Öğrenci Tavsiyesi', 'Veli Tavsiyesi',
    'Okul', 'Öğretmen', 'Fixoku Merkezi', 'Kişisel Çevre', 'Diğer'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-brand-yellow/20 text-brand-purple flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5 text-brand-orange" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">Hızlı Aday Ekle</h3>
              <p className="text-xs text-slate-500 font-medium">1 dakikada telefon / mesaj adayını sisteme kaydedin</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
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

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Öğrenci Adı *</label>
              <input
                type="text"
                required
                value={studentFirstName}
                onChange={(e) => setStudentFirstName(e.target.value)}
                placeholder="Örn: Zeynep"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Öğrenci Soyadı</label>
              <input
                type="text"
                value={studentLastName}
                onChange={(e) => setStudentLastName(e.target.value)}
                placeholder="Örn: Yılmaz"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Veli Adı Soyadı</label>
              <input
                type="text"
                value={parentName}
                onChange={(e) => setParentName(e.target.value)}
                placeholder="Örn: Ayşe Yılmaz"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">İletişim Telefonu *</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => handlePhoneChange(e.target.value)}
                placeholder="05XX XXX XX XX"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Sınıf</label>
              <select
                value={classLevel}
                onChange={(e) => setClassLevel(e.target.value as ClassLevel)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none bg-white"
              >
                {classOptions.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Bizi Nereden Buldu?</label>
              <select
                value={leadSource}
                onChange={(e) => setLeadSource(e.target.value as LeadSource)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none bg-white"
              >
                {sourceOptions.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">İlgilendiği Program</label>
            <select
              value={interestedProgram}
              onChange={(e) => setInterestedProgram(e.target.value as InterestedProgram)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none bg-white"
            >
              {programOptions.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">İlk Görüşme / Talep Notu</label>
            <textarea
              rows={2}
              value={initialNote}
              onChange={(e) => setInitialNote(e.target.value)}
              placeholder="Öğrencinin zorlandığı alanlar, sınav hedefleri veya arama konusu..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Sonraki Takip / Arama Tarihi</label>
            <input
              type="date"
              value={nextCallDate}
              onChange={(e) => setNextCallDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-medium focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none bg-white"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
            >
              Vazgeç
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-brand-purple text-white text-xs font-bold rounded-xl hover:bg-brand-purple/90 transition-all shadow-md flex items-center gap-2"
            >
              <Check className="w-4 h-4" />
              <span>Hızlı Kaydet</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
