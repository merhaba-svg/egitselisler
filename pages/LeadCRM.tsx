import React, { useState, useEffect } from 'react';
import { 
  Users, Phone, Calendar, Clock, DollarSign, Award, 
  XCircle, BarChart3, Plus, Sparkles, LayoutDashboard, 
  ChevronRight, RefreshCw, CheckCircle2 
} from 'lucide-react';
import { Lead } from '../types/leadCrmTypes';
import { LeadCrmService } from '../services/leadCrmService';

import { LeadDashboard } from '../components/leadCrm/LeadDashboard';
import { LeadList } from '../components/leadCrm/LeadList';
import { LeadTodayCalls } from '../components/leadCrm/LeadTodayCalls';
import { LeadFollowups } from '../components/leadCrm/LeadFollowups';
import { LeadMeetingsView } from '../components/leadCrm/LeadMeetingsView';
import { LeadOffersView } from '../components/leadCrm/LeadOffersView';
import { LeadRegisteredView } from '../components/leadCrm/LeadRegisteredView';
import { LeadUnregisteredView } from '../components/leadCrm/LeadUnregisteredView';
import { LeadReportsView } from '../components/leadCrm/LeadReportsView';
import { LeadDetailView } from '../components/leadCrm/LeadDetailView';

import { QuickLeadModal } from '../components/leadCrm/QuickLeadModal';
import { LeadFormModal } from '../components/leadCrm/LeadFormModal';
import { TransferToStudentModal } from '../components/leadCrm/TransferToStudentModal';
import { 
  AddCallModal, 
  AddMeetingModal, 
  AddAppointmentModal, 
  AddOfferModal, 
  AddNoteModal, 
  RegistrationResultModal 
} from '../components/leadCrm/LeadSubModals';

type CRMTab = 
  | 'dashboard'
  | 'leads'
  | 'today-calls'
  | 'followups'
  | 'meetings'
  | 'offers'
  | 'registered'
  | 'unregistered'
  | 'reports';

interface LeadCRMProps {
  onNavigateToStudentCRM?: () => void;
}

