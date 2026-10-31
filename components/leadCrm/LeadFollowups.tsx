import React, { useState } from 'react';
import { Calendar, Phone, MessageCircle, Clock, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Lead } from '../../types/leadCrmTypes';
import { LeadCrmService } from '../../services/leadCrmService';
import { TemperatureBadge, StatusBadge } from './LeadBadges';

interface LeadFollowupsProps {
  onSelectLead: (leadId: string) => void;
  onOpenAddCall: (lead: Lead) => void;
}

export const LeadFollowups: React.FC<LeadFollowupsProps> = ({
  onSelectLead,
  onOpenAddCall
}) => {
  const [selectedHorizon, setSelectedHorizon] = useState<'all' | 'delayed' | 'today' | 'tomorrow' | 'this_week' | 'later'>('all');
  const allLeads = LeadCrmService.getAllLeads();
  const todayStr = new Date().toISOString().split('T')[0];
  
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split('T')[0];

  const inSevenDays = new Date();
  inSevenDays.setDate(inSevenDays.getDate() + 7);
  const inSevenDaysStr = inSevenDays.toISOString().split('T')[0];

  const leadsWithFollowup = allLeads.filter(l => Boolean(l.nextCallDate || l.nextActionDate));

  const delayed = leadsWithFollowup.filter(l => {
    const target = l.nextCallDate || l.nextActionDate || '';
    return target < todayStr;
  });

  const today = leadsWithFollowup.filter(l => {
    const target = l.nextCallDate || l.nextActionDate || '';
    return target === todayStr;
  });

  const tomorrowList = leadsWithFollowup.filter(l => {
    const target = l.nextCallDate || l.nextActionDate || '';
    return target === tomorrowStr;
  });

  const thisWeekList = leadsWithFollowup.filter(l => {
    const target = l.nextCallDate || l.nextActionDate || '';
    return target > tomorrowStr && target <= inSevenDaysStr;
  });

  const laterList = leadsWithFollowup.filter(l => {
    const target = l.nextCallDate || l.nextActionDate || '';
    return target > inSevenDaysStr;
  });

  const getFilteredList = () => {
    switch (selectedHorizon) {
      case 'delayed': return delayed;
      case 'today': return today;
      case 'tomorrow': return tomorrowList;
      case 'this_week': return thisWeekList;
      case 'later': return laterList;
      default: return leadsWithFollowup;
    }
  };

  const currentList = getFilteredList();

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-xl font-black text-slate-900">Takip Listesi & İletişim Takvimi</h2>
        <p className="text-xs text-slate-500 font-medium">Zaman dilimlerine göre planlanan tüm takip görüşmelerini yönetin</p>
      </div>

      {/* Horizon Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'all', label: 'Tüm Takipler', count: leadsWithFollowup.length, color: 'bg-slate-100 text-slate-700' },
          { id: 'delayed', label: 'Gecikenler', count: delayed.length, color: 'bg-rose-100 text-rose-800' },
          { id: 'today', label: 'Bugün', count: today.length, color: 'bg-blue-100 text-blue-800' },
          { id: 'tomorrow', label: 'Yarın', count: tomorrowList.length, color: 'bg-purple-100 text-purple-800' },
          { id: 'this_week', label: 'Bu Hafta', count: thisWeekList.length, color: 'bg-amber-100 text-amber-800' },
          { id: 'later', label: 'Daha Sonra', count: laterList.length, color: 'bg-slate-100 text-slate-600' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSelectedHorizon(tab.id as any)}
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 ${
              selectedHorizon === tab.id
                ? 'bg-brand-purple text-white shadow-md'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <span>{tab.label}</span>
            <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-black ${
              selectedHorizon === tab.id ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
            }`}>
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Followups List */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden p-6">
        {currentList.length === 0 ? (
          <div className="text-center py-12 text-slate-400 text-xs font-medium">
            Seçilen zaman aralığında planlanmış takip bulunmuyor.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {currentList.map(lead => {
              const targetDate = lead.nextCallDate || lead.nextActionDate;
              const isPast = targetDate! < todayStr;
              const isToday = targetDate === todayStr;
              const phone = (lead.parentPhone || lead.studentPhone || '').replace(/[\s()-]/g, '');

              return (
                <div 
                  key={lead.id} 
                  className={`p-5 rounded-2xl border flex flex-col justify-between gap-3 ${
                    isPast ? 'bg-rose-50/40 border-rose-200' : isToday ? 'bg-blue-50/40 border-blue-200' : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-start">
                      <button 
                        onClick={() => onSelectLead(lead.id)}
                        className="font-bold text-slate-900 hover:text-brand-purple text-left text-xs"
                      >
                        {lead.studentFirstName} {lead.studentLastName}
                      </button>
                      <TemperatureBadge temperature={lead.leadTemperature} />
                    </div>

                    <p className="text-[11px] text-slate-500 font-medium">{lead.classLevel} - {lead.school || 'Okul Yok'}</p>
                    <p className="text-xs text-slate-700 font-semibold">{lead.parentName} ({lead.parentPhone})</p>
                    
                    <div className="pt-1">
                      <span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-lg ${
                        isPast ? 'bg-rose-100 text-rose-800' : isToday ? 'bg-blue-100 text-blue-800' : 'bg-slate-200 text-slate-800'
                      }`}>
                        <Clock className="w-3 h-3" />
                        <span>Plan: {targetDate} {lead.nextCallTime || ''}</span>
                      </span>
                    </div>

                    {lead.nextAction && (
                      <p className="text-[11px] text-brand-purple font-medium">Aksiyon: {lead.nextAction}</p>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                    <div className="flex items-center gap-1.5">
                      <a href={`tel:${phone}`} className="p-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 text-xs font-bold" title="Ara">
                        <Phone className="w-3.5 h-3.5" />
                      </a>
                      <a href={`https://wa.me/90${phone.replace(/^0/, '')}`} target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 text-xs font-bold" title="WhatsApp">
                        <MessageCircle className="w-3.5 h-3.5" />
                      </a>
                    </div>
                    <button
                      onClick={() => onOpenAddCall(lead)}
                      className="px-3 py-1.5 bg-brand-purple text-white rounded-xl text-xs font-bold hover:bg-brand-purple/90 shadow-sm"
                    >
                      Arama Yap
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
