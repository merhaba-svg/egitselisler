import React from 'react';
import { CheckCircle, AlertCircle, Trash2, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

interface ToastProps {
  toast: ToastMessage | null;
  onClose: () => void;
}

export const ToastNotification: React.FC<ToastProps> = ({ toast, onClose }) => {
  if (!toast) return null;

  const bgStyles = {
    success: 'bg-emerald-600 text-white border-emerald-500',
    error: 'bg-rose-600 text-white border-rose-500',
    info: 'bg-blue-600 text-white border-blue-500'
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 animate-fade-in-up">
      <div className={`flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl border text-sm font-bold ${bgStyles[toast.type]}`}>
        {toast.type === 'success' && <CheckCircle className="w-5 h-5 shrink-0" />}
        {toast.type === 'error' && <AlertCircle className="w-5 h-5 shrink-0" />}
        {toast.type === 'info' && <AlertCircle className="w-5 h-5 shrink-0" />}
        <span>{toast.message}</span>
        <button
          onClick={onClose}
          className="ml-2 hover:opacity-75 transition-opacity cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

interface DeleteConfirmModalProps {
  isOpen: boolean;
  title: string;
  itemName: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  isOpen,
  title,
  itemName,
  onConfirm,
  onCancel
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
          <Trash2 className="w-6 h-6" />
        </div>
        
        <div className="text-center space-y-2">
          <h3 className="text-lg font-black text-slate-900">
            {title || 'Kaydı Silmek İstediğinize Emin Misiniz?'}
          </h3>
          <p className="text-sm font-medium text-slate-500">
            <span className="font-bold text-slate-700">"{itemName}"</span> kaydı kalıcı olarak silinecektir. Bu işlem geri alınamaz.
          </p>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-2.5 px-4 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 transition-colors cursor-pointer"
          >
            Vazgeç
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 py-2.5 px-4 rounded-xl bg-rose-600 text-white font-bold text-xs hover:bg-rose-700 shadow-md shadow-rose-200 transition-colors cursor-pointer flex items-center justify-center gap-1.5"
          >
            <Trash2 className="w-4 h-4" />
            Evet, Sil
          </button>
        </div>
      </div>
    </div>
  );
};

export const NotificationToast = ToastNotification;
export const ConfirmDeleteModal = DeleteConfirmModal;

