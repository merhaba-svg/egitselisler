import React from 'react';
import { Calendar, Users, Clock, Plus, Phone, MessageCircle } from 'lucide-react';
import { Lead } from '../../types/leadCrmTypes';
import { LeadCrmService } from '../../services/leadCrmService';

interface LeadMeetingsViewProps {
  onSelectLead: (leadId: string) => void;
  onOpenAddMeeting: (lead: Lead) => void;
}

export const LeadMeetingsView: React.FC<LeadMeetingsViewProps> = ({
  onSelectLead,
  onOpenAddMeeting
}) => {
  const allLeads = LeadCrmService.getAllLeads();
  
  // Aggregate all meetings across all leads
  const meetingsList: { lead: Lead; meeting: any }[] = [];
  allLeads.forEach(lead => {
    (lead.meetings || []).forEach(m => {
      meetingsList.push({ lead, meeting: m });
    });
  });

  // Sort by meeting date descending
  meetingsList.sort((a, b) => b.meeting.meetingDate.localeCompare(a.meeting.meetingDate));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900">Yapılan Görüşmeler ({meetingsList.length})</h2>
          <p className="text-xs text-slate-500 font-medium">Öğrenci ve velilerle gerçekleştirilen tüm toplantılar ve danışmanlık seansları</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6">
        {meetingsList.length === 0 ? (
          <div className="text-center py-12 text-slate-400 text-xs font-medium">
            Henüz kayıtlı görüşme bulunmuyor.
          </div>
        ) : (
          <div className="space-y-4">
            {meetingsList.map(({ lead, meeting }) => (
              <div key={meeting.id} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 hover:border-brand-purple transition-all">
                <div className="flex flex-wrap justify-between items-center gap-2">
                  <div>
                    <button
                      onClick={() => onSelectLead(lead.id)}
                      className="text-sm font-black text-slate-900 hover:text-brand-purple text-left inline-block"
                    >
                      {lead.studentFirstName} {lead.studentLastName} ({lead.classLevel})
                    </button>
                    <span className="text-xs text-slate-500 block">
                      Veli: {lead.parentName} ({lead.parentPhone})
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-xl text-xs font-bold bg-purple-100 text-brand-purple">
                      {meeting.meetingType} ({meeting.personMet})
                    </span>
                    <span className="text-xs font-bold text-slate-700 bg-white px-3 py-1 rounded-xl border border-slate-200">
                      📅 {meeting.meetingDate} - {meeting.meetingTime}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {meeting.topics.map((t: string) => (
                    <span key={t} className="px-2.5 py-0.5 rounded-lg text-[11px] font-medium bg-white text-slate-700 border border-slate-200">
                      {t}
                    </span>
                  ))}
                </div>

                <p className="text-xs text-slate-800 font-medium leading-relaxed bg-white p-3.5 rounded-xl border border-slate-200">
                  {meeting.meetingNote}
                </p>

                {meeting.nextAction && (
                  <div className="flex justify-between items-center pt-2 border-t border-slate-200 text-xs">
                    <span className="font-bold text-amber-900 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                      Sonraki Aksiyon: {meeting.nextAction} ({meeting.nextActionDate || 'Tarih Belirtilmedi'})
                    </span>
                    <button
                      onClick={() => onSelectLead(lead.id)}
                      className="text-xs font-bold text-brand-purple hover:underline"
                    >
                      Aday Kartını Aç →
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
