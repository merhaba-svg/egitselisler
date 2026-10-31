import React, { useState } from 'react';
import { 
  PartyPopper, 
  Save, 
  Sparkles, 
  Calendar, 
  CheckCircle2, 
  Award, 
  Plane, 
  GraduationCap, 
  Building2,
  Clock
} from 'lucide-react';
import { FinalDecisionRegistrationRecord, FinalUniversityApplicationItem } from '../types';
import { ExtendedCoachingStudent } from '../../ogrenciKoclugu/types';
import { saveFinalDecisionRegistration } from '../storage';

interface FinalDecisionRegistrationViewProps {
  student: ExtendedCoachingStudent;
  initialRecord?: FinalDecisionRegistrationRecord;
  applications: FinalUniversityApplicationItem[];
  onRecordUpdated: () => void;
  showToast: (msg: string, type?: 'success' | 'error') => void;
}

export const FinalDecisionRegistrationView: React.FC<FinalDecisionRegistrationViewProps> = ({
  student,
  initialRecord,
  applications = [],
  onRecordUpdated,
  showToast
}) => {
  const activeApps = applications.filter(a => !a.deletedAt);
  const acceptances = activeApps.filter(a => a.status === 'Kabul');
  const conditionalAcceptances = activeApps.filter(a => a.status === 'Şartlı Kabul');
  const rejections = activeApps.filter(a => a.status === 'Ret');
  const waitlists = activeApps.filter(a => a.status === 'Bekleme Listesi');

  const [formData, setFormData] = useState<FinalDecisionRegistrationRecord>(() => {
    if (initialRecord) return initialRecord;
    return {
      id: `decision-${student.id}`,
      studentId: student.id,
      selectedUniversity: acceptances[0]?.universityName || 'TU Delft',
      selectedMajor: acceptances[0]?.degreeProgram || 'BSc Computer Science and Engineering',
      country: acceptances[0]?.country || 'Hollanda',
      reasonForChoice: 'Yüksek dünya sıralaması, 3 yıllık lisans olması, güçlü teknik altyapı ve mezun istihdamı.',
      finalEnrollmentDate: '2027-06-01',
      depositPaymentDate: '2027-05-15',
      visaFinalStatus: 'Onaylandı',
      accommodationFinalStatus: 'Üniversite Yurdu Onaylandı',
      orientationDate: '2027-08-25',
      flightArrivalDate: '2027-08-20',
      coachClosingNote: '10. sınıftan itibaren yürüttüğümüz disiplinli hazırlık süreci başarıyla taçlandı. Öğrencimizi tebrik ediyoruz!',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      saveFinalDecisionRegistration(formData);
      showToast('Nihai karar ve kayıt süreci başarıyla kaydedildi!', 'success');
      onRecordUpdated();
    } catch (err) {
      showToast('Kayıt başarısız.', 'error');
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <PartyPopper className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">
              17. Adım: Nihai Karar ve Kayıt Süreci
            </h3>
            <p className="text-xs font-medium text-slate-500">
              Sonuç karnesi, kabul edilen üniversiteler arasından nihai tercih, kesin kayıt, depozito ve oryantasyon takvimi.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-200 flex items-center gap-2 cursor-pointer transition-all shrink-0"
        >
          <Save className="w-4 h-4" /> Kapanış Kaydını Sakla
        </button>
      </div>

      {/* SONUÇ ÖZETİ KARNESİ (Gelen Kabuller, Şartlı, Ret, Waitlist) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-emerald-50/70 p-5 rounded-3xl border border-emerald-100 flex flex-col justify-between">
          <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800">Gelen Kabuller</span>
          <div className="text-3xl font-black text-emerald-900 mt-2">{acceptances.length}</div>
          <span className="text-[10px] text-emerald-600 mt-1">Kesin Onay</span>
        </div>

        <div className="bg-teal-50/70 p-5 rounded-3xl border border-teal-100 flex flex-col justify-between">
          <span className="text-[10px] font-black uppercase tracking-wider text-teal-800">Şartlı Kabuller</span>
          <div className="text-3xl font-black text-teal-900 mt-2">{conditionalAcceptances.length}</div>
          <span className="text-[10px] text-teal-600 mt-1">GPA / Dil Bekliyor</span>
        </div>

        <div className="bg-purple-50/70 p-5 rounded-3xl border border-purple-100 flex flex-col justify-between">
          <span className="text-[10px] font-black uppercase tracking-wider text-purple-800">Bekleme Listesi</span>
          <div className="text-3xl font-black text-purple-900 mt-2">{waitlists.length}</div>
          <span className="text-[10px] text-purple-600 mt-1">Waitlist</span>
        </div>

        <div className="bg-slate-100/70 p-5 rounded-3xl border border-slate-200 flex flex-col justify-between">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-600">Ret Kararları</span>
          <div className="text-3xl font-black text-slate-800 mt-2">{rejections.length}</div>
          <span className="text-[10px] text-slate-500 mt-1">Kapalı</span>
        </div>
      </div>

      {/* NİHAİ SEÇİM FORMU */}
      <form onSubmit={handleSave} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <GraduationCap className="w-5 h-5 text-emerald-600" />
          <h4 className="text-sm font-black uppercase tracking-wide text-slate-900">
            Nihai Üniversite Tercihi & Kesin Kayıt Detayları
          </h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Seçilen Üniversite *</label>
            <input
              type="text"
              value={formData.selectedUniversity}
              onChange={(e) => setFormData({ ...formData, selectedUniversity: e.target.value })}
              placeholder="Örn: TU Delft"
              className="w-full text-xs font-black p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-hidden"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Seçilen Bölüm *</label>
            <input
              type="text"
              value={formData.selectedMajor}
              onChange={(e) => setFormData({ ...formData, selectedMajor: e.target.value })}
              placeholder="Örn: BSc Computer Science and Engineering"
              className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-hidden"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Ülke</label>
            <input
              type="text"
              value={formData.country}
              onChange={(e) => setFormData({ ...formData, country: e.target.value })}
              placeholder="Hollanda"
              className="w-full text-xs font-bold p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-hidden"
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <label className="block text-xs font-bold text-slate-700 mb-1">Tercih Sebebi</label>
            <textarea
              rows={2}
              value={formData.reasonForChoice}
              onChange={(e) => setFormData({ ...formData, reasonForChoice: e.target.value })}
              placeholder="Neden bu üniversite ve bölüm nihai olarak seçildi..."
              className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Kesin Kayıt Tarihi</label>
            <input
              type="date"
              value={formData.finalEnrollmentDate}
              onChange={(e) => setFormData({ ...formData, finalEnrollmentDate: e.target.value })}
              className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Depozito Ödeme Tarihi</label>
            <input
              type="date"
              value={formData.depositPaymentDate}
              onChange={(e) => setFormData({ ...formData, depositPaymentDate: e.target.value })}
              className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Öğrenci Vizesi Durumu</label>
            <input
              type="text"
              value={formData.visaFinalStatus}
              onChange={(e) => setFormData({ ...formData, visaFinalStatus: e.target.value })}
              placeholder="Örn: Vize basıldı, pasaport teslim alındı"
              className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Konaklama Durumu</label>
            <input
              type="text"
              value={formData.accommodationFinalStatus}
              onChange={(e) => setFormData({ ...formData, accommodationFinalStatus: e.target.value })}
              placeholder="Örn: Yurt sözleşmesi imzalandı"
              className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Oryantasyon Başlangıç Tarihi</label>
            <input
              type="date"
              value={formData.orientationDate}
              onChange={(e) => setFormData({ ...formData, orientationDate: e.target.value })}
              className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Uçuş / Ülkeye Varış Tarihi</label>
            <input
              type="date"
              value={formData.flightArrivalDate}
              onChange={(e) => setFormData({ ...formData, flightArrivalDate: e.target.value })}
              className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-hidden"
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <label className="block text-xs font-bold text-slate-700 mb-1">Koç Kapanış Notu</label>
            <textarea
              rows={3}
              value={formData.coachClosingNote}
              onChange={(e) => setFormData({ ...formData, coachClosingNote: e.target.value })}
              placeholder="Öğrencinin tüm 3 yıllık gelişim süreci, elde edilen başarı ve veda değerlendirmesi..."
              className="w-full text-xs font-medium p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-hidden"
            />
          </div>
        </div>

        <div className="flex justify-end pt-3 border-t border-slate-100">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-200 flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" /> Kapanış Kaydını Kaydet
          </button>
        </div>
      </form>

    </div>
  );
};
