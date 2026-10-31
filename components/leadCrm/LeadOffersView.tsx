import React from 'react';
import { DollarSign, Clock, CheckCircle2, AlertCircle, Percent, Plus } from 'lucide-react';
import { Lead } from '../../types/leadCrmTypes';
import { LeadCrmService } from '../../services/leadCrmService';

interface LeadOffersViewProps {
  onSelectLead: (leadId: string) => void;
  onOpenAddOffer: (lead: Lead) => void;
}

export const LeadOffersView: React.FC<LeadOffersViewProps> = ({
  onSelectLead,
  onOpenAddOffer
}) => {
  const allLeads = LeadCrmService.getAllLeads();
  
  // Aggregate all offers across leads
  const offersList: { lead: Lead; offer: any }[] = [];
  allLeads.forEach(lead => {
    (lead.offers || []).forEach(o => {
      offersList.push({ lead, offer: o });
    });
  });

  offersList.sort((a, b) => b.offer.offerDate.localeCompare(a.offer.offerDate));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900">Verilen Teklifler ({offersList.length})</h2>
          <p className="text-xs text-slate-500 font-medium">Adaylara sunulan fiyat teklifleri, indirimler ve kabul/red durumları</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6">
        {offersList.length === 0 ? (
          <div className="text-center py-12 text-slate-400 text-xs font-medium">
            Henüz verilmiş bir teklif bulunmuyor.
          </div>
        ) : (
          <div className="space-y-4">
            {offersList.map(({ lead, offer }) => (
              <div key={offer.id} className="p-5 rounded-2xl bg-emerald-50/40 border border-emerald-200 space-y-3">
                <div className="flex flex-wrap justify-between items-start gap-2">
                  <div>
                    <button
                      onClick={() => onSelectLead(lead.id)}
                      className="text-sm font-black text-slate-900 hover:text-brand-purple text-left inline-block"
                    >
                      {lead.studentFirstName} {lead.studentLastName} ({lead.classLevel})
                    </button>
                    <p className="text-xs text-brand-purple font-bold mt-0.5">{offer.program}</p>
                  </div>

                  <span className={`px-3 py-1 rounded-xl text-xs font-bold ${
                    offer.status === 'Kabul Edildi' ? 'bg-emerald-100 text-emerald-800' : offer.status === 'Reddedildi' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-900'
                  }`}>
                    {offer.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-white p-3 rounded-xl border border-emerald-100">
                  <div>
                    <span className="text-slate-400 block text-[10px]">Liste Fiyatı:</span>
                    <span className="line-through text-slate-500 font-semibold">{offer.regularPrice.toLocaleString('tr-TR')} ₺</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">İndirim:</span>
                    <span className="text-rose-600 font-bold">{offer.discountType} {offer.discountRate ? `(%${offer.discountRate})` : ''}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Net Teklif Fiyatı:</span>
                    <span className="text-emerald-700 font-black text-sm">{offer.finalPrice.toLocaleString('tr-TR')} ₺</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Ödeme:</span>
                    <span className="text-slate-800 font-bold">{offer.paymentOption}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center text-xs pt-1">
                  <span className="text-slate-500">Geçerlilik: {offer.validUntil || 'Belirtilmedi'}</span>
                  <button
                    onClick={() => onSelectLead(lead.id)}
                    className="text-xs font-bold text-brand-purple hover:underline"
                  >
                    Aday Detayına Git →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
