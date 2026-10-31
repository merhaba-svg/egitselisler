import React from 'react';
import { 
  Users, Phone, Calendar, Clock, DollarSign, Award, 
  AlertCircle, ArrowRight, Flame, Plus, CheckCircle2, 
  ChevronRight, Sparkles, MessageCircle, TrendingUp, XCircle,
  HelpCircle, UserCheck
} from 'lucide-react';
import { Lead } from '../../types/leadCrmTypes';
import { LeadCrmService } from '../../services/leadCrmService';
import { TemperatureBadge, StatusBadge } from './LeadBadges';

interface LeadDashboardProps {
  onNavigateTab: (tab: string, filterStatus?: string) => void;
  onSelectLead: (leadId: string) => void;
  onOpenQuickLead: () => void;
  onOpenNewLead: () => void;
  onOpenAddCall: (lead: Lead) => void;
  onOpenAddMeeting: (lead: Lead) => void;
}

export const LeadDashboard: React.FC<LeadDashboardProps> = ({
  onNavigateTab,
  onSelectLead,
  onOpenQuickLead,
  onOpenNewLead,
  onOpenAddCall,
  onOpenAddMeeting
}) => {
  const metrics = LeadCrmService.getDashboardMetrics();
  const allLeads = LeadCrmService.getAllLeads();
  const recentLeads = allLeads.slice(0, 5);

  const kpiCards = [
    { id: 'all', title: 'Toplam Aday', count: metrics.totalLeads, icon: <Users className="w-5 h-5" />, color: 'bg-purple-50 text-brand-purple border-purple-200', tab: 'leads' },
    { id: 'new', title: 'Yeni Aday', count: metrics.newLeads, icon: <Sparkles className="w-5 h-5" />, color: 'bg-indigo-50 text-indigo-700 border-indigo-200', tab: 'leads', filter: 'Yeni Aday' },
    { id: 'today', title: 'Bugün Aranacak', count: metrics.todayCallsCount, icon: <Phone className="w-5 h-5" />, color: 'bg-blue-50 text-blue-700 border-blue-200', tab: 'today-calls' },
    { id: 'delayed', title: 'Geciken Takip', count: metrics.delayedFollowupsCount, icon: <AlertCircle className="w-5 h-5" />, color: 'bg-rose-50 text-rose-700 border-rose-200', tab: 'today-calls' },
    { id: 'meetings', title: 'Görüşme Yapılan', count: metrics.meetingsConducted, icon: <Calendar className="w-5 h-5" />, color: 'bg-teal-50 text-teal-700 border-teal-200', tab: 'meetings' },
    { id: 'offers', title: 'Teklif Verilen', count: metrics.offersMade, icon: <DollarSign className="w-5 h-5" />, color: 'bg-amber-50 text-amber-800 border-amber-200', tab: 'offers' },
    { id: 'decisions', title: 'Karar Bekleyen', count: metrics.decisionsPending, icon: <Clock className="w-5 h-5" />, color: 'bg-orange-50 text-orange-800 border-orange-200', tab: 'leads', filter: 'Karar Bekleniyor' },
    { id: 'registered', title: 'Kayıt Olan', count: metrics.registered, icon: <Award className="w-5 h-5" />, color: 'bg-emerald-50 text-emerald-800 border-emerald-200', tab: 'registered' },
    { id: 'unregistered', title: 'Kayıt Olmayan', count: metrics.unregistered, icon: <XCircle className="w-5 h-5" />, color: 'bg-red-50 text-red-700 border-red-200', tab: 'unregistered' },
  ];

  const funnelSteps = [
    { title: 'Yeni Aday', count: metrics.funnel.yeniAday, bg: 'bg-slate-700' },
    { title: 'İlk Görüşme', count: metrics.funnel.ilkGorusme, bg: 'bg-indigo-600' },
    { title: 'Bilgi Gönderildi', count: metrics.funnel.bilgiGonderildi, bg: 'bg-blue-600' },
    { title: 'Randevu / Ölçüm', count: metrics.funnel.randevuOlcum, bg: 'bg-amber-600' },
    { title: 'Teklif Verildi', count: metrics.funnel.teklifVerildi, bg: 'bg-orange-600' },
    { title: 'Karar Bekleniyor', count: metrics.funnel.kararBekleniyor, bg: 'bg-purple-600' },
    { title: 'Kayıt Oldu', count: metrics.funnel.kayitOldu, bg: 'bg-emerald-600' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Banner with Quick Actions */}
      <div className="bg-gradient-to-r from-brand-purple via-brand-purple/90 to-brand-orange text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="px-3 py-1 rounded-full text-[11px] font-black bg-white/20 uppercase tracking-widest text-brand-yellow">
            Aday & Görüşme Satış Hunisi
          </span>
          <h1 className="text-2xl sm:text-3xl font-black">Aday Öğrenci & Satış CRM</h1>
          <p className="text-xs sm:text-sm text-white/80 max-w-xl font-medium">
            Fixoku, LGS, YKS Koçluğu ve Yurtdışı Danışmanlık adaylarını, görüşmelerini, tekliflerini ve kayıt süreçlerini tek ekrandan yönetin.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={onOpenQuickLead}
            className="px-5 py-3 rounded-2xl bg-brand-yellow text-slate-900 font-bold text-xs hover:bg-white transition-all shadow-lg flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-brand-purple" />
            <span>Hızlı Aday Ekle (1 Dk)</span>
          </button>

          <button
            onClick={onOpenNewLead}
            className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-all border border-white/20 flex items-center gap-2 backdrop-blur-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Detaylı Aday Girişi</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-base font-black text-slate-900">CRM Genel Durum Özeti</h2>
          <span className="text-xs text-slate-500 font-semibold">Kartlara tıklayarak filtrelenmiş listeye geçebilirsiniz</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
          {kpiCards.map((card) => (
            <button
              key={card.id}
              onClick={() => onNavigateTab(card.tab, card.filter)}
              className={`p-4 rounded-2xl border text-left transition-all hover:scale-[1.02] shadow-sm flex flex-col justify-between ${card.color}`}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold">{card.title}</span>
                <div className="p-1.5 rounded-xl bg-white/80 shadow-xs">{card.icon}</div>
              </div>
              <span className="text-2xl font-black">{card.count}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Sales / Conversion Funnel */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-brand-purple" />
              <span>CRM Satış & Kayıt Hunisi (Pipeline)</span>
            </h3>
            <p className="text-xs text-slate-500 font-medium">Adayların ilk temastan kayda dönüşüm aşamaları</p>
          </div>
          <div className="text-right">
            <span className="text-xs text-slate-500 font-medium block">Kayıt Dönüşüm Oranı:</span>
            <span className="text-lg font-black text-emerald-600">%{metrics.conversionRate}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 pt-2">
          {funnelSteps.map((step, idx) => {
            const pct = metrics.totalLeads > 0 ? Math.round((step.count / metrics.totalLeads) * 100) : 0;
            return (
              <div key={step.title} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-1 relative">
                <span className="text-[10px] font-black text-slate-400 block uppercase">Aşama {idx + 1}</span>
                <span className="text-xs font-bold text-slate-800 block truncate" title={step.title}>{step.title}</span>
                <div className="text-xl font-black text-slate-900">{step.count}</div>
                <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                  <div className={`h-full ${step.bg}`} style={{ width: `${pct}%` }} />
                </div>
                <span className="text-[10px] font-semibold text-slate-500 block">%{pct}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Two Column Layout: Today Calls & Delayed Follow-ups */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Left Column: BUGÜN ARANACAKLAR */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                <Phone className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-black text-slate-900">Bugün Aranacaklar ({metrics.todayCallsCount})</h3>
            </div>
            <button
              onClick={() => onNavigateTab('today-calls')}
              className="text-xs font-bold text-brand-purple hover:underline inline-flex items-center gap-1"
            >
              Tümünü Gör <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {metrics.todayCallsList.length === 0 ? (
            <div className="p-8 text-center bg-slate-50 rounded-2xl text-xs text-slate-500 font-medium">
              Bugün için planlanmış arama bulunmuyor. 🎉
            </div>
          ) : (
            <div className="space-y-3">
              {metrics.todayCallsList.map((lead) => {
                const phone = (lead.parentPhone || lead.studentPhone || '').replace(/[\s()-]/g, '');
                return (
                  <div key={lead.id} className="p-4 rounded-2xl bg-blue-50/40 border border-blue-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onSelectLead(lead.id)}
                          className="text-xs font-black text-slate-900 hover:text-brand-purple transition-colors text-left"
                        >
                          {lead.studentFirstName} {lead.studentLastName} ({lead.classLevel})
                        </button>
                        <TemperatureBadge temperature={lead.leadTemperature} />
                      </div>
                      <p className="text-[11px] text-slate-500 font-medium">
                        Veli: {lead.parentName} • {lead.interestedPrograms[0] || 'Genel Koçluk'}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={`tel:${phone}`}
                        className="p-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 text-xs font-bold transition-all shadow-sm"
                        title="Telefonla Ara"
                      >
                        <Phone className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href={`https://wa.me/90${phone.replace(/^0/, '')}`}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 text-xs font-bold transition-all shadow-sm"
                        title="WhatsApp Mesajı"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                      </a>
                      <button
                        onClick={() => onOpenAddCall(lead)}
                        className="px-3 py-1.5 rounded-xl bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 text-xs font-bold transition-all"
                      >
                        İşlem Ekle
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: GECİKEN TAKİPLER */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold">
                <AlertCircle className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-black text-slate-900">Geciken Takipler ({metrics.delayedFollowupsCount})</h3>
            </div>
            <button
              onClick={() => onNavigateTab('today-calls')}
              className="text-xs font-bold text-brand-purple hover:underline inline-flex items-center gap-1"
            >
              Yönet <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {metrics.delayedFollowupsList.length === 0 ? (
            <div className="p-8 text-center bg-slate-50 rounded-2xl text-xs text-slate-500 font-medium">
              Geciken takip bulunmuyor, tüm aramalar güncel! 👍
            </div>
          ) : (
            <div className="space-y-3">
              {metrics.delayedFollowupsList.map((lead) => (
                <div key={lead.id} className="p-4 rounded-2xl bg-rose-50/50 border border-rose-100 flex justify-between items-center gap-3">
                  <div className="space-y-1">
                    <button
                      onClick={() => onSelectLead(lead.id)}
                      className="text-xs font-black text-slate-900 hover:text-rose-700 transition-colors text-left block"
                    >
                      {lead.studentFirstName} {lead.studentLastName} ({lead.classLevel})
                    </button>
                    <span className="text-[11px] font-bold text-rose-600 block">
                      Planlanan Tarih: {lead.nextCallDate || lead.nextActionDate}
                    </span>
                  </div>

                  <button
                    onClick={() => onOpenAddCall(lead)}
                    className="px-3 py-1.5 rounded-xl bg-rose-600 text-white hover:bg-rose-700 text-xs font-bold transition-all shadow-sm flex items-center gap-1"
                  >
                    <Phone className="w-3 h-3" />
                    <span>Şimdi Ara</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* SON EKLENEN ADAYLAR */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-sm font-black text-slate-900">Son Eklenen Adaylar</h3>
          <button
            onClick={() => onNavigateTab('leads')}
            className="text-xs font-bold text-brand-purple hover:underline inline-flex items-center gap-1"
          >
            Tüm Adayları İncele <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 font-bold">
                <th className="pb-3">Öğrenci & Sınıf</th>
                <th className="pb-3">Veli & Telefon</th>
                <th className="pb-3">İlgilendiği Program</th>
                <th className="pb-3">Kaynak</th>
                <th className="pb-3">CRM Durumu</th>
                <th className="pb-3">Sıcaklık</th>
                <th className="pb-3 text-right">İşlem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3.5 font-bold text-slate-900">
                    <button onClick={() => onSelectLead(lead.id)} className="hover:text-brand-purple text-left">
                      {lead.studentFirstName} {lead.studentLastName}
                      <span className="block text-[10px] text-slate-500 font-normal">{lead.classLevel} - {lead.school || 'Okul Belirtilmedi'}</span>
                    </button>
                  </td>
                  <td className="py-3.5 text-slate-700">
                    <span className="font-semibold block">{lead.parentName}</span>
                    <span className="text-[11px] text-slate-500">{lead.parentPhone}</span>
                  </td>
                  <td className="py-3.5">
                    <span className="font-semibold text-brand-purple">{lead.interestedPrograms[0]}</span>
                    {lead.interestedPrograms.length > 1 && (
                      <span className="text-[10px] text-slate-400 block">+{lead.interestedPrograms.length - 1} program daha</span>
                    )}
                  </td>
                  <td className="py-3.5 text-slate-600 font-medium">{lead.leadSource}</td>
                  <td className="py-3.5"><StatusBadge status={lead.leadStatus} /></td>
                  <td className="py-3.5"><TemperatureBadge temperature={lead.leadTemperature} /></td>
                  <td className="py-3.5 text-right">
                    <button
                      onClick={() => onSelectLead(lead.id)}
                      className="px-3 py-1.5 rounded-xl bg-purple-50 text-brand-purple hover:bg-brand-purple hover:text-white font-bold text-xs transition-all"
                    >
                      Görüntüle
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
