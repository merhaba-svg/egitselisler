import React from 'react';
import { XCircle, AlertCircle, Phone, MessageCircle } from 'lucide-react';
import { Lead } from '../../types/leadCrmTypes';
import { LeadCrmService } from '../../services/leadCrmService';

interface LeadUnregisteredViewProps {
  onSelectLead: (leadId: string) => void;
}

export const LeadUnregisteredView: React.FC<LeadUnregisteredViewProps> = ({
  onSelectLead
}) => {
  const allLeads = LeadCrmService.getAllLeads();
  const lostLeads = allLeads.filter(l => l.leadStatus === 'Kayıt Olmadı' || l.registrationResult?.registrationStatus === 'Kayıt Olmadı' || l.leadStatus === 'İlgilenmiyor');

  // Reason breakdown count
  const reasonCounts: Record<string, number> = {};
  lostLeads.forEach(l => {
    const reason = l.registrationResult?.unregisteredReason || 'Sebep Belirtilmedi';
    reasonCounts[reason] = (reasonCounts[reason] || 0) + 1;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-xl font-black text-slate-900">Kayıt Olmayan Adaylar ({lostLeads.length})</h2>
        <p className="text-xs text-slate-500 font-medium">Kayıt olmama nedenleri ve kayıp analizleri</p>
      </div>

      {/* Reason breakdown chips */}
      {Object.keys(reasonCounts).length > 0 && (
        <div className="p-5 rounded-3xl bg-slate-50 border border-slate-200 space-y-3">
          <h3 className="text-xs font-black text-slate-700 uppercase tracking-wider">Kayıp Nedenleri Dağılımı</h3>
          <div className="flex flex-wrap gap-2">
            {Object.entries(reasonCounts).map(([reason, count]) => (
              <div key={reason} className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-800">{reason}:</span>
                <span className="px-2 py-0.5 rounded-md bg-red-100 text-red-700 font-black text-xs">{count}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6">
        {lostLeads.length === 0 ? (
          <div className="text-center py-12 text-slate-400 text-xs font-medium">
            Kayıt olmama kaydı bulunan aday yok.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {lostLeads.map(lead => {
              const res = lead.registrationResult;
              const phone = (lead.parentPhone || lead.studentPhone || '').replace(/[\s()-]/g, '');

              return (
                <div key={lead.id} className="p-5 rounded-2xl bg-red-50/40 border border-red-200 flex flex-col justify-between gap-3">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <button
                          onClick={() => onSelectLead(lead.id)}
                          className="text-sm font-black text-slate-900 hover:text-red-700 text-left inline-block"
                        >
                          {lead.studentFirstName} {lead.studentLastName} ({lead.classLevel})
                        </button>
                        <span className="text-xs text-slate-500 block">Veli: {lead.parentName} ({lead.parentPhone})</span>
                      </div>
                      <span className="px-2.5 py-1 rounded-xl text-xs font-bold bg-red-100 text-red-800">
                        {lead.leadStatus}
                      </span>
                    </div>

                    <div className="p-3 bg-white rounded-xl border border-red-100 text-xs space-y-1">
                      <span className="text-red-900 font-bold block">
                        Neden: {res?.unregisteredReason || 'Belirtilmedi'}
                      </span>
                      {res?.unregisteredReasonDetail && (
                        <p className="text-slate-600 italic">"{res.unregisteredReasonDetail}"</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-red-100 text-xs">
                    <button
                      onClick={() => onSelectLead(lead.id)}
                      className="font-bold text-slate-700 hover:text-brand-purple"
                    >
                      Aday Kartını İncele →
                    </button>
                    {phone && (
                      <a href={`tel:${phone}`} className="p-1.5 rounded-lg bg-blue-50 text-blue-700 font-bold flex items-center gap-1 hover:bg-blue-100">
                        <Phone className="w-3 h-3" />
                        <span>Tekrar Ara</span>
                      </a>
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
