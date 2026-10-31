import React, { useState, useMemo } from 'react';
import { 
  Search, Filter, Plus, Phone, MessageCircle, MoreVertical, 
  Trash2, Edit3, Calendar, DollarSign, Award, X, Sparkles, 
  ChevronRight, RefreshCw, UserCheck, CheckCircle2 
} from 'lucide-react';
import { Lead, LeadFilterOptions } from '../../types/leadCrmTypes';
import { LeadCrmService } from '../../services/leadCrmService';
import { TemperatureBadge, StatusBadge } from './LeadBadges';

interface LeadListProps {
  onSelectLead: (leadId: string) => void;
  onEditLead: (lead: Lead) => void;
  onOpenNewLead: () => void;
  onOpenAddCall: (lead: Lead) => void;
  onOpenAddMeeting: (lead: Lead) => void;
  onOpenAddAppointment: (lead: Lead) => void;
  onOpenAddOffer: (lead: Lead) => void;
  onOpenTransferModal: (lead: Lead) => void;
  initialFilterStatus?: string;
  onRefresh: () => void;
}

export const LeadList: React.FC<LeadListProps> = ({
  onSelectLead,
  onEditLead,
  onOpenNewLead,
  onOpenAddCall,
  onOpenAddMeeting,
  onOpenAddAppointment,
  onOpenAddOffer,
  onOpenTransferModal,
  initialFilterStatus,
  onRefresh
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProgram, setSelectedProgram] = useState('');
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedStatus, setSelectedStatus] = useState(initialFilterStatus || '');
  const [selectedTemperature, setSelectedTemperature] = useState('');
  const [selectedSource, setSelectedSource] = useState('');
  const [selectedRegistration, setSelectedRegistration] = useState('');
  
  const [leadToDelete, setLeadToDelete] = useState<Lead | null>(null);

  const filteredLeads = useMemo(() => {
    return LeadCrmService.filterLeads({
      search: searchTerm,
      program: selectedProgram || undefined,
      classLevel: selectedClass || undefined,
      status: selectedStatus || undefined,
      temperature: selectedTemperature || undefined,
      source: selectedSource || undefined,
      registrationStatus: selectedRegistration || undefined
    });
  }, [searchTerm, selectedProgram, selectedClass, selectedStatus, selectedTemperature, selectedSource, selectedRegistration]);

  const handleDeleteConfirm = () => {
    if (leadToDelete) {
      LeadCrmService.deleteLead(leadToDelete.id);
      setLeadToDelete(null);
      onRefresh();
    }
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedProgram('');
    setSelectedClass('');
    setSelectedStatus('');
    setSelectedTemperature('');
    setSelectedSource('');
    setSelectedRegistration('');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Header & New Lead Button */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900">Tüm Adaylar & Görüşmeler ({filteredLeads.length})</h2>
          <p className="text-xs text-slate-500 font-medium">Kayıtlı tüm adayları filtreleyin, arayın ve aksiyon alın</p>
        </div>
        <button
          onClick={onOpenNewLead}
          className="px-5 py-2.5 rounded-2xl bg-brand-purple text-white font-bold text-xs hover:bg-brand-purple/90 transition-all shadow-md flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>Yeni Aday Ekle</span>
        </button>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {/* Search Box */}
          <div className="relative sm:col-span-2">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Öğrenci, veli adı, telefon, okul ara..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none"
            />
          </div>

          {/* Program Filter */}
          <div>
            <select
              value={selectedProgram}
              onChange={(e) => setSelectedProgram(e.target.value)}
              className="w-full px-3 py-2.5 rounded-2xl border border-slate-200 text-xs font-medium outline-none bg-white"
            >
              <option value="">Tüm Programlar</option>
              <option value="Fixoku">Fixoku Hızlı Okuma</option>
              <option value="Koçluğu">Öğrenci Koçluğu</option>
              <option value="LGS">LGS Koçluğu</option>
              <option value="TYT">TYT / AYT (YKS)</option>
              <option value="Yurtdışı">Yurtdışı Eğitim</option>
              <option value="Portfolyo">Portfolyo</option>
            </select>
          </div>

          {/* Sınıf Filter */}
          <div>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full px-3 py-2.5 rounded-2xl border border-slate-200 text-xs font-medium outline-none bg-white"
            >
              <option value="">Tüm Sınıflar</option>
              <option value="5. Sınıf">5. Sınıf</option>
              <option value="6. Sınıf">6. Sınıf</option>
              <option value="7. Sınıf">7. Sınıf</option>
              <option value="8. Sınıf">8. Sınıf (LGS)</option>
              <option value="9. Sınıf">9. Sınıf</option>
              <option value="10. Sınıf">10. Sınıf</option>
              <option value="11. Sınıf">11. Sınıf</option>
              <option value="12. Sınıf">12. Sınıf (YKS)</option>
              <option value="Mezun">Mezun</option>
              <option value="Üniversite">Üniversite</option>
            </select>
          </div>
        </div>

        {/* Secondary Row Filters */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          {/* Status Filter */}
          <div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium outline-none bg-white"
            >
              <option value="">Tüm Durumlar</option>
              <option value="Yeni Aday">Yeni Aday</option>
              <option value="İlk Arama Yapılacak">İlk Arama Yapılacak</option>
              <option value="Randevu Verildi">Randevu Verildi</option>
              <option value="Teklif Verildi">Teklif Verildi</option>
              <option value="Karar Bekleniyor">Karar Bekleniyor</option>
              <option value="Kayıt Oldu">Kayıt Oldu</option>
              <option value="Kayıt Olmadı">Kayıt Olmadı</option>
            </select>
          </div>

          {/* Temperature Filter */}
          <div>
            <select
              value={selectedTemperature}
              onChange={(e) => setSelectedTemperature(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium outline-none bg-white"
            >
              <option value="">Tüm Sıcaklıklar</option>
              <option value="Çok Sıcak">🔥 Çok Sıcak</option>
              <option value="Sıcak">☀️ Sıcak</option>
              <option value="Orta">🌤️ Orta</option>
              <option value="Soğuk">❄️ Soğuk</option>
            </select>
          </div>

          {/* Source Filter */}
          <div>
            <select
              value={selectedSource}
              onChange={(e) => setSelectedSource(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-medium outline-none bg-white"
            >
              <option value="">Tüm Kaynaklar</option>
              <option value="Instagram">Instagram</option>
              <option value="Google">Google</option>
              <option value="Web Sitesi">Web Sitesi</option>
              <option value="Veli Tavsiyesi">Veli Tavsiyesi</option>
              <option value="Öğretmen">Öğretmen</option>
              <option value="Fixoku Merkezi">Fixoku Merkezi</option>
            </select>
          </div>

          {/* Reset Filters */}
          <div className="flex items-center justify-end">
            <button
              onClick={handleResetFilters}
              className="text-xs font-bold text-slate-500 hover:text-rose-600 transition-colors flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" />
              <span>Filtreleri Temizle</span>
            </button>
          </div>
        </div>
      </div>

      {/* Leads Master Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3.5 px-4">Öğrenci & Sınıf</th>
                <th className="py-3.5 px-4">Veli & İletişim</th>
                <th className="py-3.5 px-4">İlgilendiği Program</th>
                <th className="py-3.5 px-4">Kaynak</th>
                <th className="py-3.5 px-4">Son İletişim / Takip</th>
                <th className="py-3.5 px-4">Durum</th>
                <th className="py-3.5 px-4">Sıcaklık</th>
                <th className="py-3.5 px-4 text-right">İşlemler</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-12 text-slate-400">
                    Arama kriterlerine uygun aday bulunamadı.
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead) => {
                  const cleanPhone = (lead.parentPhone || lead.studentPhone || '').replace(/[\s()-]/g, '');
                  const cleanWhatsapp = (lead.whatsappPhone || lead.parentPhone || '').replace(/[\s()-]/g, '');

                  return (
                    <tr key={lead.id} className="hover:bg-slate-50/80 transition-colors">
                      {/* Student & Grade */}
                      <td className="py-3.5 px-4">
                        <button
                          onClick={() => onSelectLead(lead.id)}
                          className="font-bold text-slate-900 hover:text-brand-purple text-left block"
                        >
                          {lead.studentFirstName} {lead.studentLastName}
                        </button>
                        <span className="text-[11px] text-slate-500 font-normal">
                          {lead.classLevel} {lead.school ? `• ${lead.school}` : ''}
                        </span>
                        {lead.isTransferredToStudentSystem && (
                          <span className="inline-block mt-0.5 px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                            ✓ Öğrenci Sisteminde
                          </span>
                        )}
                      </td>

                      {/* Parent & Phone */}
                      <td className="py-3.5 px-4 text-slate-700">
                        <span className="font-semibold block">{lead.parentName} ({lead.parentRelation})</span>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="text-[11px] text-slate-500">{lead.parentPhone}</span>
                          {cleanPhone && (
                            <a href={`tel:${cleanPhone}`} title="Ara" className="text-blue-600 hover:text-blue-800">
                              <Phone className="w-3 h-3" />
                            </a>
                          )}
                          {cleanWhatsapp && (
                            <a href={`https://wa.me/90${cleanWhatsapp.replace(/^0/, '')}`} target="_blank" rel="noreferrer" title="WhatsApp" className="text-emerald-600 hover:text-emerald-800">
                              <MessageCircle className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </td>

                      {/* Programs */}
                      <td className="py-3.5 px-4">
                        <span className="font-bold text-brand-purple block truncate max-w-[150px]" title={lead.interestedPrograms.join(', ')}>
                          {lead.interestedPrograms[0]}
                        </span>
                        {lead.interestedPrograms.length > 1 && (
                          <span className="text-[10px] text-slate-400">+{lead.interestedPrograms.length - 1} diğer</span>
                        )}
                      </td>

                      {/* Source */}
                      <td className="py-3.5 px-4 text-slate-600">
                        <span>{lead.leadSource}</span>
                        {lead.referenceName && (
                          <span className="block text-[10px] text-brand-purple font-semibold">Ref: {lead.referenceName}</span>
                        )}
                      </td>

                      {/* Last / Next Follow-up */}
                      <td className="py-3.5 px-4 text-slate-600">
                        <span className="block text-[11px]">Son: {lead.lastCallDate || lead.initialContactDate}</span>
                        {lead.nextCallDate ? (
                          <span className="text-[11px] font-bold text-brand-orange block">
                            Sonraki: {lead.nextCallDate}
                          </span>
                        ) : (
                          <span className="text-[10px] text-slate-400">Planlanmadı</span>
                        )}
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-4">
                        <StatusBadge status={lead.leadStatus} />
                      </td>

                      {/* Temperature */}
                      <td className="py-3.5 px-4">
                        <TemperatureBadge temperature={lead.leadTemperature} />
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => onSelectLead(lead.id)}
                            className="px-2.5 py-1.5 rounded-xl bg-purple-50 text-brand-purple hover:bg-brand-purple hover:text-white font-bold text-xs transition-all"
                            title="Detay Görüntüle"
                          >
                            İncele
                          </button>
                          
                          <button
                            onClick={() => onOpenAddCall(lead)}
                            className="p-1.5 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white transition-all"
                            title="Arama Ekle"
                          >
                            <Phone className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => onOpenAddMeeting(lead)}
                            className="p-1.5 rounded-xl bg-amber-50 text-amber-800 hover:bg-amber-600 hover:text-white transition-all"
                            title="Görüşme Ekle"
                          >
                            <Calendar className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => onEditLead(lead)}
                            className="p-1.5 rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition-all"
                            title="Düzenle"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => setLeadToDelete(lead)}
                            className="p-1.5 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white transition-all"
                            title="Sil"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {leadToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <h3 className="text-lg font-black text-slate-900">Aday Kaydını Sil</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              <strong>{leadToDelete.studentFirstName} {leadToDelete.studentLastName}</strong> adayına ait tüm arama, görüşme ve teklif kayıtları kalıcı olarak silinecektir. Bu işlemi onaylıyor musunuz?
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setLeadToDelete(null)}
                className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                Vazgeç
              </button>
              <button
                onClick={handleDeleteConfirm}
                className="px-5 py-2 bg-rose-600 text-white text-xs font-bold rounded-xl hover:bg-rose-700 shadow-md"
              >
                Evet, Sil
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
