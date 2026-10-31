import React from 'react';
import { 
  LeadTemperature, 
  LeadStatus, 
  PreferredContactChannel,
  CallResult,
  AppointmentStatus,
  OfferStatus
} from '../../types/leadCrmTypes';
import { 
  Flame, 
  Sun, 
  CloudSun, 
  Snowflake, 
  Phone, 
  MessageCircle, 
  Mail, 
  Instagram, 
  Users, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  XCircle, 
  Sparkles,
  Award
} from 'lucide-react';

export const TemperatureBadge: React.FC<{ temperature: LeadTemperature; className?: string }> = ({ 
  temperature, 
  className = '' 
}) => {
  switch (temperature) {
    case 'Çok Sıcak':
      return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-700 border border-rose-200 shadow-sm ${className}`}>
          <Flame className="w-3.5 h-3.5 text-rose-600 animate-pulse" />
          <span>Çok Sıcak</span>
        </span>
      );
    case 'Sıcak':
      return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200 ${className}`}>
          <Sun className="w-3.5 h-3.5 text-amber-600" />
          <span>Sıcak</span>
        </span>
      );
    case 'Orta':
      return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 border border-blue-200 ${className}`}>
          <CloudSun className="w-3.5 h-3.5 text-blue-600" />
          <span>Orta</span>
        </span>
      );
    case 'Soğuk':
      return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200 ${className}`}>
          <Snowflake className="w-3.5 h-3.5 text-slate-500" />
          <span>Soğuk</span>
        </span>
      );
    default:
      return null;
  }
};

export const StatusBadge: React.FC<{ status: LeadStatus; className?: string }> = ({ 
  status, 
  className = '' 
}) => {
  let style = 'bg-slate-100 text-slate-700 border-slate-200';
  let icon = <Clock className="w-3.5 h-3.5" />;

  if (status === 'Yeni Aday' || status === 'İlk Arama Yapılacak') {
    style = 'bg-purple-100 text-brand-purple border-purple-200';
    icon = <Sparkles className="w-3.5 h-3.5 text-brand-purple" />;
  } else if (status === 'Kayıt Oldu') {
    style = 'bg-emerald-100 text-emerald-800 border-emerald-300 font-black';
    icon = <Award className="w-3.5 h-3.5 text-emerald-600" />;
  } else if (status === 'Kayıt Olmadı' || status === 'İlgilenmiyor') {
    style = 'bg-red-100 text-red-700 border-red-200';
    icon = <XCircle className="w-3.5 h-3.5 text-red-500" />;
  } else if (status === 'Teklif Verildi' || status === 'Karar Bekleniyor' || status === 'Kayıt Aşamasında') {
    style = 'bg-amber-100 text-amber-900 border-amber-300 font-bold';
    icon = <AlertCircle className="w-3.5 h-3.5 text-amber-600" />;
  } else if (status === 'Randevu Verildi' || status.includes('Ölçüm')) {
    style = 'bg-blue-100 text-blue-800 border-blue-200';
    icon = <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />;
  } else if (status.includes('Görüşme') || status.includes('Bilgi')) {
    style = 'bg-indigo-100 text-indigo-800 border-indigo-200';
    icon = <Clock className="w-3.5 h-3.5 text-indigo-600" />;
  }

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-semibold border ${style} ${className}`}>
      {icon}
      <span>{status}</span>
    </span>
  );
};

export const ChannelIcon: React.FC<{ channel?: PreferredContactChannel | string; className?: string }> = ({ 
  channel, 
  className = 'w-4 h-4' 
}) => {
  switch (channel) {
    case 'Telefon':
      return <Phone className={`${className} text-blue-600`} />;
    case 'WhatsApp':
      return <MessageCircle className={`${className} text-emerald-600`} />;
    case 'E-posta':
      return <Mail className={`${className} text-amber-600`} />;
    case 'Instagram':
      return <Instagram className={`${className} text-rose-600`} />;
    case 'Yüz Yüze':
      return <Users className={`${className} text-purple-600`} />;
    default:
      return <Phone className={`${className} text-slate-500`} />;
  }
};
