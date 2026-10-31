import React, { useState, useEffect } from 'react';
import { 
  X, FileText, Send, MessageSquare, Mail, 
  Printer, CheckCircle2, DollarSign, Calendar, 
  MapPin, User, Phone, Building2, Tag, Percent, 
  Clock, ShieldAlert, Sparkles, Copy, ExternalLink 
} from 'lucide-react';
import { 
  NuttyProgram, 
  NuttyPackage, 
  NuttyProposal, 
  TargetCustomerTag, 
  NuttyProposalStatus 
} from '../../types/nuttyPricingTypes';
import { NuttyPricingService } from '../../services/nuttyPricingService';

interface NuttyProposalModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProgram: NuttyProgram | null;
  initialPackage: NuttyPackage | null;
  onSuccess: (proposal: NuttyProposal) => void;
  onOpenPdf: (proposal: NuttyProposal) => void;
}

export const NuttyProposalModal: React.FC<NuttyProposalModalProps> = ({
  isOpen,
  onClose,
  initialProgram,
  initialPackage,
  onSuccess,
  onOpenPdf
}) => {
  if (!isOpen) return null;

  const programs = NuttyPricingService.getPrograms();

  const [selectedProgramId, setSelectedProgramId] = useState<string>(
    initialProgram ? initialProgram.id : programs[0]?.id || 'bilim-gosterisi'
  );
  
  const currentProgram = programs.find(p => p.id === selectedProgramId) || programs[0];

  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    initialPackage ? initialPackage.id : currentProgram?.packages[0]?.id || ''
  );

  const currentPackage = currentProgram?.packages.find(p => p.id === selectedPackageId) || currentProgram?.packages[0];

  // Client Details Form
  const [clientName, setClientName] = useState<string>('');
  const [contactPerson, setContactPerson] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [eventDate, setEventDate] = useState<string>('');
  const [eventLocation, setEventLocation] = useState<string>('');
  const [targetTag, setTargetTag] = useState<TargetCustomerTag>('Özel Okul');
  const [participantCount, setParticipantCount] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  // Financials
  const standardPrice = currentPackage?.salesPrice || 0;
  const nuttyCost = currentPackage?.nuttyCost || 0;

  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [transportExpenseFee, setTransportExpenseFee] = useState<number>(0);
  const [status, setStatus] = useState<NuttyProposalStatus>('Teklif Hazırlandı');

  // Copied alert state
  const [copySuccess, setCopySuccess] = useState<string | null>(null);

  // When selected program changes, update package
  useEffect(() => {
    if (currentProgram && !currentProgram.packages.some(p => p.id === selectedPackageId)) {
      setSelectedPackageId(currentProgram.packages[0]?.id || '');
    }
  }, [selectedProgramId]);

  // Calculations
  const discountAmount = Math.round((standardPrice * discountPercent) / 100);
  const discountedPrice = Math.max(0, standardPrice - discountAmount);
  const subtotalBeforeKdv = discountedPrice + transportExpenseFee;
  const kdvAmount = Math.round(subtotalBeforeKdv * 0.20);
  const grandTotal = subtotalBeforeKdv + kdvAmount;

  // Internal admin calculations
  const netProfit = discountedPrice - nuttyCost;

  const generateProposalObject = (): Omit<NuttyProposal, 'id' | 'proposalNumber' | 'createdAt'> => {
    return {
      clientName: clientName.trim() || 'Değerli Müşterimiz',
      contactPerson: contactPerson.trim() || 'Yetkili',
      phone: phone.trim(),
      email: email.trim(),
      eventDate: eventDate || new Date().toISOString().split('T')[0],
      eventLocation: eventLocation.trim() || 'Kurum Etkinlik Alanı',
      targetTag,
      programId: currentProgram.id,
      programName: currentProgram.name,
      packageId: currentPackage?.id || '',
      packageName: `${currentPackage?.name || ''} (${currentPackage?.capacityOrShows || ''})`,
      participantCount: participantCount.trim() || currentPackage?.capacityOrShows || '',
      nuttyCost,
      standardSalesPrice: standardPrice,
      discountPercent,
      discountAmount,
      discountedPrice,
      kdvPercent: 20,
      kdvAmount,
      transportExpenseFee,
      grandTotal,
      internalExpenses: {
        transport: 0,
        operation: 0,
        venue: 0,
        other: 0
      },
      netProfit,
      notes: notes.trim(),
      status
    };
  };

  const handleSave = () => {
    if (!clientName.trim() && !phone.trim()) {
      alert('Lütfen en azından Müşteri/Kurum Adı veya Telefon numarasını giriniz.');
      return;
    }
    const propData = generateProposalObject();
    const saved = NuttyPricingService.createProposal(propData);
    onSuccess(saved);
    onClose();
  };

  const handleCreatePdf = () => {
    const propData = generateProposalObject();
    const tempProposal: NuttyProposal = {
      ...propData,
      id: `temp-${Date.now()}`,
      proposalNumber: `EIA-NS-DRAFT-${Date.now().toString().slice(-4)}`,
      createdAt: new Date().toISOString().split('T')[0]
    };
    onOpenPdf(tempProposal);
  };

  // WhatsApp Message Generator
  const generateWhatsAppText = () => {
    const dateStr = eventDate ? new Date(eventDate).toLocaleDateString('tr-TR') : 'Belirlenecek';
    return `*EĞİTSEL İŞLER AKADEMİSİ x NUTTY SCIENTISTS*
*ETKİNLİK VE FİYAT TEKLİFİ*

Sayın *${contactPerson || clientName || 'Yetkili'}*,
${clientName ? `*Kurum:* ${clientName}\n` : ''}
Nutty Scientists interaktif bilim programımız için hazırladığımız özel teklif detayları aşağıdadır:

🔬 *Program:* Nutty Scientists ${currentProgram.name}
📦 *Seçilen Paket:* ${currentPackage?.name} (${currentPackage?.capacityOrShows})
⏱️ *Süre:* ${currentPackage?.duration}
📅 *Planlanan Tarih:* ${dateStr}
📍 *Etkinlik Yeri:* ${eventLocation || 'Belirtilmedi'}
👥 *Katılımcı:* ${participantCount || currentPackage?.capacityOrShows}

💰 *Fiyat Özeti:*
• Paket Bedeli: ${NuttyPricingService.formatTL(standardPrice)} + KDV
${discountPercent > 0 ? `• Özel İndirim (%${discountPercent}): -${NuttyPricingService.formatTL(discountAmount)}\n• İndirimli Tutar: ${NuttyPricingService.formatTL(discountedPrice)} + KDV\n` : ''}${transportExpenseFee > 0 ? `• Lojistik/Ulaşım: ${NuttyPricingService.formatTL(transportExpenseFee)} + KDV\n` : ''}• KDV (%20): ${NuttyPricingService.formatTL(kdvAmount)}
⭐ *GENEL TOPLAM (KDV Dahil): ${NuttyPricingService.formatTL(grandTotal)}*

✨ *Pakete Dahil Hizmetler:*
${currentProgram.includes.slice(0, 4).map(i => `• ${i}`).join('\n')}

Detaylı bilgi ve rezervasyon onayı için bizimle iletişime geçebilirsiniz.

Eğitsel İşler Akademisi
🌐 www.egitselislerakademisi.com`;
  };

  const handleCopyWhatsApp = () => {
    const text = generateWhatsAppText();
    navigator.clipboard.writeText(text);
    setCopySuccess('WhatsApp teklif metni panoya kopyalandı!');
    setTimeout(() => setCopySuccess(null), 3000);
  };

  const handleOpenWhatsAppWeb = () => {
    const text = generateWhatsAppText();
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    const url = cleanPhone 
      ? `https://wa.me/${cleanPhone.startsWith('90') ? cleanPhone : '90' + cleanPhone.replace(/^0/, '')}?text=${encodeURIComponent(text)}`
      : `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  // Email Text Generator
  const generateEmailBody = () => {
    const dateStr = eventDate ? new Date(eventDate).toLocaleDateString('tr-TR') : 'Belirlenecek';
    return `Sayın ${contactPerson || clientName || 'Yetkili'},

Eğitsel İşler Akademisi ve Nutty Scientists iş birliğiyle gerçekleştireceğimiz interaktif bilim etkinliği için hazırlanan teklif detaylarımız aşağıda yer almaktadır.

ETKİNLİK DETAYLARI:
---------------------------------------------
Kurum/Müşteri: ${clientName || '-'}
Yetkili: ${contactPerson || '-'}
Program: Nutty Scientists ${currentProgram.name}
Paket: ${currentPackage?.name} (${currentPackage?.capacityOrShows})
Süre: ${currentPackage?.duration}
Tarih: ${dateStr}
Yer: ${eventLocation || '-'}
Katılımcı Kapasitesi: ${participantCount || currentPackage?.capacityOrShows}

FİYATLANDIRMA:
---------------------------------------------
Standart Paket Fiyatı: ${NuttyPricingService.formatTL(standardPrice)} + KDV
${discountPercent > 0 ? `Uygulanan İndirim: %${discountPercent} (-${NuttyPricingService.formatTL(discountAmount)})\nİndirimli Fiyat: ${NuttyPricingService.formatTL(discountedPrice)} + KDV\n` : ''}${transportExpenseFee > 0 ? `Lojistik / Ulaşım Bedeli: ${NuttyPricingService.formatTL(transportExpenseFee)} + KDV\n` : ''}KDV Tutarı (%20): ${NuttyPricingService.formatTL(kdvAmount)}
GENEL TOPLAM (KDV Dahil): ${NuttyPricingService.formatTL(grandTotal)}

PAKETE DAHİL OLANLAR:
---------------------------------------------
${currentProgram.includes.map(i => `- ${i}`).join('\n')}

Teklifimiz 15 gün süreyle geçerlidir. Onayınız durumunda kesin tarih rezervasyonu oluşturulacaktır.

Saygılarımızla,
Eğitsel İşler Akademisi
www.egitselislerakademisi.com`;
  };

  const handleOpenEmail = () => {
    const subject = `Nutty Scientists ${currentProgram.name} Teklifi - ${clientName || 'Eğitsel İşler Akademisi'}`;
    const body = generateEmailBody();
    const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Top Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-brand-purple to-brand-orange text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white/20 text-white flex items-center justify-center font-black shadow-xs">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-black leading-tight">Nutty Scientists Teklif Oluşturucu</h3>
              <p className="text-xs text-purple-100 font-medium">
                Müşteriye özel fiyatlandırma, PDF çıktısı ve CRM otomatik senkronizasyonu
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

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[75vh] overflow-y-auto">
          
          {/* Notification */}
          {copySuccess && (
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2 animate-bounce">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>{copySuccess}</span>
            </div>
          )}

          {/* SECTION 1: PROGRAM & PACKAGE SELECTOR */}
          <div className="p-5 rounded-2xl bg-purple-50/60 border border-purple-100 space-y-4">
            <h4 className="text-xs font-black uppercase tracking-wider text-brand-purple flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              <span>1. Program ve Paket Seçimi</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Program Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nutty Scientists Programı
                </label>
                <select
                  value={selectedProgramId}
                  onChange={(e) => setSelectedProgramId(e.target.value)}
                  className="w-full p-3 rounded-xl bg-white border border-purple-200 text-xs font-bold text-slate-800 focus:ring-2 focus:ring-brand-purple"
                >
                  {programs.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({NuttyPricingService.formatTLWithKdv(p.startingPrice)}'den başlayan)
                    </option>
                  ))}
                </select>
              </div>

              {/* Package Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Seçilen Paket
                </label>
                <select
                  value={selectedPackageId}
                  onChange={(e) => setSelectedPackageId(e.target.value)}
                  className="w-full p-3 rounded-xl bg-white border border-purple-200 text-xs font-bold text-slate-800 focus:ring-2 focus:ring-brand-purple"
                >
                  {currentProgram.packages.map((pkg) => (
                    <option key={pkg.id} value={pkg.id}>
                      {pkg.name} - {pkg.capacityOrShows} ({NuttyPricingService.formatTLWithKdv(pkg.salesPrice)})
                    </option>
                  ))}
                </select>
              </div>

            </div>
          </div>

          {/* SECTION 2: CUSTOMER / EVENT DETAILS */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-brand-orange" />
              <span>2. Müşteri & Etkinlik Bilgileri</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Müşteri / Kurum Adı *
                </label>
                <input
                  type="text"
                  placeholder="Örn: TED Koleji veya Merve Hanım"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-brand-purple"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Yetkili Kişi
                </label>
                <input
                  type="text"
                  placeholder="Örn: Ahmet Yılmaz (Müdür Yrd.)"
                  value={contactPerson}
                  onChange={(e) => setContactPerson(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-brand-purple"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Telefon Numarası
                </label>
                <input
                  type="text"
                  placeholder="05XX XXX XX XX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-brand-purple"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  E-posta Adresi
                </label>
                <input
                  type="email"
                  placeholder="ornek@okul.k12.tr"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-brand-purple"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Etkinlik Tarihi
                </label>
                <input
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-brand-purple"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Hedef Kategori / Etiket
                </label>
                <select
                  value={targetTag}
                  onChange={(e) => setTargetTag(e.target.value as TargetCustomerTag)}
                  className="w-full p-2.5 rounded-xl bg-white border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-brand-purple"
                >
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

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Etkinlik Yeri / Salon / Adres
                </label>
                <input
                  type="text"
                  placeholder="Örn: TED Koleji Konferans Salonu, Kadıköy / İstanbul"
                  value={eventLocation}
                  onChange={(e) => setEventLocation(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-brand-purple"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Tahmini Katılımcı Sayısı
                </label>
                <input
                  type="text"
                  placeholder="Örn: 250 Öğrenci veya 20 Çocuk"
                  value={participantCount}
                  onChange={(e) => setParticipantCount(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-white border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-brand-purple"
                />
              </div>

            </div>
          </div>

          {/* SECTION 3: PRICING, DISCOUNT & TOTAL (Section 9) */}
          <div className="p-5 rounded-2xl bg-slate-900 text-white space-y-4">
            <h4 className="text-xs font-black uppercase tracking-wider text-purple-300 flex items-center gap-1.5">
              <DollarSign className="w-4 h-4" />
              <span>3. Teklif Fiyat Hesaplama Tablosu</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Standart Satış Fiyatı */}
              <div className="p-3.5 rounded-xl bg-slate-800 border border-slate-700">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Standart Satış Fiyatı</span>
                <div className="text-base font-black text-white mt-1">
                  {NuttyPricingService.formatTL(standardPrice)} <span className="text-[10px] text-slate-400">+ KDV</span>
                </div>
              </div>

              {/* Özel İndirim % */}
              <div className="p-3.5 rounded-xl bg-slate-800 border border-slate-700">
                <label className="block text-[10px] font-bold text-amber-400 uppercase mb-1">
                  Özel İndirim (%)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={discountPercent}
                    onChange={(e) => setDiscountPercent(Math.min(100, Math.max(0, Number(e.target.value) || 0)))}
                    className="w-20 p-1.5 rounded-lg bg-slate-900 border border-amber-400/50 text-amber-300 text-sm font-black"
                  />
                  <span className="text-xs text-slate-300 font-bold">
                    (-{NuttyPricingService.formatTL(discountAmount)})
                  </span>
                </div>
              </div>

              {/* Ek Lojistik / Ulaşım */}
              <div className="p-3.5 rounded-xl bg-slate-800 border border-slate-700">
                <label className="block text-[10px] font-bold text-cyan-400 uppercase mb-1">
                  Ulaşım / Ek Hizmet (TL)
                </label>
                <input
                  type="number"
                  placeholder="0"
                  value={transportExpenseFee || ''}
                  onChange={(e) => setTransportExpenseFee(Number(e.target.value) || 0)}
                  className="w-full p-1.5 rounded-lg bg-slate-900 border border-slate-600 text-cyan-300 text-sm font-black"
                />
              </div>

              {/* KDV & Durum */}
              <div className="p-3.5 rounded-xl bg-slate-800 border border-slate-700">
                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
                  Teklif Durumu
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as NuttyProposalStatus)}
                  className="w-full p-1.5 rounded-lg bg-slate-900 border border-slate-600 text-xs font-bold text-white"
                >
                  <option value="Yeni Talep">Yeni Talep</option>
                  <option value="Görüşülecek">Görüşülecek</option>
                  <option value="Bilgi Verildi">Bilgi Verildi</option>
                  <option value="Teklif Hazırlandı">Teklif Hazırlandı</option>
                  <option value="Teklif Gönderildi">Teklif Gönderildi</option>
                  <option value="Pazarlık">Pazarlık</option>
                  <option value="Onaylandı">Onaylandı</option>
                  <option value="Etkinlik Planlandı">Etkinlik Planlandı</option>
                  <option value="Etkinlik Gerçekleşti">Etkinlik Gerçekleşti</option>
                  <option value="İptal">İptal</option>
                  <option value="Olumsuz">Olumsuz</option>
                </select>
              </div>

            </div>

            {/* Financial Summary Strip */}
            <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-xs text-slate-300">
                <div>İndirimli Tutar: <span className="font-bold text-white">{NuttyPricingService.formatTL(discountedPrice)} + KDV</span></div>
                <div>KDV Tutarı (%20): <span className="font-bold text-slate-400">{NuttyPricingService.formatTL(kdvAmount)}</span></div>
              </div>

              <div className="text-right">
                <div className="text-[10px] font-black uppercase text-emerald-400 tracking-wider">
                  Genel Toplam (KDV Dahil)
                </div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-400">
                  {NuttyPricingService.formatTL(grandTotal)}
                </div>
              </div>
            </div>

          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Özel Notlar & Şartlar (Teklif Metninde ve CRM'de Görünür)
            </label>
            <textarea
              rows={2}
              placeholder="Örn: 2 seans arası 30 dk ara verilecek. Ses sistemi okul tarafından temin edilecektir."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-medium focus:ring-2 focus:ring-brand-purple"
            />
          </div>

        </div>

        {/* ACTION BUTTONS (Section 9) */}
        <div className="p-5 bg-slate-100 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-bold text-xs hover:bg-slate-200 transition-all"
          >
            Vazgeç
          </button>

          {/* Export and Save Actions */}
          <div className="flex flex-wrap items-center gap-2">
            
            {/* WhatsApp Text */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleCopyWhatsApp}
                className="px-3.5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition-all flex items-center gap-1.5 shadow-xs"
                title="WhatsApp Teklif Metnini Kopyala"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>WhatsApp Metni</span>
              </button>

              <button
                type="button"
                onClick={handleOpenWhatsAppWeb}
                className="p-2.5 rounded-xl bg-emerald-700 text-white hover:bg-emerald-800 transition-all"
                title="Doğrudan WhatsApp'ta Aç"
              >
                <MessageSquare className="w-4 h-4" />
              </button>
            </div>

            {/* Email Text */}
            <button
              type="button"
              onClick={handleOpenEmail}
              className="px-3.5 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs hover:bg-blue-700 transition-all flex items-center gap-1.5 shadow-xs"
              title="E-posta Teklifi Gönder"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>E-posta Teklifi</span>
            </button>

            {/* PDF View */}
            <button
              type="button"
              onClick={handleCreatePdf}
              className="px-3.5 py-2.5 rounded-xl bg-rose-600 text-white font-bold text-xs hover:bg-rose-700 transition-all flex items-center gap-1.5 shadow-xs"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>PDF Teklif Oluştur</span>
            </button>

            {/* Main Save & Sync to CRM */}
            <button
              type="button"
              onClick={handleSave}
              className="px-6 py-2.5 rounded-xl bg-brand-purple text-white font-black text-xs hover:bg-brand-purple/90 transition-all shadow-md flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Teklifi Kaydet & CRM'e Aktar</span>
            </button>

          </div>

        </div>

      </div>
    </div>
  );
};
