import React, { useState } from 'react';
import { 
  FileText, Search, Filter, Calendar, 
  DollarSign, Building2, Phone, Mail, 
  Printer, MessageSquare, Trash2, CheckCircle2, 
  TrendingUp, ExternalLink, Sparkles, Tag 
} from 'lucide-react';
import { 
  NuttyProposal, 
  NuttyProposalStatus, 
  TargetCustomerTag 
} from '../../types/nuttyPricingTypes';
import { NuttyPricingService } from '../../services/nuttyPricingService';

interface NuttyOffersListProps {
  proposals: NuttyProposal[];
  isAdminView: boolean;
  onOpenPdf: (proposal: NuttyProposal) => void;
  onRefresh: () => void;
  onNavigateToCRM?: () => void;
}

export const NuttyOffersList: React.FC<NuttyOffersListProps> = ({
  proposals,
  isAdminView,
  onOpenPdf,
  onRefresh,
  onNavigateToCRM
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [tagFilter, setTagFilter] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const allStatuses: NuttyProposalStatus[] = [
    'Yeni Talep',
    'Görüşülecek',
    'Bilgi Verildi',
    'Teklif Hazırlandı',
    'Teklif Gönderildi',
    'Pazarlık',
    'Onaylandı',
    'Etkinlik Planlandı',
    'Etkinlik Gerçekleşti',
    'İptal',
    'Olumsuz'
  ];

  const filteredProposals = proposals.filter((p) => {
    const matchesSearch = 
      p.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.proposalNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.phone.includes(searchTerm) ||
      p.programName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    const matchesTag = tagFilter === 'all' || p.targetTag === tagFilter;

    return matchesSearch && matchesStatus && matchesTag;
  });

  const handleStatusChange = (id: string, newStatus: NuttyProposalStatus) => {
    NuttyPricingService.updateProposalStatus(id, newStatus);
    onRefresh();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Bu teklif kaydını silmek istediğinize emin misiniz?')) {
      NuttyPricingService.deleteProposal(id);
      onRefresh();
    }
  };

  const handleCopyWhatsApp = (proposal: NuttyProposal) => {
    const text = `*EĞİTSEL İŞLER AKADEMİSİ x NUTTY SCIENTISTS TEKLİFİ*
*Teklif No:* ${proposal.proposalNumber}
*Kurum:* ${proposal.clientName}
*Program:* ${proposal.programName} (${proposal.packageName})
*Tarih:* ${proposal.eventDate}
*Yer:* ${proposal.eventLocation}
*Tutar:* ${NuttyPricingService.formatTL(proposal.discountedPrice)} + KDV (Genel Toplam: ${NuttyPricingService.formatTL(proposal.grandTotal)})
Detaylı bilgi için: www.egitselislerakademisi.com`;

    navigator.clipboard.writeText(text);
    setCopiedId(proposal.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  // Status Badge Styling Helper
  const getStatusBadge = (status: NuttyProposalStatus) => {
    switch (status) {
      case 'Onaylandı':
      case 'Etkinlik Gerçekleşti':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'Etkinlik Planlandı':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Teklif Gönderildi':
      case 'Teklif Hazırlandı':
        return 'bg-purple-100 text-brand-purple border-purple-300';
      case 'Pazarlık':
      case 'Görüşülecek':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'İptal':
      case 'Olumsuz':
        return 'bg-rose-100 text-rose-800 border-rose-300';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-300';
    }
  };

  // Metrics summary
  const totalOffersCount = proposals.length;
  const totalVolumeTL = proposals.reduce((acc, curr) => acc + curr.discountedPrice, 0);
  const totalApprovedTL = proposals
    .filter(p => p.status === 'Onaylandı' || p.status === 'Etkinlik Planlandı' || p.status === 'Etkinlik Gerçekleşti')
    .reduce((acc, curr) => acc + curr.discountedPrice, 0);

  return (
    <div className="space-y-6">
      
      {/* Metric Cards Banner (Admin & General) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
            Toplam Hazırlanan Teklif
          </span>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
            {totalOffersCount} <span className="text-xs font-normal text-slate-400">Adet</span>
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-2xs">
          <span className="text-[10px] font-black uppercase tracking-wider text-purple-600">
            Toplam Teklif Hacmi (KDV Hariç)
          </span>
          <div className="text-2xl sm:text-3xl font-black text-brand-purple mt-1">
            {NuttyPricingService.formatTL(totalVolumeTL)}
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-700 text-white shadow-sm">
          <span className="text-[10px] font-black uppercase tracking-wider text-emerald-100">
            Onaylanan / Gerçekleşen Hacim
          </span>
          <div className="text-2xl sm:text-3xl font-black mt-1">
            {NuttyPricingService.formatTL(totalApprovedTL)}
          </div>
        </div>

      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-3">
        
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            placeholder="Kurum, yetkili, tel, program ara..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-brand-purple"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto">
          
          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700"
          >
            <option value="all">Tüm Durumlar</option>
            {allStatuses.map((st) => (
              <option key={st} value={st}>{st}</option>
            ))}
          </select>

          {/* Tag Filter */}
          <select
            value={tagFilter}
            onChange={(e) => setTagFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700"
          >
            <option value="all">Tüm Hedef Kitleler</option>
            <option value="Özel Okul">Özel Okul</option>
            <option value="Kolej">Kolej</option>
            <option value="Anaokulu">Anaokulu</option>
            <option value="Belediye">Belediye</option>
            <option value="AVM">AVM</option>
            <option value="Otel">Otel</option>
            <option value="Kids Club">Kids Club</option>
            <option value="Yaz Okulu">Yaz Okulu</option>
            <option value="Festival">Festival</option>
            <option value="Kurumsal Etkinlik">Kurumsal Etkinlik</option>
            <option value="Doğum Günü">Doğum Günü</option>
            <option value="Site Etkinliği">Site Etkinliği</option>
          </select>

        </div>

      </div>

      {/* Proposals List Cards */}
      {filteredProposals.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-3xl border border-slate-200">
          <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h4 className="text-sm font-bold text-slate-700">Kayıtlı Teklif Bulunamadı</h4>
          <p className="text-xs text-slate-400 mt-1">
            Arama kriterlerinize uygun teklif kaydı bulunmuyor.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredProposals.map((proposal) => {
            return (
              <div 
                key={proposal.id}
                className="p-5 bg-white rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-all flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4"
              >
                {/* Left Side: Client & Program info */}
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-black text-brand-purple bg-purple-50 px-2 py-0.5 rounded-md border border-purple-200">
                      {proposal.proposalNumber}
                    </span>
                    <h4 className="text-base font-black text-slate-900">
                      {proposal.clientName}
                    </h4>
                    {proposal.targetTag && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                        {proposal.targetTag}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
                    <div className="font-bold text-slate-800">
                      {proposal.programName} • <span className="font-normal text-slate-500">{proposal.packageName}</span>
                    </div>
                    {proposal.contactPerson && (
                      <div>Yetkili: <strong>{proposal.contactPerson}</strong></div>
                    )}
                    {proposal.phone && (
                      <div>Tel: <strong>{proposal.phone}</strong></div>
                    )}
                    {proposal.eventDate && (
                      <div>Tarih: <strong>{proposal.eventDate}</strong></div>
                    )}
                  </div>
                </div>

                {/* Middle: Financials & Admin stats */}
                <div className="flex flex-row sm:flex-col items-end justify-between sm:justify-center border-t sm:border-t-0 sm:border-l border-slate-100 pt-3 sm:pt-0 sm:pl-5 flex-shrink-0 w-full sm:w-auto">
                  <div className="text-right">
                    <div className="text-[10px] font-bold text-slate-400 uppercase">Satış Bedeli</div>
                    <div className="text-base font-black text-brand-purple">
                      {NuttyPricingService.formatTL(proposal.discountedPrice)} <span className="text-[10px] font-bold text-slate-500">+ KDV</span>
                    </div>
                    <div className="text-[11px] text-slate-500 font-medium">
                      Genel Toplam: {NuttyPricingService.formatTL(proposal.grandTotal)}
                    </div>
                  </div>

                  {isAdminView && (
                    <div className="text-[11px] text-emerald-700 font-black mt-1 text-right">
                      Net Kazanç: +{NuttyPricingService.formatTL(proposal.netProfit)}
                    </div>
                  )}
                </div>

                {/* Right: Status Dropdown & Action Buttons */}
                <div className="flex flex-wrap items-center gap-2 border-t lg:border-t-0 border-slate-100 pt-3 lg:pt-0 w-full lg:w-auto justify-end">
                  
                  {/* Status selector */}
                  <select
                    value={proposal.status}
                    onChange={(e) => handleStatusChange(proposal.id, e.target.value as NuttyProposalStatus)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-black border transition-all ${getStatusBadge(proposal.status)}`}
                  >
                    {allStatuses.map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>

                  {/* Print / PDF button */}
                  <button
                    onClick={() => onOpenPdf(proposal)}
                    className="p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-purple-100 hover:text-brand-purple transition-all"
                    title="PDF Teklif Belgesi"
                  >
                    <Printer className="w-4 h-4" />
                  </button>

                  {/* WhatsApp Copy */}
                  <button
                    onClick={() => handleCopyWhatsApp(proposal)}
                    className={`p-2 rounded-xl transition-all ${
                      copiedId === proposal.id
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-emerald-100 hover:text-emerald-700'
                    }`}
                    title="WhatsApp Metnini Kopyala"
                  >
                    {copiedId === proposal.id ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <MessageSquare className="w-4 h-4" />
                    )}
                  </button>

                  {/* Delete */}
                  <button
                    onClick={() => handleDelete(proposal.id)}
                    className="p-2 rounded-xl bg-slate-100 text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-all"
                    title="Teklifi Sil"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
