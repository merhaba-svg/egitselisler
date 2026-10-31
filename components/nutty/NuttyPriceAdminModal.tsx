import React, { useState, useEffect } from 'react';
import { 
  X, DollarSign, Percent, Calculator, 
  Save, RefreshCw, ShieldAlert, CheckCircle2, TrendingUp 
} from 'lucide-react';
import { NuttyProgram, NuttyPackage } from '../../types/nuttyPricingTypes';
import { NuttyPricingService } from '../../services/nuttyPricingService';

interface NuttyPriceAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
  program: NuttyProgram | null;
  pkg: NuttyPackage | null;
  onSuccess: () => void;
}

export const NuttyPriceAdminModal: React.FC<NuttyPriceAdminModalProps> = ({
  isOpen,
  onClose,
  program,
  pkg,
  onSuccess
}) => {
  if (!isOpen || !program || !pkg) return null;

  const [nuttyCost, setNuttyCost] = useState<number>(pkg.nuttyCost);
  const [profitMarginPercent, setProfitMarginPercent] = useState<number>(pkg.profitMarginPercent || 20);
  const [salesPrice, setSalesPrice] = useState<number>(pkg.salesPrice);
  const [kdvRate, setKdvRate] = useState<number>(20);

  // Extra expenses
  const [extraOperationExpense, setExtraOperationExpense] = useState<number>(pkg.extraOperationExpense || 0);
  const [transportExpense, setTransportExpense] = useState<number>(pkg.transportExpense || 0);
  const [venueExpense, setVenueExpense] = useState<number>(pkg.venueExpense || 0);
  const [otherExpense, setOtherExpense] = useState<number>(pkg.otherExpense || 0);

  // Synchronize when cost or profit margin changes
  useEffect(() => {
    const calculatedSales = Math.round(nuttyCost * (1 + profitMarginPercent / 100));
    setSalesPrice(calculatedSales);
  }, [nuttyCost, profitMarginPercent]);

  // Derived metrics
  const profitAmount = salesPrice - nuttyCost;
  const totalExtraExpenses = extraOperationExpense + transportExpense + venueExpense + otherExpense;
  const netProfit = profitAmount - totalExtraExpenses;
  const kdvAmount = Math.round(salesPrice * (kdvRate / 100));
  const kdvIncludedPrice = salesPrice + kdvAmount;

  const handleManualSalesPriceChange = (newSales: number) => {
    setSalesPrice(newSales);
    if (nuttyCost > 0) {
      const margin = Number((((newSales - nuttyCost) / nuttyCost) * 100).toFixed(1));
      setProfitMarginPercent(margin);
    }
  };

  const handleSave = () => {
    NuttyPricingService.updatePackagePricing(program.id, pkg.id, {
      nuttyCost,
      profitMarginPercent,
      salesPrice,
      extraOperationExpense,
      transportExpense,
      venueExpense,
      otherExpense
    });
    onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-slate-900 to-purple-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-500/30 text-purple-300 flex items-center justify-center font-black">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-black">Fiyat & Maliyet Yönetimi</h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-500 text-white">
                  Yönetici Paneli
                </span>
              </div>
              <p className="text-xs text-purple-200">
                {program.name} • {pkg.name} ({pkg.capacityOrShows})
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          
          {/* Security Notice */}
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200/80 text-amber-900 text-xs flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="leading-relaxed font-medium">
              Bu alandaki Nutty maliyetleri ve kâr marjları sadece yöneticilere gösterilir. Müşteri teklif sayfalarında kesinlikle gizlenir.
            </p>
          </div>

          {/* Pricing Row 1: Cost & Margin */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Nutty Maliyeti */}
            <div className="p-4 rounded-2xl bg-rose-50/70 border border-rose-100">
              <label className="block text-xs font-black text-rose-900 uppercase tracking-wider mb-1">
                Nutty Avantajlı Maliyeti (TL)
              </label>
              <div className="relative mt-1">
                <input
                  type="number"
                  value={nuttyCost}
                  onChange={(e) => setNuttyCost(Number(e.target.value) || 0)}
                  className="w-full pl-3 pr-10 py-2.5 rounded-xl bg-white border border-rose-200 text-sm font-black text-rose-900 focus:outline-hidden focus:ring-2 focus:ring-rose-500"
                />
                <span className="absolute right-3 top-2.5 text-xs font-bold text-rose-400">TL</span>
              </div>
              <p className="text-[11px] text-rose-700 mt-1.5 font-medium">
                Nutty Scientists kurumsal alış fiyatınız.
              </p>
            </div>

            {/* EIA Profit Margin */}
            <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-100">
              <label className="block text-xs font-black text-purple-900 uppercase tracking-wider mb-1">
                EİA Kâr Oranı (%)
              </label>
              <div className="relative mt-1">
                <input
                  type="number"
                  step="1"
                  value={profitMarginPercent}
                  onChange={(e) => setProfitMarginPercent(Number(e.target.value) || 0)}
                  className="w-full pl-3 pr-10 py-2.5 rounded-xl bg-white border border-purple-200 text-sm font-black text-purple-900 focus:outline-hidden focus:ring-2 focus:ring-purple-500"
                />
                <span className="absolute right-3 top-2.5 text-xs font-bold text-purple-400">%</span>
              </div>
              <p className="text-[11px] text-purple-700 mt-1.5 font-medium">
                Varsayılan oran: %20 (Kâr tutarı: +{NuttyPricingService.formatTL(profitAmount)})
              </p>
            </div>

          </div>

          {/* Pricing Row 2: EIA Sales Price */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Sales Price (KDV Hariç) */}
            <div className="p-4 rounded-2xl bg-slate-900 text-white">
              <label className="block text-xs font-black text-purple-300 uppercase tracking-wider mb-1">
                Müşteri Satış Fiyatı (KDV Hariç)
              </label>
              <div className="relative mt-1">
                <input
                  type="number"
                  value={salesPrice}
                  onChange={(e) => handleManualSalesPriceChange(Number(e.target.value) || 0)}
                  className="w-full pl-3 pr-10 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-base font-black text-emerald-400 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                />
                <span className="absolute right-3 top-2.5 text-xs font-bold text-slate-400">TL</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1.5">
                Formula: Maliyet × (1 + %{profitMarginPercent} / 100)
              </p>
            </div>

            {/* KDV Dahil Tutar */}
            <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200 flex flex-col justify-between">
              <div>
                <label className="block text-xs font-black text-slate-700 uppercase tracking-wider mb-1">
                  KDV Dahil Satış Tutarı (%{kdvRate})
                </label>
                <div className="text-xl font-black text-slate-900 mt-1">
                  {NuttyPricingService.formatTL(kdvIncludedPrice)}
                </div>
              </div>
              <div className="text-[11px] text-slate-500">
                KDV Tutarı: {NuttyPricingService.formatTL(kdvAmount)}
              </div>
            </div>

          </div>

          {/* Extra Operational Expenses Section */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-brand-orange" />
                <span>Ek Operasyonel Giderler (Opsiyonel)</span>
              </h4>
              <span className="text-xs font-bold text-slate-500">
                Toplam Gider: {NuttyPricingService.formatTL(totalExtraExpenses)}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Ulaşım Gideri</label>
                <input
                  type="number"
                  placeholder="0"
                  value={transportExpense || ''}
                  onChange={(e) => setTransportExpense(Number(e.target.value) || 0)}
                  className="w-full p-2 text-xs font-bold rounded-xl bg-white border border-slate-200"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Mekân / Salon</label>
                <input
                  type="number"
                  placeholder="0"
                  value={venueExpense || ''}
                  onChange={(e) => setVenueExpense(Number(e.target.value) || 0)}
                  className="w-full p-2 text-xs font-bold rounded-xl bg-white border border-slate-200"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Ek Operasyon</label>
                <input
                  type="number"
                  placeholder="0"
                  value={extraOperationExpense || ''}
                  onChange={(e) => setExtraOperationExpense(Number(e.target.value) || 0)}
                  className="w-full p-2 text-xs font-bold rounded-xl bg-white border border-slate-200"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">Diğer Gider</label>
                <input
                  type="number"
                  placeholder="0"
                  value={otherExpense || ''}
                  onChange={(e) => setOtherExpense(Number(e.target.value) || 0)}
                  className="w-full p-2 text-xs font-bold rounded-xl bg-white border border-slate-200"
                />
              </div>
            </div>
          </div>

          {/* NET PROFIT CARD (Section 7) */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-700 text-white shadow-lg flex items-center justify-between">
            <div>
              <div className="text-[11px] font-black uppercase tracking-wider text-emerald-100">
                Net Kazanç (Kâr - Ek Giderler)
              </div>
              <div className="text-2xl font-black mt-0.5">
                {NuttyPricingService.formatTL(netProfit)}
              </div>
              <p className="text-[11px] text-emerald-100 mt-1">
                Net Kazanç = Satış ({NuttyPricingService.formatTL(salesPrice)}) - Maliyet ({NuttyPricingService.formatTL(nuttyCost)}) {totalExtraExpenses > 0 ? `- Giderler (${NuttyPricingService.formatTL(totalExtraExpenses)})` : ''}
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-white flex-shrink-0">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-100 transition-all"
          >
            İptal
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-6 py-2.5 rounded-xl bg-brand-purple text-white font-bold text-xs hover:bg-brand-purple/90 transition-all shadow-md flex items-center gap-1.5"
          >
            <Save className="w-4 h-4" />
            <span>Fiyat Değişikliklerini Kaydet</span>
          </button>
        </div>

      </div>
    </div>
  );
};
