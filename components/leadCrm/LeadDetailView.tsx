import React, { useState } from 'react';
import { 
  User, Phone, MessageCircle, Mail, MapPin, Calendar, Clock, 
  Award, FileText, DollarSign, CheckCircle2, AlertCircle, 
  ArrowLeft, Edit3, Plus, Trash2, ShieldCheck, Flame, Sun, 
  CloudSun, Snowflake, Sparkles, ExternalLink, ChevronRight, UserCheck
} from 'lucide-react';
import { 
  Lead, 
  LeadStatus, 
  LeadTemperature, 
  NextActionType 
} from '../../types/leadCrmTypes';
import { LeadCrmService } from '../../services/leadCrmService';
import { TemperatureBadge, StatusBadge, ChannelIcon } from './LeadBadges';

interface LeadDetailViewProps {
  lead: Lead;
  onBack: () => void;
  onEdit: () => void;
  onOpenAddCall: () => void;
  onOpenAddMeeting: () => void;
  onOpenAddAppointment: () => void;
  onOpenAddOffer: () => void;
  onOpenAddNote: () => void;
  onOpenRegistrationResult: () => void;
  onOpenTransferModal: () => void;
  onRefresh: () => void;
}

type DetailTab = 
  | 'overview' 
  | 'contact' 
  | 'meetings' 
  | 'appointments' 
  | 'offers' 
  | 'notes' 
  | 'result' 
  | 'timeline';

