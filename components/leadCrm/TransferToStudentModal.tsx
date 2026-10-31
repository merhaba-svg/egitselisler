import React, { useState } from 'react';
import { X, UserCheck, CheckCircle2, AlertCircle, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { Lead } from '../../types/leadCrmTypes';
import { LeadCrmService } from '../../services/leadCrmService';

interface TransferToStudentModalProps {
  isOpen: boolean;
  onClose: () => void;
  lead: Lead | null;
  onSuccess: (studentId: string) => void;
}

export const TransferToStudentModal: React.FC<TransferToStudentModalProps> = ({
  isOpen,
  onClose,
  lead,
  onSuccess
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen || !lead) return null;

  const handleTransfer = () => {
    setLoading(true);
    setError(null);
    try {
      const result = LeadCrmService.transferLeadToStudentSystem(lead.id);
      if (result.success && result.studentId) {
        onSuccess(result.studentId);
        onClose();
      } else {
        setError(result.message);
      }
    } catch (e: any) {
      setError(e.message || 'Aktarım başarısız oldu.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100">
        <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <UserCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">Öğrenci Sistemine Aktar</h3>
              <p className="text-xs text-slate-500 font-medium">Aday kaydını Öğrenci Koçluk CRM paneline aktarın</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {error && (
          <div className="mb-4 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-600" />
            <span>{error}</span>
          </div>
        )}

        <div className="space-y-4 mb-6">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2 text-xs">
            <div className="flex justify-between pb-1 border-b border-slate-200">
              <span className="text-slate-500 font-medium">Öğrenci:</span>
              <span className="font-bold text-slate-900">{lead.studentFirstName} {lead.studentLastName}</span>
            </div>
            <div className="flex justify-between pb-1 border-b border-slate-200">
              <span className="text-slate-500 font-medium">Sınıf & Okul:</span>
              <span className="font-semibold text-slate-800">{lead.classLevel} - {lead.school || 'Belirtilmedi'}</span>
            </div>
            <div className="flex justify-between pb-1 border-b border-slate-200">
              <span className="text-slate-500 font-medium">Veli:</span>
              <span className="font-semibold text-slate-800">{lead.parentName} ({lead.parentRelation}) - {lead.parentPhone}</span>
            </div>
            <div className="flex justify-between pb-1 border-b border-slate-200">
              <span className="text-slate-500 font-medium">Program:</span>
              <span className="font-bold text-brand-purple">
                {lead.registrationResult?.registeredProgram || lead.interestedPrograms.join(', ')}
              </span>
            </div>
            {lead.registrationResult?.tuitionFee && (
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Kayıt Ücreti:</span>
                <span className="font-black text-emerald-600">
                  {lead.registrationResult.tuitionFee.toLocaleString('tr-TR')} ₺ ({lead.registrationResult.paymentStatus || 'Ödeme Beklemede'})
                </span>
              </div>
            )}
          </div>

          <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-blue-900 text-xs space-y-1.5">
            <div className="flex items-center gap-1.5 font-bold text-blue-950">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <span>Aktarım Standartları</span>
            </div>
            <ul className="list-disc list-inside space-y-1 text-slate-700 pl-1">
              <li>Aday CRM kaydı <strong>silinmez</strong>, üzerine "Öğrenci Sistemine Aktarıldı" rozeti eklenir.</li>
              <li>Öğrenci Koçluk CRM paneline yeni bir aktif öğrenci profili açılır.</li>
              <li>Aynı aday mükerrer olarak ikinci kez aktarılamaz.</li>
            </ul>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
          >
            Vazgeç
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={handleTransfer}
            className="px-6 py-2.5 bg-emerald-600 text-white text-xs font-bold rounded-xl hover:bg-emerald-700 transition-all shadow-md flex items-center gap-2"
          >
            <UserCheck className="w-4 h-4" />
            <span>{loading ? 'Aktarılıyor...' : 'Öğrenci Sistemine Aktar'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
