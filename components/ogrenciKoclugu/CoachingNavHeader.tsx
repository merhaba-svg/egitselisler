import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  UserPlus, 
  CalendarCheck, 
  CalendarDays, 
  Target, 
  CheckSquare, 
  GraduationCap, 
  BarChart3, 
  TrendingUp, 
  Compass, 
  HeartHandshake, 
  FileText, 
  Award, 
  FolderDown, 
  Archive,
  Search,
  ChevronDown,
  Sparkles,
  Globe2
} from 'lucide-react';
import { CoachingMenuTab, ExtendedCoachingStudent } from './types';

interface CoachingNavHeaderProps {
  activeTab: CoachingMenuTab | string;
  onSelectTab: (tab: any) => void;
  students?: ExtendedCoachingStudent[];
  selectedStudentId?: string | null;
  onSelectStudent?: (id: string | null) => void;
  onOpenNewStudentModal?: () => void;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
}

const MENU_ITEMS: { id: CoachingMenuTab | any; label: string; icon: React.ElementType; badge?: string }[] = [
  { id: 'panel', label: 'Koçluk Paneli', icon: LayoutDashboard },
  { id: 'ogrenciler', label: 'Öğrenciler', icon: Users },
  { id: 'yurt_disi_kocluk', label: 'Yurt Dışı Üniversite Hazırlık', icon: Globe2, badge: '17 Adım' },
  { id: 'yeni_ogrenci', label: 'Yeni Öğrenci', icon: UserPlus, badge: '+' },
  { id: 'gorusmeler', label: 'Görüşmeler', icon: CalendarCheck },
  { id: 'haftalik_plan', label: 'Haftalık Plan', icon: CalendarDays },
  { id: 'hedefler', label: 'Hedefler', icon: Target },
  { id: 'gorevler', label: 'Görevler / Ödevler', icon: CheckSquare },
  { id: 'akademik_takip', label: 'Akademik Takip', icon: GraduationCap },
  { id: 'denemeler', label: 'Deneme Sınavları', icon: BarChart3 },
  { id: 'gelisim_alanlari', label: 'Gelişim Alanları', icon: TrendingUp },
  { id: 'potansiyel_kesif', label: 'Potansiyel Keşif', icon: Compass },
  { id: 'veli_gorusmeleri', label: 'Veli Görüşmeleri', icon: HeartHandshake },
  { id: 'veli_raporlari', label: 'Veli Raporları', icon: FileText },
  { id: 'gelisim_raporlari', label: 'Gelişim Raporları', icon: Award },
  { id: 'formlar', label: 'Formlar & Araçlar', icon: FolderDown },
  { id: 'arsiv', label: 'Arşiv', icon: Archive },
];

export const CoachingNavHeader: React.FC<CoachingNavHeaderProps> = ({
  activeTab,
  onSelectTab,
  students = [],
  selectedStudentId = null,
  onSelectStudent = (_id?: string | null) => {},
  onOpenNewStudentModal = () => {},
  searchQuery = '',
  onSearchChange = (_q?: string) => {}
}) => {
  const safeStudents = students || [];
  const activeStudents = safeStudents.filter(s => !s.isArchived);
  const selectedStudent = safeStudents.find(s => s.id === selectedStudentId);

  return (
    <div id="coaching-nav-header" className="bg-white border-b border-slate-200 sticky top-32 z-30 shadow-xs">
      {/* Top Banner with Search and Actions */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Title & Brand indicator */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-600 to-orange-500 flex items-center justify-center text-white shadow-md shadow-orange-500/20 shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-black text-slate-900 tracking-tight">
                Öğrenci Koçluğu Portalı
              </h1>
              <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-orange-100 text-orange-700 border border-orange-200">
                <Sparkles className="w-2.5 h-2.5" /> BNO Kariyer Sistemi
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              Eğitsel İşler Akademisi • Bütünsel Öğrenci Gelişim & Takip Sistemi
            </p>
          </div>
        </div>

        {/* Student Selector + Search + New Student Button */}
        <div className="flex flex-wrap items-center justify-end gap-2.5 w-full md:w-auto">
          
          {/* Quick Active Student Selector */}
          <div className="relative flex items-center">
            <label htmlFor="student-selector" className="sr-only">Öğrenci Seç</label>
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors">
              <span className="text-[11px] text-slate-400">Aktif Öğrenci:</span>
              <select
                id="student-selector"
                value={selectedStudentId || ''}
                onChange={(e) => onSelectStudent(e.target.value || null)}
                className="bg-transparent font-bold text-slate-900 border-none outline-none cursor-pointer pr-4"
              >
                <option value="">Tüm Öğrenciler ({activeStudents.length})</option>
                {activeStudents.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.studentName} ({s.studentGrade})
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 pointer-events-none -ml-3" />
            </div>
          </div>

          {/* Quick Search */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Öğrenci veya konu ara..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-orange-500 focus:outline-none transition-colors w-40 sm:w-56"
            />
          </div>

          {/* New Student CTA */}
          <button
            id="btn-add-new-student-header"
            onClick={onOpenNewStudentModal}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-black shadow-sm shadow-orange-600/20 transition-all hover:shadow-md cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Yeni Öğrenci</span>
          </button>
        </div>
      </div>

      {/* 16 Sub-Menu Tabs Horizontal Navigation Bar */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-100 overflow-x-auto scrollbar-none py-1.5">
        <div className="flex items-center gap-1 min-w-max">
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`coaching-tab-${item.id}`}
                onClick={() => onSelectTab(item.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold transition-all duration-200 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-orange-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
                {item.badge && (
                  <span className={`text-[10px] font-black px-1.5 py-0.2 rounded-full ${isActive ? 'bg-orange-500 text-white' : 'bg-slate-200 text-slate-700'}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Student Filter Context Bar if a student is actively selected */}
      {selectedStudent && (
        <div className="bg-orange-50/80 border-t border-orange-100 px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-slate-700 font-medium">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
            <span>Seçili Odak Öğrenci:</span>
            <span className="font-extrabold text-slate-900">{selectedStudent.studentName}</span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-600 font-semibold">{selectedStudent.studentGrade}</span>
            <span className="text-slate-400">•</span>
            <span className="text-orange-700 font-bold bg-orange-100/80 px-2 py-0.5 rounded-md text-[11px]">
              {selectedStudent.thisWeekPriority || 'Hedef Takibi'}
            </span>
          </div>
          <button
            onClick={() => onSelectStudent(null)}
            className="text-[11px] font-bold text-orange-700 hover:text-orange-900 underline cursor-pointer"
          >
            Tüm Öğrencileri Göster
          </button>
        </div>
      )}
    </div>
  );
};
