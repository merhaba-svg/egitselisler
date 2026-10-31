import React from 'react';
import { 
  Sparkles, FileText, CheckCircle2, TrendingUp, 
  DollarSign, Edit3, ShieldAlert, ArrowRight, MessageSquare 
} from 'lucide-react';
import { NuttyProgram, NuttyPackage } from '../../types/nuttyPricingTypes';
import { NuttyPricingService } from '../../services/nuttyPricingService';

interface NuttyPackageTableProps {
  program: NuttyProgram;
  isAdminView: boolean;
  onOpenProposal: (program: NuttyProgram, pkg: NuttyPackage) => void;
  onOpenEditPricing?: (program: NuttyProgram, pkg: NuttyPackage) => void;
}

export const NuttyPackageTable: React.FC<NuttyPackageTableProps> = ({
  program,
  isAdminView,
  onOpenProposal,
  onOpenEditPricing
}) => {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-100/80 border-b border-slate-200 text-[11px] font-black text-slate-600 uppercase tracking-wider">
            <th className="py-3.5 px-4 rounded-tl-xl">Seans / Format Adı</th>
            <th className="py-3.5 px-4">Kapasite / Katılımcı</th>
            <th className="py-3.5 px-4">Süre</th>
            <th className="py-3.5 px-4">Format Detayı</th>
            {isAdminView && (
              <>
                <th className="py-3.5 px-4 text-rose-700 bg-rose-50/70">
                  <div className="flex items-center gap-1">
                    <span>Nutty Maliyeti</span>
                    <ShieldAlert className="w-3 h-3" />
                  </div>
                </th>
                <th className="py-3.5 px-4 text-purple-700 bg-purple-50/70">EİA Kâr (%)</th>
                <th className="py-3.5 px-4 text-purple-700 bg-purple-50/70">Kâr Tutarı</th>
                <th className="py-3.5 px-4 text-emerald-700 bg-emerald-50/70">Net Kazanç</th>
                <th className="py-3.5 px-4 text-brand-purple font-black">
                  EİA Satış Fiyatı <span className="text-[10px] font-normal text-slate-500">(KDV Hariç)</span>
                </th>
              </>
            )}
            {!isAdminView && (
              <th className="py-3.5 px-4 text-brand-purple font-black">
                Teklif Durumu
              </th>
            )}
            <th className="py-3.5 px-4 text-right rounded-tr-xl">İşlem</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-xs">
          {program.packages.map((pkg) => {
            const profitAmount = pkg.salesPrice - pkg.nuttyCost;
            const extraExpenses = (pkg.extraOperationExpense || 0) + 
                                  (pkg.transportExpense || 0) + 
                                  (pkg.venueExpense || 0) + 
                                  (pkg.otherExpense || 0);
            const netProfit = profitAmount - extraExpenses;
            const kdvIncluded = Math.round(pkg.salesPrice * 1.20);

            return (
              <tr 
                key={pkg.id} 
                className="hover:bg-slate-50/80 transition-colors group"
              >
                {/* Package Name */}
                <td className="py-3.5 px-4 font-bold text-slate-900">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-900 font-extrabold">{pkg.name}</span>
                    {pkg.badge && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-100 text-amber-800 border border-amber-200">
                        {pkg.badge}
                      </span>
                    )}
                  </div>
                </td>

                {/* Capacity or Shows */}
                <td className="py-3.5 px-4 font-semibold text-slate-700">
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 font-bold inline-block">
                    {pkg.capacityOrShows}
                  </span>
                </td>

                {/* Duration */}
                <td className="py-3.5 px-4 font-medium text-slate-600">
                  {pkg.duration}
                </td>

                {/* Details */}
                <td className="py-3.5 px-4 text-slate-600 max-w-xs">
                  <span className="line-clamp-2 text-[11px] leading-relaxed">
                    {pkg.details || 'Standart profesyonel Nutty Scientists içerik akışı.'}
                  </span>
                </td>

                {/* ADMIN COLUMNS (ONLY VISIBLE TO ADMIN) */}
                {isAdminView ? (
                  <>
                    <td className="py-3.5 px-4 font-bold text-rose-700 bg-rose-50/40">
                      {NuttyPricingService.formatTL(pkg.nuttyCost)}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-purple-700 bg-purple-50/40">
                      %{pkg.profitMarginPercent}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-purple-700 bg-purple-50/40">
                      +{NuttyPricingService.formatTL(profitAmount)}
                    </td>
                    <td className="py-3.5 px-4 font-black text-emerald-700 bg-emerald-50/40">
                      {NuttyPricingService.formatTL(netProfit)}
                      {extraExpenses > 0 && (
                        <div className="text-[10px] text-slate-500 font-normal">
                          (Gider: -{NuttyPricingService.formatTL(extraExpenses)})
                        </div>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-black text-brand-purple">
                          {NuttyPricingService.formatTL(pkg.salesPrice)} <span className="text-[10px] font-bold text-slate-500">+ KDV</span>
                        </span>
                        <span className="text-[10px] text-slate-400 font-medium">
                          (KDV Dahil: {NuttyPricingService.formatTL(kdvIncluded)})
                        </span>
                      </div>
                    </td>
                  </>
                ) : (
                  /* CUSTOMER VIEW: NO PRICE, INSTEAD SHOW PROPOSAL AVAILABILITY */
                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-purple-50 text-brand-purple font-extrabold text-[11px] border border-purple-100">
                      <Sparkles className="w-3 h-3 text-brand-orange" />
                      <span>Kuruma Özel Teklif</span>
                    </span>
                  </td>
                )}

                {/* Actions */}
                <td className="py-3.5 px-4 text-right">
                  <div className="flex items-center justify-end gap-1.5">
                    {isAdminView && onOpenEditPricing && (
                      <button
                        onClick={() => onOpenEditPricing(program, pkg)}
                        className="p-2 rounded-xl bg-slate-100 text-slate-600 hover:bg-purple-100 hover:text-brand-purple transition-all"
                        title="Fiyat ve Gider Düzenle"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      onClick={() => onOpenProposal(program, pkg)}
                      className="px-3.5 py-2 rounded-xl bg-brand-purple text-white hover:bg-brand-purple/90 font-bold text-xs transition-all shadow-xs flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>{isAdminView ? 'Teklif Oluştur' : 'Bilgi & Teklif İste'}</span>
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
