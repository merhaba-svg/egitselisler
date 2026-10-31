import React from 'react';
import { Phone, MessageCircle, AlertCircle, Calendar, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { Lead } from '../../types/leadCrmTypes';
import { LeadCrmService } from '../../services/leadCrmService';
import { TemperatureBadge, StatusBadge } from './LeadBadges';

interface LeadTodayCallsProps {
  onSelectLead: (leadId: string) => void;
  onOpenAddCall: (lead: Lead) => void;
  onOpenAddMeeting: (lead: Lead) => void;
}

export const LeadTodayCalls: React.FC<LeadTodayCallsProps> = ({
  onSelectLead,
  onOpenAddCall,
  onOpenAddMeeting
}) => {
  const metrics = LeadCrmService.getDashboardMetrics();
  const todayCalls = metrics.todayCallsList;
  const delayedCalls = metrics.delayedFollowupsList;

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h2 className="text-xl font-black text-slate-900">Bugün Aranacaklar ve Takip Takvimi</h2>
        <p className="text-xs text-slate-500 font-medium">Günü gelen veya gecikmiş aramalarınızı tek ekrandan arayın ve sonucunu kaydedin</p>
      </div>

      {/* Delayed Calls Alert Box */}
      {delayedCalls.length > 0 && (
        <div className="bg-rose-50 border-2 border-rose-200 rounded-3xl p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-rose-600 text-white flex items-center justify-center font-bold">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-rose-950">Geciken Aramalar ({delayedCalls.length})</h3>
              <p className="text-xs text-rose-700 font-medium">Planlanan arama tarihi geçmiş adaylar acil aranmalıdır</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {delayedCalls.map(lead => {
              const phone = (lead.parentPhone || lead.studentPhone || '').replace(/[\s()-]/g, '');
              return (
                <div key={lead.id} className="bg-white p-4 rounded-2xl border border-rose-200 shadow-sm flex flex-col justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex justify-between items-start">
                      <button onClick={() => onSelectLead(lead.id)} className="font-bold text-slate-900 hover:text-rose-700 text-left text-xs">
                        {lead.studentFirstName} {lead.studentLastName} ({lead.classLevel})
                      </button>
                      <TemperatureBadge temperature={lead.leadTemperature} />
                    </div>
                    <p className="text-xs text-slate-600 font-medium">
                      Veli: {lead.parentName} ({lead.parentRelation}) - <strong>{lead.parentPhone}</strong>
                    </p>
                    <span className="text-[11px] font-bold text-rose-600 block">
                      Planlanan Tarih: {lead.nextCallDate || lead.nextActionDate}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <div className="flex items-center gap-1.5">
                      <a href={`tel:${phone}`} className="p-2 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white transition-all text-xs font-bold" title="Ara">
                        <Phone className="w-3.5 h-3.5" />
                      </a>
                      <a href={`https://wa.me/90${phone.replace(/^0/, '')}`} target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white transition-all text-xs font-bold" title="WhatsApp">
                        <MessageCircle className="w-3.5 h-3.5" />
                      </a>
                    </div>
                    <button
                      onClick={() => onOpenAddCall(lead)}
                      className="px-3.5 py-1.5 bg-rose-600 text-white rounded-xl text-xs font-bold hover:bg-rose-700 transition-all shadow-sm"
                    >
                      Arama Notu Gir
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Today's Calls */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex justify-between items-center pb-2 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
              <Clock className="w-4 h-4" />
            </div>
            <h3 className="text-base font-black text-slate-900">Bugün İçin Planlanan Aramalar ({todayCalls.length})</h3>
          </div>
        </div>

        {todayCalls.length === 0 ? (
          <div className="text-center py-12 text-slate-400 text-xs font-medium">
            Bugün için planlanan arama bulunmuyor. Yeni bir arama takvimi belirlemek için aday detayından tarih seçebilirsiniz.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {todayCalls.map(lead => {
              const phone = (lead.parentPhone || lead.studentPhone || '').replace(/[\s()-]/g, '');
              return (
                <div key={lead.id} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-3 hover:border-brand-purple transition-all">
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-start">
                      <button onClick={() => onSelectLead(lead.id)} className="font-bold text-slate-900 hover:text-brand-purple text-left text-xs">
                        {lead.studentFirstName} {lead.studentLastName}
                      </button>
                      <TemperatureBadge temperature={lead.leadTemperature} />
                    </div>
                    <p className="text-[11px] text-slate-500 font-medium">
                      {lead.classLevel} • {lead.school || 'Okul Belirtilmedi'}
                    </p>
                    <p className="text-xs text-slate-700 font-semibold">
                      {lead.parentName} ({lead.parentPhone})
                    </p>
                    <span className="text-[11px] font-bold text-brand-purple block">
                      Program: {lead.interestedPrograms[0]}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                    <div className="flex items-center gap-1.5">
                      <a href={`tel:${phone}`} className="p-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-all text-xs font-bold" title="Ara">
                        <Phone className="w-3.5 h-3.5" />
                      </a>
                      <a href={`https://wa.me/90${phone.replace(/^0/, '')}`} target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 transition-all text-xs font-bold" title="WhatsApp">
                        <MessageCircle className="w-3.5 h-3.5" />
                      </a>
                    </div>
                    <button
                      onClick={() => onOpenAddCall(lead)}
                      className="px-3.5 py-1.5 bg-brand-purple text-white rounded-xl text-xs font-bold hover:bg-brand-purple/90 transition-all shadow-sm"
                    >
                      Arama Kaydet
                    </button>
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
