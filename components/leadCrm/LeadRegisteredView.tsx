import React from 'react';
import { Award, UserCheck, ShieldCheck, DollarSign, Calendar, CheckCircle2 } from 'lucide-react';
import { Lead } from '../../types/leadCrmTypes';
import { LeadCrmService } from '../../services/leadCrmService';

interface LeadRegisteredViewProps {
  onSelectLead: (leadId: string) => void;
  onOpenTransferModal: (lead: Lead) => void;
}

export const LeadRegisteredView: React.FC<LeadRegisteredViewProps> = ({
  onSelectLead,
  onOpenTransferModal
}) => {
  const allLeads = LeadCrmService.getAllLeads();
  const registeredLeads = allLeads.filter(l => l.leadStatus === 'Kayıt Oldu' || l.registrationResult?.registrationStatus === 'Kayıt Oldu');

  const totalTuition = registeredLeads.reduce((acc, l) => acc + (l.registrationResult?.tuitionFee || 0), 0);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900">Kayıt Olan Öğrenciler ({registeredLeads.length})</h2>
          <p className="text-xs text-slate-500 font-medium">Kayıt işlemini tamamlayan adaylar ve Öğrenci CRM aktarımları</p>
        </div>

        <div className="bg-emerald-50 border border-emerald-200 px-4 py-2.5 rounded-2xl flex items-center gap-3">
          <Award className="w-5 h-5 text-emerald-600" />
          <div>
            <span className="text-[10px] text-emerald-800 font-bold block uppercase">Toplam Kayıt Ciro:</span>
            <span className="text-base font-black text-emerald-950">{totalTuition.toLocaleString('tr-TR')} ₺</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6">
        {registeredLeads.length === 0 ? (
          <div className="text-center py-12 text-slate-400 text-xs font-medium">
            Henüz kesin kayıt yapılmış aday bulunmuyor.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {registeredLeads.map(lead => {
              const res = lead.registrationResult;
              const isTransferred = lead.isTransferredToStudentSystem;

              return (
                <div key={lead.id} className="p-5 rounded-2xl bg-emerald-50/40 border border-emerald-200 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <button
                          onClick={() => onSelectLead(lead.id)}
                          className="text-sm font-black text-slate-900 hover:text-brand-purple text-left inline-block"
                        >
                          {lead.studentFirstName} {lead.studentLastName}
                        </button>
                        <span className="text-xs text-slate-500 block">{lead.classLevel} - {lead.school || 'Okul Yok'}</span>
                      </div>

                      {isTransferred ? (
                        <span className="px-2.5 py-1 rounded-xl text-[11px] font-black bg-emerald-200 text-emerald-900 border border-emerald-300 flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>Sisteme Aktarıldı</span>
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-xl text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-200">
                          Aktarım Bekliyor
                        </span>
                      )}
                    </div>

                    <div className="p-3 bg-white rounded-xl border border-emerald-100 space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Program:</span>
                        <span className="font-bold text-brand-purple">{res?.registeredProgram || lead.interestedPrograms[0]}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Kayıt Ücreti:</span>
                        <span className="font-black text-emerald-700">{res?.tuitionFee ? `${res.tuitionFee.toLocaleString('tr-TR')} ₺` : 'Belirtilmedi'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Ödeme Durumu:</span>
                        <span className="font-bold text-slate-800">{res?.paymentStatus || 'Belirtilmedi'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-emerald-200">
                    <button
                      onClick={() => onSelectLead(lead.id)}
                      className="text-xs font-bold text-slate-600 hover:text-brand-purple"
                    >
                      Aday Kartı →
                    </button>

                    {!isTransferred && (
                      <button
                        onClick={() => onOpenTransferModal(lead)}
                        className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-black hover:bg-emerald-700 transition-all shadow-md flex items-center gap-1.5"
                      >
                        <UserCheck className="w-4 h-4" />
                        <span>Öğrenci Sistemine Aktar</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
