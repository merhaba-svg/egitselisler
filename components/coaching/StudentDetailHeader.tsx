import React from 'react';
import { Student } from '../../types';
import { 
  User, GraduationCap, Phone, Mail, Calendar, 
  Target, Award, Clock, ArrowLeft, ShieldCheck, HeartHandshake
} from 'lucide-react';

interface Props {
  student: Student;
  onBack?: () => void;
  onUpdateField?: (field: keyof Student, value: any) => void;
}

export const StudentDetailHeader: React.FC<Props> = ({ student, onBack }) => {
  return (
    <div className="bg-gradient-to-r from-brand-purple via-purple-900 to-slate-900 text-white p-6 sm:p-8 lg:p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden border border-white/10">
      {/* Background ambient orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/15 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl -mb-32 pointer-events-none"></div>

      <div className="relative z-10 space-y-6">
        {/* Top bar with back button & badge */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {onBack && (
              <button 
                onClick={onBack}
                className="p-2.5 bg-white/10 hover:bg-white/20 rounded-2xl transition-all text-white flex items-center gap-2 text-xs font-bold uppercase tracking-wider backdrop-blur-md"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Listeye Dön</span>
              </button>
            )}
            <span className="px-3.5 py-1.5 bg-brand-orange text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-full shadow-lg">
              ÖĞRENCİ KOÇLUK TAKİP SİSTEMİ
            </span>
            <span className="px-3 py-1 bg-white/10 text-brand-yellow text-[10px] font-bold uppercase tracking-widest rounded-full border border-brand-yellow/20">
              {student.programName || 'BNO Başarı & Kariyer Programı'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1.5 rounded-full text-xs font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>Koç: {student.assignedCoach || 'Ferzan Yuka'}</span>
            </div>
            <span className={`px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-wider ${
              student.statusTag === 'Tamamlandı' ? 'bg-emerald-500 text-white' :
              student.statusTag === 'Takip Gerekli' ? 'bg-red-500 text-white' :
              student.statusTag === 'Görüşme Sürecinde' ? 'bg-purple-600 text-white' :
              'bg-brand-orange text-white'
            }`}>
              {student.statusTag || 'Aktif Koçluk'}
            </span>
          </div>
        </div>

        {/* Student Main Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Avatar & Name */}
          <div className="lg:col-span-5 flex items-center gap-5">
            <div className="relative">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-white text-brand-purple flex items-center justify-center text-3xl sm:text-4xl font-black shadow-2xl border-4 border-white/20">
                {student.studentName ? student.studentName.charAt(0).toUpperCase() : 'Ö'}
              </div>
              <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-emerald-500 text-white rounded-full flex items-center justify-center border-2 border-slate-900 shadow-md" title="Aktif Öğrenci">
                <HeartHandshake className="w-3.5 h-3.5" />
              </div>
            </div>
            
            <div className="space-y-1.5">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white uppercase italic leading-none">
                {student.studentName}
              </h1>
              <div className="flex flex-wrap items-center gap-2 text-xs text-purple-200 font-medium">
                <span className="flex items-center gap-1 font-bold text-white">
                  <GraduationCap className="w-3.5 h-3.5 text-brand-yellow" />
                  {student.studentSchool || 'Okul Belirtilmedi'}
                </span>
                <span>•</span>
                <span className="bg-white/10 px-2 py-0.5 rounded-md font-bold">{student.studentGrade || '11. Sınıf'}</span>
                {student.studentAge && (
                  <>
                    <span>•</span>
                    <span>{student.studentAge} Yaş</span>
                  </>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-300 pt-1">
                {student.studentPhone && (
                  <span className="flex items-center gap-1">
                    <Phone className="w-3 h-3 text-emerald-400" />
                    {student.studentPhone}
                  </span>
                )}
                {student.studentEmail && (
                  <span className="flex items-center gap-1">
                    <Mail className="w-3 h-3 text-blue-300" />
                    {student.studentEmail}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Targets Block */}
          <div className="lg:col-span-4 bg-white/5 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/10 space-y-2">
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-brand-yellow">
              <Target className="w-3.5 h-3.5" />
              <span>AKADEMİK HEDEFLER</span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Hedef Sınav</p>
                <p className="font-bold text-white mt-0.5">{student.targetExam || 'YKS 2027 (TYT/AYT)'}</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Hedef Üniversite</p>
                <p className="font-bold text-white mt-0.5 truncate">{student.targetUniversity || 'İTÜ / ODTÜ / TUM'}</p>
              </div>
              <div className="col-span-2">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Hedef Bölüm / Meslek</p>
                <p className="font-bold text-brand-orange mt-0.5">{student.targetMajor || 'Bilgisayar Mühendisliği'}</p>
              </div>
            </div>
          </div>

          {/* Veli & Session Dates Block */}
          <div className="lg:col-span-3 bg-white/5 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/10 space-y-2">
            <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest text-brand-yellow">
              <div className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" />
                <span>VELİ BİLGİSİ</span>
              </div>
            </div>
            <div className="text-xs space-y-1">
              <p className="font-bold text-white">{student.parentName || 'Veli Belirtilmedi'}</p>
              <p className="text-[11px] text-slate-300 flex items-center gap-1">
                <Phone className="w-3 h-3 text-brand-orange" />
                {student.parentPhone || '-'}
              </p>
            </div>
            <div className="pt-2 border-t border-white/10 grid grid-cols-2 gap-2 text-[10px]">
              <div>
                <span className="text-slate-400 block font-medium">Son Görüşme:</span>
                <span className="text-white font-bold">{student.lastSessionDate || '07 Ağustos 2026'}</span>
              </div>
              <div>
                <span className="text-brand-orange block font-bold">Sonraki Görüşme:</span>
                <span className="text-brand-yellow font-black">{student.nextMeetingDate || '21 Ağustos 2026'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
