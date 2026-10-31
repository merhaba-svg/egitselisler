import React, { useRef } from 'react';
import { 
  X, Printer, Download, Sparkles, CheckCircle2, 
  Calendar, MapPin, Phone, Mail, Building2, User 
} from 'lucide-react';
import { NuttyProposal } from '../../types/nuttyPricingTypes';
import { NuttyPricingService } from '../../services/nuttyPricingService';

interface NuttyPdfProposalModalProps {
  isOpen: boolean;
  onClose: () => void;
  proposal: NuttyProposal | null;
}

export const NuttyPdfProposalModal: React.FC<NuttyPdfProposalModalProps> = ({
  isOpen,
  onClose,
  proposal
}) => {
  if (!isOpen || !proposal) return null;

  const settings = NuttyPricingService.getSettings();
  const program = NuttyPricingService.getProgramById(proposal.programId);

  const handlePrint = () => {
    window.print();
  };

  const formattedDate = proposal.eventDate 
    ? new Date(proposal.eventDate).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
    : 'Belirlenecek';

  const proposalDate = proposal.createdAt
    ? new Date(proposal.createdAt).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
    : new Date().toLocaleDateString('tr-TR');

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto print:p-0 print:bg-white">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8 print:my-0 print:border-none print:shadow-none print:rounded-none">
        
        {/* Top Control Bar (Hidden on Print) */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            <h3 className="text-sm font-black">Resmi Teklif Formu Önizleme</h3>
            <span className="text-xs text-slate-400 font-mono">({proposal.proposalNumber})</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-brand-purple text-white hover:bg-brand-purple/90 font-bold text-xs transition-all flex items-center gap-1.5 shadow-xs"
            >
              <Printer className="w-4 h-4" />
              <span>Yazdır / PDF Olarak Kaydet</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Proposal Document Body */}
        <div className="p-8 sm:p-12 text-slate-800 space-y-8 bg-white font-sans print:p-8">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b-2 border-slate-900 pb-6 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-2xl font-black tracking-tight text-brand-purple">
                  EĞİTSEL İŞLER
                </span>
                <span className="text-2xl font-light tracking-widest text-slate-900">
                  AKADEMİSİ
                </span>
              </div>
              <p className="text-xs font-bold text-brand-orange uppercase tracking-wider">
                Nutty Scientists Yetkili Program & Etkinlik Çözüm Ortağı
              </p>
            </div>

            <div className="text-left sm:text-right">
              <div className="text-xs font-black uppercase text-slate-400 tracking-wider">
                Resmi Teklif Belgesi
              </div>
              <div className="text-base font-black text-slate-900 font-mono mt-0.5">
                {proposal.proposalNumber}
              </div>
              <div className="text-xs text-slate-500 font-medium mt-0.5">
                Tarih: {proposalDate}
              </div>
            </div>
          </div>

          {/* Client & Event Info Box */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-slate-50 p-6 rounded-2xl border border-slate-200">
            
            {/* Customer Details */}
            <div className="space-y-2">
              <div className="text-[11px] font-black uppercase tracking-wider text-slate-400">
                Müşteri / Kurum Bilgileri
              </div>
              <div className="text-base font-black text-slate-900">
                {proposal.clientName}
              </div>
              {proposal.contactPerson && (
                <div className="text-xs text-slate-600 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-slate-400" />
                  <span>Yetkili: <strong>{proposal.contactPerson}</strong></span>
                </div>
              )}
              {proposal.phone && (
                <div className="text-xs text-slate-600 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <span>Tel: {proposal.phone}</span>
                </div>
              )}
              {proposal.email && (
                <div className="text-xs text-slate-600 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span>E-posta: {proposal.email}</span>
                </div>
              )}
            </div>

            {/* Event Details */}
            <div className="space-y-2">
              <div className="text-[11px] font-black uppercase tracking-wider text-slate-400">
                Etkinlik & Organizasyon Detayları
              </div>
              <div className="text-xs text-slate-700 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-brand-purple" />
                <span>Etkinlik Tarihi: <strong>{formattedDate}</strong></span>
              </div>
              <div className="text-xs text-slate-700 flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-brand-orange flex-shrink-0 mt-0.5" />
                <span>Etkinlik Yeri: <strong>{proposal.eventLocation || 'Belirtilmedi'}</strong></span>
              </div>
              {proposal.participantCount && (
                <div className="text-xs text-slate-700">
                  Katılımcı / Seyirci: <strong>{proposal.participantCount}</strong>
                </div>
              )}
            </div>

          </div>

          {/* Program Scope & Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-brand-purple" />
              <h4 className="text-base font-black text-slate-900">
                Program Kapsamı: {proposal.programName}
              </h4>
            </div>

            <div className="p-5 rounded-2xl bg-purple-50/50 border border-purple-100 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-brand-purple uppercase tracking-wider">
                  Seçilen Paket: {proposal.packageName}
                </span>
                {program?.durationInfo && (
                  <span className="text-xs font-bold text-slate-600">
                    Süre: {program.durationInfo}
                  </span>
                )}
              </div>

              {program?.includes && program.includes.length > 0 && (
                <div>
                  <div className="text-[11px] font-black uppercase tracking-wider text-slate-500 mb-2">
                    Pakete Dahil Olan Hizmetler:
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {program.includes.map((inc, i) => (
                      <div key={i} className="text-xs text-slate-700 flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span className="leading-tight">{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Pricing Table (Strictly Sales Prices Only) */}
          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-500">
              Fiyatlandırma ve Ödeme Tablosu
            </h4>

            <div className="border border-slate-200 rounded-2xl overflow-hidden">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200 font-black text-slate-700 text-[11px]">
                    <th className="p-3.5">Hizmet / Açıklama</th>
                    <th className="p-3.5 text-center">Birim / Adet</th>
                    <th className="p-3.5 text-right">Birim Fiyat (KDV Hariç)</th>
                    <th className="p-3.5 text-right">Toplam Tutar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-3.5 font-bold text-slate-900">
                      {proposal.programName} - {proposal.packageName}
                      <div className="text-[11px] font-normal text-slate-500 mt-0.5">
                        İnteraktif Bilim Etkinliği Organizasyon Bedeli
                      </div>
                    </td>
                    <td className="p-3.5 text-center font-medium text-slate-700">1 Paket</td>
                    <td className="p-3.5 text-right font-medium text-slate-700">
                      {NuttyPricingService.formatTL(proposal.standardSalesPrice)}
                    </td>
                    <td className="p-3.5 text-right font-bold text-slate-900">
                      {NuttyPricingService.formatTL(proposal.standardSalesPrice)}
                    </td>
                  </tr>

                  {proposal.discountAmount > 0 && (
                    <tr className="bg-amber-50/50 text-amber-900">
                      <td className="p-3.5 font-bold" colSpan={3}>
                        Özel Kurumsal İndirim (%{proposal.discountPercent})
                      </td>
                      <td className="p-3.5 text-right font-black text-amber-700">
                        -{NuttyPricingService.formatTL(proposal.discountAmount)}
                      </td>
                    </tr>
                  )}

                  {proposal.transportExpenseFee && proposal.transportExpenseFee > 0 && (
                    <tr>
                      <td className="p-3.5 font-bold text-slate-900" colSpan={3}>
                        Lojistik, Ulaşım ve Kurulum Bedeli
                      </td>
                      <td className="p-3.5 text-right font-bold text-slate-900">
                        +{NuttyPricingService.formatTL(proposal.transportExpenseFee)}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>

              {/* Totals Box */}
              <div className="bg-slate-50 p-4 border-t border-slate-200 flex flex-col items-end space-y-1.5 text-xs">
                <div className="flex justify-between w-64 text-slate-600">
                  <span>Ara Toplam (KDV Hariç):</span>
                  <span className="font-bold text-slate-800">
                    {NuttyPricingService.formatTL(proposal.discountedPrice + (proposal.transportExpenseFee || 0))}
                  </span>
                </div>
                <div className="flex justify-between w-64 text-slate-600">
                  <span>KDV Tutarı (%{proposal.kdvPercent}):</span>
                  <span className="font-bold text-slate-800">
                    {NuttyPricingService.formatTL(proposal.kdvAmount)}
                  </span>
                </div>
                <div className="flex justify-between w-64 text-sm font-black text-brand-purple pt-2 border-t border-slate-300">
                  <span>GENEL TOPLAM:</span>
                  <span className="text-base text-brand-purple">
                    {NuttyPricingService.formatTL(proposal.grandTotal)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Notes & Terms */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100 text-xs text-slate-600">
            <div>
              <h5 className="font-black text-slate-800 uppercase tracking-wider text-[11px] mb-2">
                Teklif ve Rezervasyon Şartları
              </h5>
              <ul className="space-y-1 list-disc list-inside text-slate-600 leading-relaxed text-[11px]">
                {settings.termsConditions.map((term, i) => (
                  <li key={i}>{term}</li>
                ))}
              </ul>
            </div>

            {proposal.notes && (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h5 className="font-black text-slate-800 uppercase tracking-wider text-[11px] mb-1">
                  Özel Organizasyon Notları:
                </h5>
                <p className="text-slate-700 whitespace-pre-wrap leading-relaxed text-[11px]">
                  {proposal.notes}
                </p>
              </div>
            )}
          </div>

          {/* Signature & Approval Block */}
          <div className="pt-8 border-t-2 border-slate-200 grid grid-cols-2 gap-8 text-center text-xs">
            <div>
              <div className="font-black text-slate-900">Eğitsel İşler Akademisi</div>
              <div className="text-[11px] text-slate-500">Yetkili İmza & Kaşe</div>
              <div className="h-16 mt-2 border-b border-dashed border-slate-300 flex items-center justify-center text-slate-300 italic text-[10px]">
                E-İmzalı / Kaşeli
              </div>
            </div>

            <div>
              <div className="font-black text-slate-900">{proposal.clientName}</div>
              <div className="text-[11px] text-slate-500">Teklif Onayı & Müşteri İmza</div>
              <div className="h-16 mt-2 border-b border-dashed border-slate-300 flex items-center justify-center text-slate-300 italic text-[10px]">
                İmza / Onay
              </div>
            </div>
          </div>

          {/* Footer Contact */}
          <div className="text-center text-[10px] text-slate-400 pt-4 border-t border-slate-100">
            {settings.companyTitle} • {settings.companyWeb} • {settings.companyEmail} • {settings.companyPhone}
          </div>

        </div>

      </div>
    </div>
  );
};
