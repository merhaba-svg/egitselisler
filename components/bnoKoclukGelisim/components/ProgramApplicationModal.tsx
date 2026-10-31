import React, { useState } from 'react';
import { X, CheckCircle2, Send, ShieldCheck, Sparkles, Phone, Mail, User, School } from 'lucide-react';
import { BnoProgramId, BnoProgramApplication } from '../types';
import { BNO_PROGRAMS } from '../data';
import { saveProgramApplication } from '../storage';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  defaultProgramId?: BnoProgramId;
  defaultType?: 'program_application' | 'consultation_request';
}

export const ProgramApplicationModal: React.FC<Props> = ({
  isOpen,
  onClose,
  defaultProgramId = 'bno-lise',
  defaultType = 'program_application'
}) => {
  if (!isOpen) return null;

  const [programId, setProgramId] = useState<BnoProgramId>(defaultProgramId);
  const [appType, setAppType] = useState<'program_application' | 'consultation_request'>(defaultType);
  const [studentName, setStudentName] = useState<string>('');
  const [studentGrade, setStudentGrade] = useState<string>('9. Sınıf');
  const [studentSchool, setStudentSchool] = useState<string>('');
  const [parentName, setParentName] = useState<string>('');
  const [parentPhone, setParentPhone] = useState<string>('');
  const [studentEmail, setStudentEmail] = useState<string>('');
  const [currentChallenges, setCurrentChallenges] = useState<string>('');
  
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const currentProg = BNO_PROGRAMS[programId] || BNO_PROGRAMS['bno-lise'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!studentName.trim()) {
      setErrorMessage('Lütfen öğrencinin adını ve soyadını girin.');
      return;
    }
    if (!parentPhone.trim() || parentPhone.trim().length < 10) {
      setErrorMessage('Lütfen geçerli bir veli iletişim telefon numarası girin.');
      return;
    }

    const newApplication: BnoProgramApplication = {
      id: 'app-' + Date.now(),
      programId,
      programTitle: currentProg.title,
      studentName: studentName.trim(),
      studentGrade,
      studentSchool: studentSchool.trim(),
      parentName: parentName.trim() || 'Veli',
      parentPhone: parentPhone.trim(),
      studentEmail: studentEmail.trim(),
      type: appType,
      currentChallenges: currentChallenges.trim(),
      status: 'Yeni',
      createdAt: new Date().toISOString()
    };

    saveProgramApplication(newApplication);
    setIsSubmitted(true);
  };

  const handleClose = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full border border-slate-200 shadow-2xl p-6 sm:p-8 relative my-8">
        <button
          onClick={handleClose}
          className="absolute right-5 top-5 p-2 text-slate-400 hover:text-slate-700 rounded-xl transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-black text-slate-900">
              {appType === 'consultation_request' ? 'Ön Görüşme Talebiniz Alındı!' : 'Başvurunuz Başarıyla Kaydedildi!'}
            </h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
              Sayın <strong className="text-slate-800">{parentName || studentName}</strong>, 
              <strong className="text-brand-purple"> {currentProg.shortTitle}</strong> için oluşturduğunuz kayıt BNO Koordinatörlüğümüze iletilmiştir. Uzman koçumuz en kısa sürede sizinle iletişime geçecektir.
            </p>
            <div className="pt-4">
              <button
                onClick={handleClose}
                className="px-6 py-3 bg-brand-purple hover:bg-brand-purple/90 text-white rounded-xl text-xs font-black uppercase tracking-wider transition cursor-pointer"
              >
                Kapat
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 text-brand-purple border border-purple-100 text-[11px] font-black uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5 text-brand-purple" />
                {appType === 'consultation_request' ? 'Ücretsiz Ön Görüşme Talebi' : 'Programa Kayıt & Başvuru'}
              </div>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                {currentProg.shortTitle} Başvuru Formu
              </h3>
              <p className="text-xs text-slate-500 mt-1 font-medium">
                {currentProg.subtitle} • {currentProg.targetAudience}
              </p>
            </div>

            {/* Type selector toggle */}
            <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl">
              <button
                type="button"
                onClick={() => setAppType('program_application')}
                className={`py-2 text-xs font-black uppercase tracking-wider rounded-lg transition ${
                  appType === 'program_application'
                    ? 'bg-white text-brand-purple shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Programa Başvur
              </button>
              <button
                type="button"
                onClick={() => setAppType('consultation_request')}
                className={`py-2 text-xs font-black uppercase tracking-wider rounded-lg transition ${
                  appType === 'consultation_request'
                    ? 'bg-white text-brand-purple shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Ön Görüşme Talep Et
              </button>
            </div>

            {errorMessage && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold rounded-xl">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
              {/* Program Picker */}
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Tercih Edilen Program</label>
                <select
                  value={programId}
                  onChange={(e) => setProgramId(e.target.value as BnoProgramId)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-800 outline-none focus:border-brand-purple"
                >
                  {Object.values(BNO_PROGRAMS).map(p => (
                    <option key={p.id} value={p.id}>{p.title}</option>
                  ))}
                </select>
              </div>

              {/* Student Name and Grade */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Öğrenci Adı Soyadı *</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      placeholder="Öğrencinin tam adı"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 border border-slate-300 rounded-xl outline-none focus:border-brand-purple"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Sınıf Düzeyi</label>
                  <select
                    value={studentGrade}
                    onChange={(e) => setStudentGrade(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl outline-none focus:border-brand-purple font-medium"
                  >
                    {currentProg.targetGrades.map(g => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                    <option value="Mezun">Mezun</option>
                  </select>
                </div>
              </div>

              {/* School and Parent Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Okul / Şehir</label>
                  <div className="relative">
                    <School className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      placeholder="Örn: Kadıköy Anadolu Lisesi"
                      value={studentSchool}
                      onChange={(e) => setStudentSchool(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 border border-slate-300 rounded-xl outline-none focus:border-brand-purple"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Veli Adı Soyadı</label>
                  <input
                    type="text"
                    placeholder="Veli Adı Soyadı"
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    className="w-full p-2.5 border border-slate-300 rounded-xl outline-none focus:border-brand-purple"
                  />
                </div>
              </div>

              {/* Phone and Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-700">Veli Telefon Numarası *</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="tel"
                      required
                      placeholder="05XX XXX XX XX"
                      value={parentPhone}
                      onChange={(e) => setParentPhone(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 border border-slate-300 rounded-xl outline-none focus:border-brand-purple font-medium"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-700">E-posta Adresi (İsteğe bağlı)</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="email"
                      placeholder="ornek@mail.com"
                      value={studentEmail}
                      onChange={(e) => setStudentEmail(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 border border-slate-300 rounded-xl outline-none focus:border-brand-purple"
                    />
                  </div>
                </div>
              </div>

              {/* Current Challenges / Expectations */}
              <div className="space-y-1">
                <label className="font-bold text-slate-700">
                  Öğrencinin En Çok İhtiyaç Duyduğu Alan veya Sorularınız
                </label>
                <textarea
                  rows={2}
                  placeholder="Örn: Çalışma alışkanlığı kazanamıyor, denemelerde süresi yetmiyor, bölüm kararsızlığı var..."
                  value={currentChallenges}
                  onChange={(e) => setCurrentChallenges(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-xl outline-none focus:border-brand-purple"
                />
              </div>

              <div className="pt-2 flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  Bilgileriniz KVKK kapsamında korunmaktadır.
                </div>

                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 py-3 bg-brand-purple hover:bg-brand-purple/90 text-white rounded-xl text-xs font-black uppercase tracking-wider transition shadow-md shadow-purple-900/20 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  {appType === 'consultation_request' ? 'Görüşme İste' : 'Başvuruyu Gönder'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