export const LeadDetailView: React.FC<LeadDetailViewProps> = ({
  lead,
  onBack,
  onEdit,
  onOpenAddCall,
  onOpenAddMeeting,
  onOpenAddAppointment,
  onOpenAddOffer,
  onOpenAddNote,
  onOpenRegistrationResult,
  onOpenTransferModal,
  onRefresh
}) => {
  const [activeTab, setActiveTab] = useState<DetailTab>('overview');

  const handleStatusChange = (newStatus: LeadStatus) => {
    LeadCrmService.updateLead(lead.id, { leadStatus: newStatus });
    onRefresh();
  };

  const handleTemperatureChange = (newTemp: LeadTemperature) => {
    LeadCrmService.updateLead(lead.id, { leadTemperature: newTemp });
    onRefresh();
  };

  const cleanPhone = (lead.parentPhone || lead.studentPhone || '').replace(/[\s()-]/g, '');
  const cleanWhatsapp = (lead.whatsappPhone || lead.parentPhone || '').replace(/[\s()-]/g, '');

  const importantNotes = (lead.notes || []).filter(n => n.isImportant);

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

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Breadcrumb & Actions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-brand-purple transition-colors bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Tüm Adaylara Dön</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {lead.isTransferredToStudentSystem ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black bg-emerald-100 text-emerald-800 border border-emerald-300">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Öğrenci Sistemine Aktarıldı</span>
            </span>
          ) : (
            <button
              onClick={onOpenTransferModal}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black bg-emerald-600 text-white hover:bg-emerald-700 transition-all shadow-md"
            >
              <UserCheck className="w-4 h-4" />
              <span>Öğrenci Sistemine Aktar</span>
            </button>
          )}

          <button
            onClick={onEdit}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-700 hover:bg-slate-100 border border-slate-200 transition-all"
          >
            <Edit3 className="w-4 h-4 text-brand-purple" />
            <span>Adayı Düzenle</span>
          </button>
        </div>
      </div>

      {/* Hero Lead Profile Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-purple/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Left Column: Student & Parent Info */}
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-2xl bg-brand-purple text-white flex items-center justify-center font-black text-xl shadow-md flex-shrink-0">
              {lead.studentFirstName?.[0]}{lead.studentLastName?.[0]}
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-black text-slate-900">
                  {lead.studentFirstName} {lead.studentLastName}
                </h1>
                <span className="px-2.5 py-0.5 rounded-lg text-xs font-bold bg-purple-100 text-brand-purple">
                  {lead.classLevel}
                </span>
                <TemperatureBadge temperature={lead.leadTemperature} />
              </div>

              <p className="text-xs text-slate-600 font-medium">
                {lead.school || 'Okul Belirtilmedi'} {lead.city ? `• ${lead.city}${lead.district ? ` / ${lead.district}` : ''}` : ''}
              </p>

              <p className="text-xs text-slate-500 font-semibold pt-1">
                Veli: <strong className="text-slate-800">{lead.parentName}</strong> ({lead.parentRelation})
              </p>
            </div>
          </div>

          {/* Center Column: Direct Contact Action Triggers */}
          <div className="flex flex-wrap items-center gap-2.5">
            {cleanPhone && (
              <a
                href={`tel:${cleanPhone}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-blue-50 text-blue-800 border border-blue-200 text-xs font-bold hover:bg-blue-100 transition-all shadow-sm"
              >
                <Phone className="w-4 h-4 text-blue-600" />
                <span>Ara: {lead.parentPhone}</span>
              </a>
            )}

            {cleanWhatsapp && (
              <a
                href={`https://wa.me/90${cleanWhatsapp.replace(/^0/, '')}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold hover:bg-emerald-100 transition-all shadow-sm"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>WhatsApp Mesaj</span>
              </a>
            )}

            {lead.parentEmail && (
              <a
                href={`mailto:${lead.parentEmail}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold hover:bg-amber-100 transition-all shadow-sm"
              >
                <Mail className="w-4 h-4 text-amber-600" />
                <span>E-posta</span>
              </a>
            )}
          </div>

          {/* Right Column: Dynamic Status & Temperature Controls */}
          <div className="flex flex-col sm:items-end gap-2 bg-slate-50 p-4 rounded-2xl border border-slate-200">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-slate-500 uppercase">Güncel CRM Durumu:</span>
              <select
                value={lead.leadStatus}
                onChange={(e) => handleStatusChange(e.target.value as LeadStatus)}
                className="px-3 py-1 rounded-xl text-xs font-black bg-white border border-slate-300 text-brand-purple outline-none shadow-sm cursor-pointer"
              >
                {allStatuses.map(st => <option key={st} value={st}>{st}</option>)}
              </select>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <span className="text-[11px] font-bold text-slate-500 uppercase">Sıcaklık:</span>
              <div className="flex gap-1">
                {(['Çok Sıcak', 'Sıcak', 'Orta', 'Soğuk'] as LeadTemperature[]).map(temp => (
                  <button
                    key={temp}
                    onClick={() => handleTemperatureChange(temp)}
                    className={`px-2 py-0.5 rounded-lg text-[11px] font-bold transition-all ${
                      lead.leadTemperature === temp
                        ? temp === 'Çok Sıcak' ? 'bg-rose-600 text-white font-black' : temp === 'Sıcak' ? 'bg-amber-500 text-white font-black' : temp === 'Orta' ? 'bg-blue-600 text-white font-black' : 'bg-slate-600 text-white font-black'
                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {temp}
                  </button>
                ))}
              </div>
            </div>

            {lead.nextCallDate && (
              <p className="text-[11px] font-bold text-brand-orange mt-1">
                📅 Sonraki Takip: {lead.nextCallDate} {lead.nextCallTime ? `(${lead.nextCallTime})` : ''}
              </p>
            )}
          </div>
        </div>

        {/* Quick Action Toolbar */}
        <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap gap-2 items-center">
          <span className="text-xs font-bold text-slate-500 mr-2">Hızlı İşlemler:</span>
          <button
            onClick={onOpenAddCall}
            className="px-3 py-1.5 rounded-xl bg-blue-50 text-blue-800 hover:bg-blue-100 text-xs font-bold transition-colors flex items-center gap-1.5 border border-blue-200"
          >
            <Phone className="w-3.5 h-3.5 text-blue-600" />
            <span>Arama Ekle</span>
          </button>

          <button
            onClick={onOpenAddMeeting}
            className="px-3 py-1.5 rounded-xl bg-purple-50 text-brand-purple hover:bg-purple-100 text-xs font-bold transition-colors flex items-center gap-1.5 border border-purple-200"
          >
            <Calendar className="w-3.5 h-3.5 text-brand-purple" />
            <span>Görüşme Ekle</span>
          </button>

          <button
            onClick={onOpenAddAppointment}
            className="px-3 py-1.5 rounded-xl bg-amber-50 text-amber-900 hover:bg-amber-100 text-xs font-bold transition-colors flex items-center gap-1.5 border border-amber-200"
          >
            <Clock className="w-3.5 h-3.5 text-brand-orange" />
            <span>Randevu Planla</span>
          </button>

          <button
            onClick={onOpenAddOffer}
            className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 hover:bg-emerald-100 text-xs font-bold transition-colors flex items-center gap-1.5 border border-emerald-200"
          >
            <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
            <span>Teklif Hazırla</span>
          </button>

          <button
            onClick={onOpenAddNote}
            className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 text-xs font-bold transition-colors flex items-center gap-1.5 border border-slate-300"
          >
            <FileText className="w-3.5 h-3.5 text-slate-600" />
            <span>Not Ekle</span>
          </button>

          <button
            onClick={onOpenRegistrationResult}
            className="px-3 py-1.5 rounded-xl bg-rose-50 text-rose-800 hover:bg-rose-100 text-xs font-bold transition-colors flex items-center gap-1.5 border border-rose-200 ml-auto"
          >
            <Award className="w-3.5 h-3.5 text-rose-600" />
            <span>Kayıt Sonucu Belirle</span>
          </button>
        </div>
      </div>

      {/* Important Pinned Notes Banner */}
      {importantNotes.length > 0 && (
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border-2 border-amber-300/80 shadow-sm space-y-2">
          <div className="flex items-center gap-2 text-xs font-black text-amber-950 uppercase tracking-wider">
            <AlertCircle className="w-4 h-4 text-amber-600" />
            <span>📌 Sabitlenmiş Önemli Notlar</span>
          </div>
          <div className="space-y-1.5">
            {importantNotes.map(n => (
              <p key={n.id} className="text-xs text-amber-900 font-medium pl-6 border-l-2 border-amber-400">
                "{n.content}" <span className="text-[10px] text-amber-700">({new Date(n.createdAt).toLocaleDateString('tr-TR')})</span>
              </p>
            ))}
          </div>
        </div>
      )}

      {/* Sub-tabs Navigation */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-2">
        {[
          { id: 'overview', label: 'Genel Bilgiler', count: null },
          { id: 'contact', label: 'Aramalar', count: lead.calls?.length || 0 },
          { id: 'meetings', label: 'Görüşmeler', count: lead.meetings?.length || 0 },
          { id: 'appointments', label: 'Randevular', count: lead.appointments?.length || 0 },
          { id: 'offers', label: 'Teklifler', count: lead.offers?.length || 0 },
          { id: 'notes', label: 'Notlar', count: lead.notes?.length || 0 },
          { id: 'result', label: 'Kayıt Sonucu', count: lead.registrationResult ? '✓' : null },
          { id: 'timeline', label: 'Aktivite Geçmişi', count: lead.activities?.length || 0 },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as DetailTab)}
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === tab.id
                ? 'bg-brand-purple text-white shadow-md'
                : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <span>{tab.label}</span>
            {tab.count !== null && (
              <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-black ${
                activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
              }`}>
                {tab.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* TAB CONTENTS */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm min-h-[300px]">
        
        {/* 1. OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Programs & Needs */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                <h3 className="text-xs font-black text-brand-purple uppercase tracking-wider">İlgilendiği Programlar</h3>
                <div className="flex flex-wrap gap-2">
                  {lead.interestedPrograms.map(p => (
                    <span key={p} className="px-3 py-1 rounded-xl text-xs font-bold bg-purple-100 text-brand-purple border border-purple-200">
                      {p}
                    </span>
                  ))}
                  {lead.interestedProgramsOther && (
                    <span className="px-3 py-1 rounded-xl text-xs font-medium bg-slate-200 text-slate-700">
                      {lead.interestedProgramsOther}
                    </span>
                  )}
                </div>

                <h3 className="text-xs font-black text-brand-orange uppercase tracking-wider pt-2">Öğrencinin İhtiyaçları & Zorlukları</h3>
                <div className="flex flex-wrap gap-2">
                  {lead.studentNeeds.map(n => (
                    <span key={n} className="px-3 py-1 rounded-xl text-xs font-semibold bg-amber-100 text-amber-900 border border-amber-200">
                      {n}
                    </span>
                  ))}
                  {lead.studentNeedsOther && (
                    <span className="px-3 py-1 rounded-xl text-xs font-medium bg-slate-200 text-slate-700">
                      {lead.studentNeedsOther}
                    </span>
                  )}
                </div>
              </div>

              {/* Source & Attribution */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider">Geliş Kaynağı & İlk İletişim</h3>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1 border-b border-slate-200">
                    <span className="text-slate-500 font-medium">Bizi Nereden Buldu?</span>
                    <span className="font-bold text-slate-900">{lead.leadSource}</span>
                  </div>
                  {lead.referenceName && (
                    <div className="flex justify-between py-1 border-b border-slate-200">
                      <span className="text-slate-500 font-medium">Referans:</span>
                      <span className="font-bold text-brand-purple">{lead.referenceName}</span>
                    </div>
                  )}
                  <div className="flex justify-between py-1 border-b border-slate-200">
                    <span className="text-slate-500 font-medium">İlk İletişim Tarihi:</span>
                    <span className="font-semibold text-slate-800">{lead.initialContactDate} {lead.initialContactTime || ''}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-200">
                    <span className="text-slate-500 font-medium">İlk İletişimi Başlatan:</span>
                    <span className="font-semibold text-slate-800">{lead.initialContactInitiator}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-500 font-medium">Tercih Edilen İletişim:</span>
                    <span className="font-semibold text-slate-800">{lead.preferredContactChannel}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. CALLS TAB */}
        {activeTab === 'contact' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-2">
              <h3 className="text-sm font-bold text-slate-900">Arama ve Telefon Görüşme Geçmişi</h3>
              <button
                onClick={onOpenAddCall}
                className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-700 transition-all flex items-center gap-1.5 shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Yeni Arama Kaydı Ekle</span>
              </button>
            </div>

            {(!lead.calls || lead.calls.length === 0) ? (
              <div className="text-center py-10 text-slate-400 text-xs font-medium">
                Henüz arama kaydı girilmemiş.
              </div>
            ) : (
              <div className="space-y-3">
                {lead.calls.map(call => (
                  <div key={call.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-lg text-xs font-bold bg-blue-100 text-blue-800">
                          {call.result}
                        </span>
                        <span className="text-xs font-bold text-slate-700">{call.callDate} {call.callTime || ''}</span>
                      </div>
                      {call.nextCallDate && (
                        <span className="text-[11px] font-bold text-brand-orange bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-200">
                          Sonraki: {call.nextCallDate} {call.nextCallTime || ''}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-800 font-medium">{call.note}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 3. MEETINGS TAB */}
        {activeTab === 'meetings' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-2">
              <h3 className="text-sm font-bold text-slate-900">Birebir Görüşmeler & Seanslar</h3>
              <button
                onClick={onOpenAddMeeting}
                className="px-4 py-2 bg-brand-purple text-white rounded-xl text-xs font-bold hover:bg-brand-purple/90 transition-all flex items-center gap-1.5 shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Yeni Görüşme Ekle</span>
              </button>
            </div>

            {(!lead.meetings || lead.meetings.length === 0) ? (
              <div className="text-center py-10 text-slate-400 text-xs font-medium">
                Henüz görüşme kaydı yapılmamış.
              </div>
            ) : (
              <div className="space-y-4">
                {lead.meetings.map(meet => (
                  <div key={meet.id} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="flex flex-wrap justify-between items-center gap-2">
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 rounded-xl text-xs font-bold bg-purple-100 text-brand-purple">
                          {meet.meetingType} ({meet.personMet})
                        </span>
                        <span className="text-xs font-bold text-slate-700">{meet.meetingDate} {meet.meetingTime}</span>
                      </div>

                      {meet.nextAction && (
                        <span className="text-xs font-bold text-amber-900 bg-amber-100 px-3 py-1 rounded-xl border border-amber-200">
                          Aksiyon: {meet.nextAction} ({meet.nextActionDate || 'Tarihsiz'})
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {meet.topics.map(t => (
                        <span key={t} className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-white text-slate-700 border border-slate-200">
                          {t}
                        </span>
                      ))}
                    </div>

                    <p className="text-xs text-slate-800 font-medium leading-relaxed bg-white p-3 rounded-xl border border-slate-200">
                      {meet.meetingNote}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 4. APPOINTMENTS TAB */}
        {activeTab === 'appointments' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-2">
              <h3 className="text-sm font-bold text-slate-900">Planlanan Randevular & Ölçümler</h3>
              <button
                onClick={onOpenAddAppointment}
                className="px-4 py-2 bg-brand-orange text-white rounded-xl text-xs font-bold hover:bg-brand-orange/90 transition-all flex items-center gap-1.5 shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Randevu Planla</span>
              </button>
            </div>

            {(!lead.appointments || lead.appointments.length === 0) ? (
              <div className="text-center py-10 text-slate-400 text-xs font-medium">
                Henüz randevu bulunmuyor.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {lead.appointments.map(app => (
                  <div key={app.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="px-2.5 py-0.5 rounded-lg text-xs font-bold bg-amber-100 text-amber-900">
                        {app.appointmentType}
                      </span>
                      <span className={`px-2 py-0.5 rounded-lg text-[11px] font-black ${
                        app.status === 'Geldi' ? 'bg-emerald-100 text-emerald-800' : app.status === 'Gelmedi' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-800'
                      }`}>
                        {app.status}
                      </span>
                    </div>

                    <p className="text-xs font-bold text-slate-900">
                      📅 {app.appointmentDate} - ⏰ {app.appointmentTime}
                    </p>
                    <p className="text-xs text-slate-600 font-medium">📍 {app.location || 'Online'}</p>
                    {app.notes && <p className="text-xs text-slate-500 italic">"{app.notes}"</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 5. OFFERS TAB */}
        {activeTab === 'offers' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-2">
              <h3 className="text-sm font-bold text-slate-900">Verilen Teklifler ve Fiyatlandırma</h3>
              <button
                onClick={onOpenAddOffer}
                className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 transition-all flex items-center gap-1.5 shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Yeni Teklif Hazırla</span>
              </button>
            </div>

            {(!lead.offers || lead.offers.length === 0) ? (
              <div className="text-center py-10 text-slate-400 text-xs font-medium">
                Henüz teklif kaydı bulunmuyor.
              </div>
            ) : (
              <div className="space-y-4">
                {lead.offers.map(off => (
                  <div key={off.id} className="p-5 rounded-2xl bg-emerald-50/40 border border-emerald-200 space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-sm font-black text-slate-900">{off.program}</h4>
                        <span className="text-xs text-slate-500 font-medium">Teklif Tarihi: {off.offerDate}</span>
                      </div>
                      <span className={`px-2.5 py-1 rounded-xl text-xs font-bold ${
                        off.status === 'Kabul Edildi' ? 'bg-emerald-100 text-emerald-800' : off.status === 'Reddedildi' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-900'
                      }`}>
                        {off.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-white p-3 rounded-xl border border-emerald-100">
                      <div>
                        <span className="text-slate-400 block text-[10px]">Normal Fiyat:</span>
                        <span className="line-through text-slate-500 font-semibold">{off.regularPrice.toLocaleString('tr-TR')} ₺</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px]">İndirim:</span>
                        <span className="text-rose-600 font-bold">{off.discountType} {off.discountRate ? `(%${off.discountRate})` : ''}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px]">Son Fiyat:</span>
                        <span className="text-emerald-700 font-black text-sm">{off.finalPrice.toLocaleString('tr-TR')} ₺</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[10px]">Ödeme:</span>
                        <span className="text-slate-800 font-bold">{off.paymentOption}</span>
                      </div>
                    </div>

                    {off.notes && <p className="text-xs text-slate-600 font-medium">Not: {off.notes}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 6. NOTES TAB */}
        {activeTab === 'notes' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-2">
              <h3 className="text-sm font-bold text-slate-900">Aday Notları</h3>
              <button
                onClick={onOpenAddNote}
                className="px-4 py-2 bg-brand-purple text-white rounded-xl text-xs font-bold hover:bg-brand-purple/90 transition-all flex items-center gap-1.5 shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Yeni Not Ekle</span>
              </button>
            </div>

            {(!lead.notes || lead.notes.length === 0) ? (
              <div className="text-center py-10 text-slate-400 text-xs font-medium">
                Henüz not eklenmemiş.
              </div>
            ) : (
              <div className="space-y-3">
                {lead.notes.map(note => (
                  <div key={note.id} className={`p-4 rounded-2xl border space-y-1.5 ${
                    note.isImportant ? 'bg-amber-50 border-amber-300 shadow-sm' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <div className="flex justify-between items-center">
                      <span className="px-2 py-0.5 rounded-lg text-xs font-bold bg-white text-slate-700 border border-slate-200">
                        {note.noteType}
                      </span>
                      <span className="text-[11px] text-slate-500 font-medium">
                        {new Date(note.createdAt).toLocaleDateString('tr-TR')}
                      </span>
                    </div>
                    <p className="text-xs text-slate-800 font-medium leading-relaxed">{note.content}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 7. REGISTRATION RESULT TAB */}
        {activeTab === 'result' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900">Kayıt Sonucu ve Durumu</h3>
              <button
                onClick={onOpenRegistrationResult}
                className="px-4 py-2 bg-brand-purple text-white rounded-xl text-xs font-bold hover:bg-brand-purple/90 transition-all shadow-sm"
              >
                Durumu Güncelle
              </button>
            </div>

            {lead.registrationResult ? (
              <div className={`p-6 rounded-3xl border space-y-4 ${
                lead.registrationResult.registrationStatus === 'Kayıt Oldu' ? 'bg-emerald-50 border-emerald-200' : 'bg-red-50 border-red-200'
              }`}>
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold ${
                    lead.registrationResult.registrationStatus === 'Kayıt Oldu' ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'
                  }`}>
                    {lead.registrationResult.registrationStatus === 'Kayıt Oldu' ? <Award className="w-6 h-6" /> : <AlertCircle className="w-6 h-6" />}
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-slate-900">{lead.registrationResult.registrationStatus}</h4>
                    <p className="text-xs text-slate-600 font-medium">
                      {lead.registrationResult.registrationStatus === 'Kayıt Oldu'
                        ? `Kayıt Tarihi: ${lead.registrationResult.registrationDate}`
                        : `Kayıt Olmama Nedeni: ${lead.registrationResult.unregisteredReason}`}
                    </p>
                  </div>
                </div>

                {lead.registrationResult.registrationStatus === 'Kayıt Oldu' && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 bg-white rounded-2xl border border-emerald-100 text-xs">
                    <div>
                      <span className="text-slate-400 block text-[10px]">Kayıt Olunan Program:</span>
                      <span className="font-bold text-brand-purple">{lead.registrationResult.registeredProgram}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Ücret:</span>
                      <span className="font-black text-emerald-600">{lead.registrationResult.tuitionFee?.toLocaleString('tr-TR')} ₺</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Ödeme Durumu:</span>
                      <span className="font-bold text-slate-800">{lead.registrationResult.paymentStatus}</span>
                    </div>
                  </div>
                )}

                {lead.registrationResult.registrationStatus === 'Kayıt Oldu' && !lead.isTransferredToStudentSystem && (
                  <div className="pt-2">
                    <button
                      onClick={onOpenTransferModal}
                      className="px-6 py-2.5 bg-emerald-600 text-white text-xs font-bold rounded-xl hover:bg-emerald-700 transition-all shadow-md flex items-center gap-2"
                    >
                      <UserCheck className="w-4 h-4" />
                      <span>Bu Adayı Öğrenci Koçluk Sistemine Aktar</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-10 text-slate-400 text-xs font-medium">
                Kayıt sonucu henüz girilmemiş. "Kayıt Sonucu Belirle" butonunu kullanabilirsiniz.
              </div>
            )}
          </div>
        )}

        {/* 8. TIMELINE TAB */}
        {activeTab === 'timeline' && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 pb-2">Aday Kronolojik Aktivite Geçmişi</h3>
            
            {(!lead.activities || lead.activities.length === 0) ? (
              <div className="text-center py-10 text-slate-400 text-xs font-medium">
                Henüz aktivite kaydı bulunmuyor.
              </div>
            ) : (
              <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                {lead.activities.map((act) => (
                  <div key={act.id} className="relative group">
                    <div className="absolute -left-6 top-1 w-3 h-3 rounded-full bg-brand-purple ring-4 ring-purple-100" />
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                      <div className="flex justify-between items-center">
                        <h4 className="text-xs font-black text-slate-900">{act.title}</h4>
                        <span className="text-[10px] text-slate-400 font-medium">
                          {new Date(act.timestamp).toLocaleString('tr-TR')}
                        </span>
                      </div>
                      {act.description && (
                        <p className="text-xs text-slate-600 font-medium">{act.description}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