export const LeadCRM: React.FC<LeadCRMProps> = ({ onNavigateToStudentCRM }) => {
  const [activeTab, setActiveTab] = useState<CRMTab>('dashboard');
  const [filterStatusParam, setFilterStatusParam] = useState<string | undefined>(undefined);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);

  // Modals state
  const [isQuickLeadOpen, setIsQuickLeadOpen] = useState(false);
  const [isFullFormOpen, setIsFullFormOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);

  const [leadForAction, setLeadForAction] = useState<Lead | null>(null);
  const [isAddCallOpen, setIsAddCallOpen] = useState(false);
  const [isAddMeetingOpen, setIsAddMeetingOpen] = useState(false);
  const [isAddAppointmentOpen, setIsAddAppointmentOpen] = useState(false);
  const [isAddOfferOpen, setIsAddOfferOpen] = useState(false);
  const [isAddNoteOpen, setIsAddNoteOpen] = useState(false);
  const [isRegistrationResultOpen, setIsRegistrationResultOpen] = useState(false);
  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);

  const [refreshKey, setRefreshKey] = useState(0);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const triggerRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  const selectedLead = selectedLeadId ? LeadCrmService.getLeadById(selectedLeadId) : null;

  const handleNavigateTab = (tab: string, filterStatus?: string) => {
    setSelectedLeadId(null);
    setFilterStatusParam(filterStatus);
    setActiveTab(tab as CRMTab);
  };

  const handleOpenEdit = (lead: Lead) => {
    setEditingLead(lead);
    setIsFullFormOpen(true);
  };

  const handleOpenAddCall = (lead: Lead) => {
    setLeadForAction(lead);
    setIsAddCallOpen(true);
  };

  const handleOpenAddMeeting = (lead: Lead) => {
    setLeadForAction(lead);
    setIsAddMeetingOpen(true);
  };

  const handleOpenAddAppointment = (lead: Lead) => {
    setLeadForAction(lead);
    setIsAddAppointmentOpen(true);
  };

  const handleOpenAddOffer = (lead: Lead) => {
    setLeadForAction(lead);
    setIsAddOfferOpen(true);
  };

  const handleOpenAddNote = (lead: Lead) => {
    setLeadForAction(lead);
    setIsAddNoteOpen(true);
  };

  const handleOpenRegistrationResult = (lead: Lead) => {
    setLeadForAction(lead);
    setIsRegistrationResultOpen(true);
  };

  const handleOpenTransferModal = (lead: Lead) => {
    setLeadForAction(lead);
    setIsTransferModalOpen(true);
  };

  const navItems = [
    { id: 'dashboard', label: 'CRM Özeti', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'leads', label: 'Tüm Adaylar', icon: <Users className="w-4 h-4" /> },
    { id: 'today-calls', label: 'Bugün Aranacaklar', icon: <Phone className="w-4 h-4" /> },
    { id: 'followups', label: 'Takip Listesi', icon: <Clock className="w-4 h-4" /> },
    { id: 'meetings', label: 'Görüşmeler', icon: <Calendar className="w-4 h-4" /> },
    { id: 'offers', label: 'Teklifler', icon: <DollarSign className="w-4 h-4" /> },
    { id: 'registered', label: 'Kayıt Olanlar', icon: <Award className="w-4 h-4" /> },
    { id: 'unregistered', label: 'Kayıt Olmayanlar', icon: <XCircle className="w-4 h-4" /> },
    { id: 'reports', label: 'Raporlar', icon: <BarChart3 className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pb-20">
      {/* Top Banner Navigation */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Main Top Header */}
          <div className="flex items-center justify-between py-3 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-brand-purple to-brand-orange text-white flex items-center justify-center font-black shadow-md">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-lg font-black text-slate-900 leading-tight">
                  Aday / Görüşme CRM
                </h1>
                <p className="text-[11px] text-slate-500 font-medium">
                  Eğitsel İşler Akademisi • Satış & Aday Takip Paneli
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href="#/nutty-scientists"
                className="px-3.5 py-2 rounded-xl bg-purple-50 text-brand-purple hover:bg-purple-100 text-xs font-bold transition-all border border-purple-200/80 flex items-center gap-1.5"
                title="Nutty Scientists STEAM Programları"
              >
                <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
                <span className="hidden sm:inline">Nutty Programları</span>
              </a>

              <button
                onClick={() => {
                  setEditingLead(null);
                  setIsQuickLeadOpen(true);
                }}
                className="px-3.5 py-2 rounded-xl bg-amber-100 text-amber-900 hover:bg-amber-200 text-xs font-bold transition-all flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-brand-purple" />
                <span className="hidden sm:inline">Hızlı Aday</span>
              </button>

              <button
                onClick={() => {
                  setEditingLead(null);
                  setIsFullFormOpen(true);
                }}
                className="px-4 py-2 rounded-xl bg-brand-purple text-white hover:bg-brand-purple/90 text-xs font-bold transition-all shadow-sm flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Yeni Aday Ekle</span>
              </button>
            </div>
          </div>

          {/* Sub Nav Links */}
          <div className="flex items-center gap-1 overflow-x-auto py-2 scrollbar-none">
            {navItems.map((item) => {
              const isActive = activeTab === item.id && !selectedLeadId;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setSelectedLeadId(null);
                    setFilterStatusParam(undefined);
                    setActiveTab(item.id as CRMTab);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
                    isActive
                      ? 'bg-purple-100 text-brand-purple'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

        </div>
      </div>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        
        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed top-20 right-6 z-50 p-4 rounded-2xl bg-slate-900 text-white text-xs font-bold shadow-2xl flex items-center gap-2 animate-bounce">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Dynamic Page Render */}
        {selectedLeadId && selectedLead ? (
          <LeadDetailView
            key={`detail-${selectedLead.id}-${refreshKey}`}
            lead={selectedLead}
            onBack={() => setSelectedLeadId(null)}
            onEdit={() => handleOpenEdit(selectedLead)}
            onOpenAddCall={() => handleOpenAddCall(selectedLead)}
            onOpenAddMeeting={() => handleOpenAddMeeting(selectedLead)}
            onOpenAddAppointment={() => handleOpenAddAppointment(selectedLead)}
            onOpenAddOffer={() => handleOpenAddOffer(selectedLead)}
            onOpenAddNote={() => handleOpenAddNote(selectedLead)}
            onOpenRegistrationResult={() => handleOpenRegistrationResult(selectedLead)}
            onOpenTransferModal={() => handleOpenTransferModal(selectedLead)}
            onRefresh={triggerRefresh}
          />
        ) : (
          <>
            {activeTab === 'dashboard' && (
              <LeadDashboard
                key={`dash-${refreshKey}`}
                onNavigateTab={handleNavigateTab}
                onSelectLead={(id) => setSelectedLeadId(id)}
                onOpenQuickLead={() => {
                  setEditingLead(null);
                  setIsQuickLeadOpen(true);
                }}
                onOpenNewLead={() => {
                  setEditingLead(null);
                  setIsFullFormOpen(true);
                }}
                onOpenAddCall={(lead) => handleOpenAddCall(lead)}
                onOpenAddMeeting={(lead) => handleOpenAddMeeting(lead)}
              />
            )}

            {activeTab === 'leads' && (
              <LeadList
                key={`list-${refreshKey}`}
                onSelectLead={(id) => setSelectedLeadId(id)}
                onEditLead={handleOpenEdit}
                onOpenNewLead={() => {
                  setEditingLead(null);
                  setIsFullFormOpen(true);
                }}
                onOpenAddCall={handleOpenAddCall}
                onOpenAddMeeting={handleOpenAddMeeting}
                onOpenAddAppointment={handleOpenAddAppointment}
                onOpenAddOffer={handleOpenAddOffer}
                onOpenTransferModal={handleOpenTransferModal}
                initialFilterStatus={filterStatusParam}
                onRefresh={triggerRefresh}
              />
            )}

            {activeTab === 'today-calls' && (
              <LeadTodayCalls
                key={`calls-${refreshKey}`}
                onSelectLead={(id) => setSelectedLeadId(id)}
                onOpenAddCall={handleOpenAddCall}
                onOpenAddMeeting={handleOpenAddMeeting}
              />
            )}

            {activeTab === 'followups' && (
              <LeadFollowups
                key={`followups-${refreshKey}`}
                onSelectLead={(id) => setSelectedLeadId(id)}
                onOpenAddCall={handleOpenAddCall}
              />
            )}

            {activeTab === 'meetings' && (
              <LeadMeetingsView
                key={`meetings-${refreshKey}`}
                onSelectLead={(id) => setSelectedLeadId(id)}
                onOpenAddMeeting={handleOpenAddMeeting}
              />
            )}

            {activeTab === 'offers' && (
              <LeadOffersView
                key={`offers-${refreshKey}`}
                onSelectLead={(id) => setSelectedLeadId(id)}
                onOpenAddOffer={handleOpenAddOffer}
              />
            )}

            {activeTab === 'registered' && (
              <LeadRegisteredView
                key={`registered-${refreshKey}`}
                onSelectLead={(id) => setSelectedLeadId(id)}
                onOpenTransferModal={handleOpenTransferModal}
              />
            )}

            {activeTab === 'unregistered' && (
              <LeadUnregisteredView
                key={`unregistered-${refreshKey}`}
                onSelectLead={(id) => setSelectedLeadId(id)}
              />
            )}

            {activeTab === 'reports' && (
              <LeadReportsView
                key={`reports-${refreshKey}`}
              />
            )}
          </>
        )}

      </main>

      {/* ALL SUB-MODALS */}
      <QuickLeadModal
        isOpen={isQuickLeadOpen}
        onClose={() => setIsQuickLeadOpen(false)}
        onSuccess={(created) => {
          showToast(`Aday "${created.studentFirstName} ${created.studentLastName}" başarıyla kaydedildi.`);
          triggerRefresh();
          setSelectedLeadId(created.id);
        }}
      />

      <LeadFormModal
        isOpen={isFullFormOpen}
        onClose={() => {
          setIsFullFormOpen(false);
          setEditingLead(null);
        }}
        initialLead={editingLead}
        onSuccess={(saved) => {
          showToast(`Aday "${saved.studentFirstName} ${saved.studentLastName}" kaydedildi.`);
          triggerRefresh();
          if (!selectedLeadId) {
            setSelectedLeadId(saved.id);
          }
        }}
      />

      <TransferToStudentModal
        isOpen={isTransferModalOpen}
        onClose={() => setIsTransferModalOpen(false)}
        lead={leadForAction}
        onSuccess={(studentId) => {
          showToast('Aday başarıyla Öğrenci Koçluk Sistemine aktarıldı.');
          triggerRefresh();
        }}
      />

      <AddCallModal
        isOpen={isAddCallOpen}
        onClose={() => setIsAddCallOpen(false)}
        lead={leadForAction}
        onSuccess={() => {
          showToast('Arama kaydı eklendi.');
          triggerRefresh();
        }}
      />

      <AddMeetingModal
        isOpen={isAddMeetingOpen}
        onClose={() => setIsAddMeetingOpen(false)}
        lead={leadForAction}
        onSuccess={() => {
          showToast('Görüşme kaydı eklendi.');
          triggerRefresh();
        }}
      />

      <AddAppointmentModal
        isOpen={isAddAppointmentOpen}
        onClose={() => setIsAddAppointmentOpen(false)}
        lead={leadForAction}
        onSuccess={() => {
          showToast('Randevu planlandı.');
          triggerRefresh();
        }}
      />

      <AddOfferModal
        isOpen={isAddOfferOpen}
        onClose={() => setIsAddOfferOpen(false)}
        lead={leadForAction}
        onSuccess={() => {
          showToast('Fiyat teklifi kaydedildi.');
          triggerRefresh();
        }}
      />

      <AddNoteModal
        isOpen={isAddNoteOpen}
        onClose={() => setIsAddNoteOpen(false)}
        lead={leadForAction}
        onSuccess={() => {
          showToast('Not eklendi.');
          triggerRefresh();
        }}
      />

      <RegistrationResultModal
        isOpen={isRegistrationResultOpen}
        onClose={() => setIsRegistrationResultOpen(false)}
        lead={leadForAction}
        onSuccess={() => {
          showToast('Kayıt sonucu güncellendi.');
          triggerRefresh();
        }}
      />
    </div>
  );
};
