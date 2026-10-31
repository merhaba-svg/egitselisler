import React, { useState, useEffect } from 'react';
import { 
  X, BookOpen, Users, Calendar, Sparkles, FileText, CheckCircle2, 
  Clock, Plus, Search, Filter, MessageSquare, Award, Edit3, Trash2,
  ChevronRight, Shield, AlertCircle, Bookmark, Star, Phone, Mail, Check
} from 'lucide-react';
import { 
  BookClubMember, 
  BookClubBook, 
  BookClubMeeting, 
  BookClubAgeGroup, 
  BookClubBookStatus, 
  BookClubMemberStatus 
} from '../../types/bookClubTypes';
import { BookClubService } from '../../services/bookClubService';

interface BookClubAdminModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type AdminTab = 'members' | 'groups' | 'books' | 'meetings' | 'activities' | 'attendance' | 'notes';

export const BookClubAdminModal: React.FC<BookClubAdminModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('members');
  const [members, setMembers] = useState<BookClubMember[]>([]);
  const [books, setBooks] = useState<BookClubBook[]>([]);
  const [meetings, setMeetings] = useState<BookClubMeeting[]>([]);
  const activities = BookClubService.getActivities();

  // Filters
  const [groupFilter, setGroupFilter] = useState<'all' | 'ortaokul' | 'lise'>('all');
  const [memberStatusFilter, setMemberStatusFilter] = useState<'all' | BookClubMemberStatus>('all');
  const [bookStatusFilter, setBookStatusFilter] = useState<'all' | BookClubBookStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals / sub forms
  const [showAddMember, setShowAddMember] = useState(false);
  const [showAddBook, setShowAddBook] = useState(false);
  const [showAddMeeting, setShowAddMeeting] = useState(false);
  const [selectedMember, setSelectedMember] = useState<BookClubMember | null>(null);
  const [editingNotesId, setEditingNotesId] = useState<string | null>(null);
  const [tempAdminNote, setTempAdminNote] = useState('');
  const [tempModeratorNote, setTempModeratorNote] = useState('');

  // Form states
  const [newMemberForm, setNewMemberForm] = useState({
    studentName: '',
    age: '14',
    grade: '8. Sınıf',
    group: 'ortaokul' as BookClubAgeGroup,
    parentName: '',
    phone: '',
    email: '',
    favoriteGenres: '',
    previousClubExperience: false,
    notes: '',
    adminNotes: '',
    moderatorNotes: ''
  });

  const [newBookForm, setNewBookForm] = useState({
    title: '',
    author: '',
    ageGroup: 'Ortaokul' as 'Ortaokul' | 'Lise' | 'Tümü',
    theme: '',
    startDate: '',
    endDate: '',
    discussionDate: '',
    status: 'Planlandı' as BookClubBookStatus,
    pagesCount: 150,
    description: '',
    discussionQuestions: '',
    creativeActivity: 'Sen Olsaydın?'
  });

  const [newMeetingForm, setNewMeetingForm] = useState({
    date: '',
    time: '19:00 - 20:30',
    group: 'Ortaokul' as 'Ortaokul' | 'Lise',
    bookId: '',
    bookTitle: '',
    moderator: 'Elif Sena Aydın (Karşılaştırmalı Edebiyat 3. Sınıf)',
    questions: '',
    activity: 'Karakter Mahkemesi',
    locationOrPlatform: 'Akademi Seminer Salonu & Hibrit Zoom',
    status: 'Planlandı' as const
  });

  const refreshData = () => {
    setMembers(BookClubService.getMembers());
    setBooks(BookClubService.getBooks());
    setMeetings(BookClubService.getMeetings());
  };

  useEffect(() => {
    if (isOpen) {
      refreshData();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const filteredMembers = members.filter(m => {
    const matchesGroup = groupFilter === 'all' || m.group === groupFilter;
    const matchesStatus = memberStatusFilter === 'all' || m.attendanceStatus === memberStatusFilter;
    const matchesSearch = searchQuery === '' || 
      m.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.parentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.phone.includes(searchQuery);
    return matchesGroup && matchesStatus && matchesSearch;
  });

  const filteredBooks = books.filter(b => {
    const matchesStatus = bookStatusFilter === 'all' || b.status === bookStatusFilter;
    return matchesStatus;
  });

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMemberForm.studentName || !newMemberForm.parentName) return;

    BookClubService.addMember({
      studentName: newMemberForm.studentName,
      age: newMemberForm.age,
      grade: newMemberForm.grade,
      group: newMemberForm.group,
      parentName: newMemberForm.parentName,
      phone: newMemberForm.phone,
      email: newMemberForm.email,
      favoriteGenres: newMemberForm.favoriteGenres.split(',').map(s => s.trim()).filter(Boolean),
      previousClubExperience: newMemberForm.previousClubExperience,
      notes: newMemberForm.notes,
      adminNotes: newMemberForm.adminNotes,
      moderatorNotes: newMemberForm.moderatorNotes
    });

    refreshData();
    setShowAddMember(false);
    setNewMemberForm({
      studentName: '',
      age: '14',
      grade: '8. Sınıf',
      group: 'ortaokul',
      parentName: '',
      phone: '',
      email: '',
      favoriteGenres: '',
      previousClubExperience: false,
      notes: '',
      adminNotes: '',
      moderatorNotes: ''
    });
  };

  const handleAddBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBookForm.title || !newBookForm.author) return;

    BookClubService.addBook({
      title: newBookForm.title,
      author: newBookForm.author,
      ageGroup: newBookForm.ageGroup,
      theme: newBookForm.theme,
      startDate: newBookForm.startDate || new Date().toISOString().split('T')[0],
      endDate: newBookForm.endDate || new Date().toISOString().split('T')[0],
      discussionDate: newBookForm.discussionDate || new Date().toISOString().split('T')[0],
      status: newBookForm.status,
      pagesCount: Number(newBookForm.pagesCount) || 100,
      description: newBookForm.description,
      discussionQuestions: newBookForm.discussionQuestions.split('\n').map(s => s.trim()).filter(Boolean),
      creativeActivity: newBookForm.creativeActivity
    });

    refreshData();
    setShowAddBook(false);
  };

  const handleAddMeeting = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMeetingForm.bookTitle || !newMeetingForm.date) return;

    BookClubService.addMeeting({
      date: newMeetingForm.date,
      time: newMeetingForm.time,
      group: newMeetingForm.group,
      bookId: newMeetingForm.bookId || 'custom',
      bookTitle: newMeetingForm.bookTitle,
      participantIds: members.filter(m => m.group === (newMeetingForm.group === 'Ortaokul' ? 'ortaokul' : 'lise')).map(m => m.id),
      moderator: newMeetingForm.moderator,
      questions: newMeetingForm.questions.split('\n').map(s => s.trim()).filter(Boolean),
      activity: newMeetingForm.activity,
      status: newMeetingForm.status,
      locationOrPlatform: newMeetingForm.locationOrPlatform
    });

    refreshData();
    setShowAddMeeting(false);
  };

  const handleSaveNotes = (memberId: string) => {
    BookClubService.updateMember(memberId, {
      adminNotes: tempAdminNote,
      moderatorNotes: tempModeratorNote
    });
    refreshData();
    setEditingNotesId(null);
  };

  const updateMemberStatus = (memberId: string, status: BookClubMemberStatus) => {
    BookClubService.updateMember(memberId, { attendanceStatus: status });
    refreshData();
  };

  const updateBookStatus = (bookId: string, status: BookClubBookStatus) => {
    BookClubService.updateBook(bookId, { status });
    refreshData();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative z-10 w-full max-w-6xl max-h-[92vh] bg-white rounded-3xl shadow-2xl border border-purple-100 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-4 sm:p-6 bg-gradient-to-r from-purple-900 via-brand-purple to-purple-950 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20 shadow-inner">
              <BookOpen className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-black tracking-tight">
                  Kitap Kulübü Yönetimi
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-purple-950 font-black text-[10px] uppercase tracking-wider">
                  Admin & Moderatör Portalı
                </span>
              </div>
              <p className="text-xs text-purple-200 font-medium">
                Oku • Düşün • Konuş | Üye, Kitap, Buluşma ve Katılım Takibi
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="p-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white transition-colors"
              title="Kapat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1.5 p-2 px-4 sm:px-6 bg-slate-50 border-b border-slate-200/80 overflow-x-auto shrink-0">
          {[
            { id: 'members', label: 'Üyeler', icon: <Users className="w-4 h-4" />, count: members.length },
            { id: 'groups', label: 'Gruplar', icon: <Filter className="w-4 h-4" /> },
            { id: 'books', label: 'Kitaplar', icon: <Bookmark className="w-4 h-4" />, count: books.length },
            { id: 'meetings', label: 'Buluşmalar', icon: <Calendar className="w-4 h-4" />, count: meetings.length },
            { id: 'activities', label: 'Etkinlikler', icon: <Sparkles className="w-4 h-4" />, count: activities.length },
            { id: 'attendance', label: 'Katılım Takibi', icon: <CheckCircle2 className="w-4 h-4" /> },
            { id: 'notes', label: 'Moderatör & Notlar', icon: <MessageSquare className="w-4 h-4" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as AdminTab)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-brand-purple text-white shadow-xs'
                  : 'text-slate-600 hover:text-brand-purple hover:bg-slate-200/60'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span className={`px-1.5 py-0.2 text-[10px] rounded-full font-black ${
                  activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
                }`}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto bg-slate-50/50">
          
          {/* TAB 1: ÜYELER */}
          {activeTab === 'members' && (
            <div className="space-y-4">
              {/* Toolbar */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs">
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <div className="relative flex-1 sm:w-64">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Öğrenci, veli veya tel ara..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-brand-purple"
                    />
                  </div>

                  <select
                    value={groupFilter}
                    onChange={(e) => setGroupFilter(e.target.value as any)}
                    className="text-xs py-1.5 px-2.5 rounded-xl border border-slate-200 bg-white font-semibold text-slate-700"
                  >
                    <option value="all">Tüm Gruplar</option>
                    <option value="ortaokul">Ortaokul (6-8)</option>
                    <option value="lise">Lise (9-12)</option>
                  </select>

                  <select
                    value={memberStatusFilter}
                    onChange={(e) => setMemberStatusFilter(e.target.value as any)}
                    className="text-xs py-1.5 px-2.5 rounded-xl border border-slate-200 bg-white font-semibold text-slate-700"
                  >
                    <option value="all">Tüm Durumlar</option>
                    <option value="Yeni Başvuru">Yeni Başvuru</option>
                    <option value="Aktif">Aktif</option>
                    <option value="Pasif">Pasif</option>
                    <option value="Tamamladı">Tamamladı</option>
                  </select>
                </div>

                <button
                  onClick={() => setShowAddMember(true)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-brand-purple text-white hover:bg-purple-800 text-xs font-bold transition-all shadow-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>Yeni Üye Ekle</span>
                </button>
              </div>

              {/* Members Table */}
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 font-bold uppercase tracking-wider text-[10px]">
                      <tr>
                        <th className="p-3.5 pl-4">Öğrenci</th>
                        <th className="p-3.5">Grup / Sınıf</th>
                        <th className="p-3.5">Veli & İletişim</th>
                        <th className="p-3.5">Okuduğu Kitaplar</th>
                        <th className="p-3.5">Katılım Durumu</th>
                        <th className="p-3.5">Son Buluşma</th>
                        <th className="p-3.5 text-right pr-4">İşlemler</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                      {filteredMembers.map((member) => (
                        <tr key={member.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="p-3.5 pl-4">
                            <div className="flex items-center gap-2.5">
                              <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-black text-xs text-white ${
                                member.group === 'ortaokul' ? 'bg-orange-500' : 'bg-purple-600'
                              }`}>
                                {member.studentName.charAt(0)}
                              </div>
                              <div>
                                <div className="font-bold text-slate-900">{member.studentName}</div>
                                <div className="text-[10px] text-slate-400">{member.age} Yaş • Kayıt: {member.createdAt}</div>
                              </div>
                            </div>
                          </td>

                          <td className="p-3.5">
                            <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                              member.group === 'ortaokul' 
                                ? 'bg-orange-100 text-orange-700 border border-orange-200' 
                                : 'bg-purple-100 text-purple-700 border border-purple-200'
                            }`}>
                              {member.group.toUpperCase()} • {member.grade}
                            </span>
                          </td>

                          <td className="p-3.5">
                            <div>
                              <div className="font-semibold text-slate-900">{member.parentName}</div>
                              <div className="text-[11px] text-slate-500 flex items-center gap-2">
                                <span>{member.phone}</span>
                              </div>
                            </div>
                          </td>

                          <td className="p-3.5">
                            {member.booksRead.length > 0 ? (
                              <div className="flex flex-wrap gap-1">
                                {member.booksRead.map((b, i) => (
                                  <span key={i} className="px-2 py-0.5 bg-slate-100 rounded-md text-[10px] font-bold text-slate-700">
                                    {b}
                                  </span>
                                ))}
                              </div>
                            ) : (
                              <span className="text-[11px] text-slate-400 italic">Henüz kitap tamamlanmadı</span>
                            )}
                          </td>

                          <td className="p-3.5">
                            <select
                              value={member.attendanceStatus}
                              onChange={(e) => updateMemberStatus(member.id, e.target.value as any)}
                              className={`text-[11px] font-bold py-1 px-2 rounded-lg border focus:outline-none ${
                                member.attendanceStatus === 'Aktif' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                                member.attendanceStatus === 'Yeni Başvuru' ? 'bg-amber-50 text-amber-700 border-amber-200 font-black' :
                                member.attendanceStatus === 'Tamamladı' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                                'bg-slate-100 text-slate-600 border-slate-200'
                              }`}
                            >
                              <option value="Yeni Başvuru">Yeni Başvuru</option>
                              <option value="Aktif">Aktif</option>
                              <option value="Pasif">Pasif</option>
                              <option value="Tamamladı">Tamamladı</option>
                            </select>
                          </td>

                          <td className="p-3.5 text-[11px] text-slate-500">
                            {member.lastMeetingDate || '-'}
                          </td>

                          <td className="p-3.5 text-right pr-4">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => {
                                  setSelectedMember(member);
                                  setEditingNotesId(member.id);
                                  setTempAdminNote(member.adminNotes || '');
                                  setTempModeratorNote(member.moderatorNotes || '');
                                }}
                                className="p-1.5 rounded-lg text-slate-500 hover:text-brand-purple hover:bg-slate-100"
                                title="Notları Düzenle"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => {
                                  if (confirm(`${member.studentName} kaydını silmek istediğinize emin misiniz?`)) {
                                    BookClubService.deleteMember(member.id);
                                    refreshData();
                                  }
                                }}
                                className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50"
                                title="Sil"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: GRUPLAR */}
          {activeTab === 'groups' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Ortaokul Grubu Card */}
              <div className="bg-white rounded-3xl p-6 border border-orange-200/80 shadow-xs relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full blur-2xl pointer-events-none" />
                
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-800 font-black text-xs">
                    6.–8. SINIFLAR
                  </span>
                  <span className="text-xs font-bold text-slate-400">
                    {members.filter(m => m.group === 'ortaokul').length} Kayıtlı Üye
                  </span>
                </div>

                <h3 className="text-xl font-black text-slate-900 mb-2">
                  Ortaokul Kitap Kulübü
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">
                  Okuma sevgisi aşılama, hikayeyi kavrama, karakter analizi ve düşüncelerini özgürce sözlü ifade etme odaklı grup.
                </p>

                <div className="p-4 rounded-2xl bg-orange-50/50 border border-orange-100 space-y-2 mb-4">
                  <div className="text-xs font-bold text-slate-800">Şu An Okunan Kitap:</div>
                  <div className="flex items-center justify-between text-xs font-semibold text-orange-950">
                    <span>Küçük Prens (Antoine de Saint-Exupéry)</span>
                    <span className="text-[10px] px-2 py-0.5 bg-orange-200/60 rounded-md font-bold">26 Eylül Buluşma</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold text-slate-700">Gruptaki Öğrenciler:</div>
                  <div className="space-y-1 max-h-40 overflow-y-auto">
                    {members.filter(m => m.group === 'ortaokul').map((m) => (
                      <div key={m.id} className="flex items-center justify-between p-2 rounded-xl bg-slate-50 text-xs">
                        <span className="font-bold text-slate-900">{m.studentName} ({m.grade})</span>
                        <span className="text-[10px] text-slate-500">{m.attendanceStatus}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Lise Grubu Card */}
              <div className="bg-white rounded-3xl p-6 border border-purple-200/80 shadow-xs relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl pointer-events-none" />
                
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-800 font-black text-xs">
                    9.–12. SINIFLAR
                  </span>
                  <span className="text-xs font-bold text-slate-400">
                    {members.filter(m => m.group === 'lise').length} Kayıtlı Üye
                  </span>
                </div>

                <h3 className="text-xl font-black text-slate-900 mb-2">
                  Lise Kitap & Fikir Kulübü
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed mb-4">
                  Kimlik, adalet, distopya, felsefe ve toplum temalarında eleştirel analiz, fikir savunma ve entelektüel derinlik odaklı grup.
                </p>

                <div className="p-4 rounded-2xl bg-purple-50/50 border border-purple-100 space-y-2 mb-4">
                  <div className="text-xs font-bold text-slate-800">Şu An Okunan Kitap:</div>
                  <div className="flex items-center justify-between text-xs font-semibold text-purple-950">
                    <span>Hayvan Çiftliği (George Orwell)</span>
                    <span className="text-[10px] px-2 py-0.5 bg-purple-200/60 rounded-md font-bold">23 Eylül Buluşma</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold text-slate-700">Gruptaki Öğrenciler:</div>
                  <div className="space-y-1 max-h-40 overflow-y-auto">
                    {members.filter(m => m.group === 'lise').map((m) => (
                      <div key={m.id} className="flex items-center justify-between p-2 rounded-xl bg-slate-50 text-xs">
                        <span className="font-bold text-slate-900">{m.studentName} ({m.grade})</span>
                        <span className="text-[10px] text-slate-500">{m.attendanceStatus}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: KİTAPLAR */}
          {activeTab === 'books' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-500">Durum Filtresi:</span>
                  <select
                    value={bookStatusFilter}
                    onChange={(e) => setBookStatusFilter(e.target.value as any)}
                    className="text-xs py-1.5 px-3 rounded-xl border border-slate-200 font-semibold"
                  >
                    <option value="all">Tüm Kitaplar ({books.length})</option>
                    <option value="Okunuyor">Okunuyor</option>
                    <option value="Planlandı">Planlandı</option>
                    <option value="Tartışma Bekliyor">Tartışma Bekliyor</option>
                    <option value="Tamamlandı">Tamamlandı</option>
                  </select>
                </div>

                <button
                  onClick={() => setShowAddBook(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-purple text-white hover:bg-purple-800 text-xs font-bold transition-all shadow-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>Yeni Kitap Ekle</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredBooks.map((book) => (
                  <div key={book.id} className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                          book.ageGroup === 'Ortaokul' ? 'bg-orange-100 text-orange-800' : 'bg-purple-100 text-purple-800'
                        }`}>
                          {book.ageGroup}
                        </span>

                        <select
                          value={book.status}
                          onChange={(e) => updateBookStatus(book.id, e.target.value as any)}
                          className={`text-[10px] font-black py-0.5 px-2 rounded-md border ${
                            book.status === 'Okunuyor' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                            book.status === 'Planlandı' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                            book.status === 'Tartışma Bekliyor' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                            'bg-slate-100 text-slate-600 border-slate-200'
                          }`}
                        >
                          <option value="Planlandı">Planlandı</option>
                          <option value="Okunuyor">Okunuyor</option>
                          <option value="Tartışma Bekliyor">Tartışma Bekliyor</option>
                          <option value="Tamamlandı">Tamamlandı</option>
                        </select>
                      </div>

                      <h4 className="text-base font-black text-slate-900 mb-1">{book.title}</h4>
                      <p className="text-xs font-bold text-brand-purple mb-2">{book.author}</p>
                      
                      <div className="text-[11px] text-slate-500 mb-3 space-y-1">
                        <div><strong>Tema:</strong> {book.theme}</div>
                        <div><strong>Tartışma Tarihi:</strong> {book.discussionDate}</div>
                        <div><strong>Etkinlik:</strong> {book.creativeActivity}</div>
                      </div>

                      {book.discussionQuestions && book.discussionQuestions.length > 0 && (
                        <div className="p-3 bg-slate-50 rounded-xl mb-3">
                          <div className="text-[10px] font-bold text-slate-400 uppercase mb-1">Örnek Sorular:</div>
                          <ul className="text-[11px] text-slate-600 space-y-1 list-disc pl-3">
                            {book.discussionQuestions.map((q, idx) => (
                              <li key={idx} className="line-clamp-1">{q}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                      <span>{book.pagesCount} Sayfa</span>
                      <button
                        onClick={() => {
                          if (confirm(`${book.title} kitabını silmek istiyor musunuz?`)) {
                            BookClubService.deleteBook(book.id);
                            refreshData();
                          }
                        }}
                        className="text-red-500 hover:text-red-700 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: BULUŞMALAR */}
          {activeTab === 'meetings' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Planlanan & Gerçekleşen Buluşmalar</h3>
                  <p className="text-[11px] text-slate-500">75–90 dakikalık interaktif kitap tartışma seansları</p>
                </div>

                <button
                  onClick={() => setShowAddMeeting(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-purple text-white hover:bg-purple-800 text-xs font-bold transition-all shadow-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>Yeni Buluşma Planla</span>
                </button>
              </div>

              <div className="space-y-3">
                {meetings.map((meeting) => (
                  <div key={meeting.id} className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                          meeting.group === 'Ortaokul' ? 'bg-orange-100 text-orange-800' : 'bg-purple-100 text-purple-800'
                        }`}>
                          {meeting.group} Grubu
                        </span>
                        <span className="text-xs font-black text-slate-900">{meeting.date} • {meeting.time}</span>
                        <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-md text-[10px] font-bold">
                          {meeting.status}
                        </span>
                      </div>

                      <h4 className="text-base font-black text-slate-900">{meeting.bookTitle}</h4>
                      <p className="text-xs text-slate-500 font-medium">
                        <strong>Moderatör:</strong> {meeting.moderator} | <strong>Konum:</strong> {meeting.locationOrPlatform}
                      </p>
                      <p className="text-xs text-brand-orange font-bold">
                        <strong>Etkinlik:</strong> {meeting.activity}
                      </p>
                    </div>

                    <div className="text-right">
                      <div className="text-xs font-bold text-slate-700 mb-1">
                        {meeting.participantIds.length} Katılımcı
                      </div>
                      <span className="text-[11px] text-slate-400 font-medium">
                        Hibrit Katılım Açık
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: ETKİNLİKLER */}
          {activeTab === 'activities' && (
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-2xl border border-slate-200/80">
                <h3 className="text-sm font-black text-slate-900 mb-1">10 Yaratıcı Kitap Buluşması Formatı</h3>
                <p className="text-xs text-slate-500">Öğrencilerin konuşmasını, fikir savunmasını ve eğlenerek öğrenmesini sağlayan atölye teknikleri.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {activities.map((act) => (
                  <div key={act.id} className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl">{act.icon}</span>
                      <span className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded-md text-[10px] font-bold">
                        {act.durationMinutes} dk
                      </span>
                    </div>
                    <h4 className="text-sm font-black text-slate-900">{act.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{act.description}</p>
                    <span className="inline-block text-[10px] font-bold text-brand-purple bg-purple-50 px-2 py-0.5 rounded">
                      {act.category}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: KATILIM */}
          {activeTab === 'attendance' && (
            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-2xs space-y-4">
              <div>
                <h3 className="text-base font-black text-slate-900">Katılım ve Pasaport Damga Yönetimi</h3>
                <p className="text-xs text-slate-500">Her tamamlanan kitap ve katılım için öğrenci pasaportuna rozet/damga işlenir.</p>
              </div>

              <div className="divide-y divide-slate-100">
                {members.map((m) => (
                  <div key={m.id} className="py-3 flex items-center justify-between">
                    <div>
                      <span className="text-sm font-bold text-slate-900">{m.studentName}</span>
                      <span className="text-xs text-slate-400 ml-2">({m.grade} - {m.group.toUpperCase()})</span>
                      <div className="text-xs text-slate-500 mt-0.5">
                        Okunan Kitap Sayısı: <strong>{m.booksRead.length}</strong>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                        {m.attendanceStatus}
                      </span>
                      <button
                        onClick={() => alert(`${m.studentName} için katılım pasaportuna dijital tamamlama damgası eklendi.`)}
                        className="px-3 py-1.5 rounded-xl bg-purple-100 text-brand-purple hover:bg-purple-200 text-xs font-bold transition-colors"
                      >
                        ⭐ Damga Ekle
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: NOTLAR & MODERATÖR */}
          {activeTab === 'notes' && (
            <div className="space-y-4">
              <div className="bg-amber-50/70 border border-amber-200/70 p-4 rounded-2xl flex items-center gap-3 text-amber-900 text-xs font-medium">
                <Shield className="w-5 h-5 text-amber-600 shrink-0" />
                <span>
                  <strong>Gizlilik Notu:</strong> Buradaki notlar yalnızca kurum personeli ve moderatör tarafından görüntülenebilir. Öğrenci veya veliye açık değildir.
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {members.map((m) => (
                  <div key={m.id} className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-2xs space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-black text-slate-900">{m.studentName} ({m.grade})</h4>
                      <span className="text-[10px] px-2 py-0.5 bg-slate-100 rounded text-slate-500">{m.group.toUpperCase()}</span>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div className="p-3 bg-purple-50/60 rounded-xl border border-purple-100/60">
                        <div className="font-bold text-brand-purple mb-1">Moderatör Gözlemi:</div>
                        <p className="text-slate-600 italic">{m.moderatorNotes || 'Henüz moderatör notu girilmedi.'}</p>
                      </div>

                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                        <div className="font-bold text-slate-700 mb-1">Kurum İçi Admin Notu:</div>
                        <p className="text-slate-600">{m.adminNotes || 'Özel bir admin notu yok.'}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedMember(m);
                        setEditingNotesId(m.id);
                        setTempAdminNote(m.adminNotes || '');
                        setTempModeratorNote(m.moderatorNotes || '');
                      }}
                      className="w-full py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors"
                    >
                      Notları Güncelle
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Note Edit Sub Modal */}
        {editingNotesId && selectedMember && (
          <div className="absolute inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl space-y-4 animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-black text-slate-900">
                  {selectedMember.studentName} — Not Düzenleme
                </h3>
                <button onClick={() => setEditingNotesId(null)} className="p-1 rounded-lg hover:bg-slate-100">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Moderatör Değerlendirme Notu:</label>
                  <textarea
                    rows={3}
                    value={tempModeratorNote}
                    onChange={(e) => setTempModeratorNote(e.target.value)}
                    placeholder="Öğrencinin tartışmalara katılımı, ifade becerisi, kitap kavrayışı..."
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Kurum İçi Admin Notu (Gizli):</label>
                  <textarea
                    rows={3}
                    value={tempAdminNote}
                    onChange={(e) => setTempAdminNote(e.target.value)}
                    placeholder="Veli görüşmesi, özel durumlar, yönlendirmeler..."
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-purple"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingNotesId(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                >
                  İptal
                </button>
                <button
                  type="button"
                  onClick={() => handleSaveNotes(selectedMember.id)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-brand-purple text-white hover:bg-purple-800"
                >
                  Kaydet
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Add Member Sub Modal */}
        {showAddMember && (
          <div className="absolute inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-black text-slate-900">Yeni Kitap Kulübü Üyesi Ekle</h3>
                <button onClick={() => setShowAddMember(false)} className="p-1 rounded-lg hover:bg-slate-100">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleAddMember} className="space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Öğrenci Ad Soyad *</label>
                    <input
                      type="text"
                      required
                      value={newMemberForm.studentName}
                      onChange={(e) => setNewMemberForm({...newMemberForm, studentName: e.target.value})}
                      className="w-full p-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Grup / Seviye</label>
                    <select
                      value={newMemberForm.group}
                      onChange={(e) => setNewMemberForm({...newMemberForm, group: e.target.value as any})}
                      className="w-full p-2 rounded-xl border border-slate-200 text-xs"
                    >
                      <option value="ortaokul">Ortaokul (6-8. Sınıf)</option>
                      <option value="lise">Lise (9-12. Sınıf)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Sınıf</label>
                    <input
                      type="text"
                      value={newMemberForm.grade}
                      onChange={(e) => setNewMemberForm({...newMemberForm, grade: e.target.value})}
                      className="w-full p-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Yaş</label>
                    <input
                      type="number"
                      value={newMemberForm.age}
                      onChange={(e) => setNewMemberForm({...newMemberForm, age: e.target.value})}
                      className="w-full p-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Veli Ad Soyad *</label>
                    <input
                      type="text"
                      required
                      value={newMemberForm.parentName}
                      onChange={(e) => setNewMemberForm({...newMemberForm, parentName: e.target.value})}
                      className="w-full p-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Telefon *</label>
                    <input
                      type="tel"
                      required
                      value={newMemberForm.phone}
                      onChange={(e) => setNewMemberForm({...newMemberForm, phone: e.target.value})}
                      className="w-full p-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">E-posta</label>
                  <input
                    type="email"
                    value={newMemberForm.email}
                    onChange={(e) => setNewMemberForm({...newMemberForm, email: e.target.value})}
                    className="w-full p-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Sevdiği Kitap Türleri</label>
                  <input
                    type="text"
                    placeholder="Macera, Felsefe, Distopya..."
                    value={newMemberForm.favoriteGenres}
                    onChange={(e) => setNewMemberForm({...newMemberForm, favoriteGenres: e.target.value})}
                    className="w-full p-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddMember(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                  >
                    İptal
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-brand-purple text-white hover:bg-purple-800"
                  >
                    Üyeyi Kaydet
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Add Book Sub Modal */}
        {showAddBook && (
          <div className="absolute inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-black text-slate-900">Programa Yeni Kitap Ekle</h3>
                <button onClick={() => setShowAddBook(false)} className="p-1 rounded-lg hover:bg-slate-100">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleAddBook} className="space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Kitap Adı *</label>
                    <input
                      type="text"
                      required
                      value={newBookForm.title}
                      onChange={(e) => setNewBookForm({...newBookForm, title: e.target.value})}
                      className="w-full p-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Yazar *</label>
                    <input
                      type="text"
                      required
                      value={newBookForm.author}
                      onChange={(e) => setNewBookForm({...newBookForm, author: e.target.value})}
                      className="w-full p-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Yaş Grubu</label>
                    <select
                      value={newBookForm.ageGroup}
                      onChange={(e) => setNewBookForm({...newBookForm, ageGroup: e.target.value as any})}
                      className="w-full p-2 rounded-xl border border-slate-200 text-xs"
                    >
                      <option value="Ortaokul">Ortaokul (6-8)</option>
                      <option value="Lise">Lise (9-12)</option>
                      <option value="Tümü">Tümü</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Durum</label>
                    <select
                      value={newBookForm.status}
                      onChange={(e) => setNewBookForm({...newBookForm, status: e.target.value as any})}
                      className="w-full p-2 rounded-xl border border-slate-200 text-xs"
                    >
                      <option value="Planlandı">Planlandı</option>
                      <option value="Okunuyor">Okunuyor</option>
                      <option value="Tartışma Bekliyor">Tartışma Bekliyor</option>
                      <option value="Tamamlandı">Tamamlandı</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Tema / Odak</label>
                  <input
                    type="text"
                    placeholder="Adalet, dostluk, özgür irade..."
                    value={newBookForm.theme}
                    onChange={(e) => setNewBookForm({...newBookForm, theme: e.target.value})}
                    className="w-full p-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Başlangıç</label>
                    <input
                      type="date"
                      value={newBookForm.startDate}
                      onChange={(e) => setNewBookForm({...newBookForm, startDate: e.target.value})}
                      className="w-full p-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Bitiş</label>
                    <input
                      type="date"
                      value={newBookForm.endDate}
                      onChange={(e) => setNewBookForm({...newBookForm, endDate: e.target.value})}
                      className="w-full p-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Tartışma Günü</label>
                    <input
                      type="date"
                      value={newBookForm.discussionDate}
                      onChange={(e) => setNewBookForm({...newBookForm, discussionDate: e.target.value})}
                      className="w-full p-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Tartışma Soruları (Her satıra bir soru)</label>
                  <textarea
                    rows={3}
                    placeholder="Karakterin seçimi hakkında ne düşünüyorsunuz?"
                    value={newBookForm.discussionQuestions}
                    onChange={(e) => setNewBookForm({...newBookForm, discussionQuestions: e.target.value})}
                    className="w-full p-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Yaratıcı Etkinlik</label>
                  <input
                    type="text"
                    placeholder="Karakter Mahkemesi / Alternatif Son..."
                    value={newBookForm.creativeActivity}
                    onChange={(e) => setNewBookForm({...newBookForm, creativeActivity: e.target.value})}
                    className="w-full p-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddBook(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                  >
                    İptal
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-brand-purple text-white hover:bg-purple-800"
                  >
                    Kitabı Ekle
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Add Meeting Sub Modal */}
        {showAddMeeting && (
          <div className="absolute inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-black text-slate-900">Yeni Buluşma Planla</h3>
                <button onClick={() => setShowAddMeeting(false)} className="p-1 rounded-lg hover:bg-slate-100">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleAddMeeting} className="space-y-3 text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Kitap Başlığı *</label>
                  <input
                    type="text"
                    required
                    placeholder="Örn: Küçük Prens (Antoine de Saint-Exupéry)"
                    value={newMeetingForm.bookTitle}
                    onChange={(e) => setNewMeetingForm({...newMeetingForm, bookTitle: e.target.value})}
                    className="w-full p-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Grup</label>
                    <select
                      value={newMeetingForm.group}
                      onChange={(e) => setNewMeetingForm({...newMeetingForm, group: e.target.value as any})}
                      className="w-full p-2 rounded-xl border border-slate-200 text-xs"
                    >
                      <option value="Ortaokul">Ortaokul</option>
                      <option value="Lise">Lise</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Saat Aralığı</label>
                    <input
                      type="text"
                      value={newMeetingForm.time}
                      onChange={(e) => setNewMeetingForm({...newMeetingForm, time: e.target.value})}
                      className="w-full p-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Tarih *</label>
                    <input
                      type="date"
                      required
                      value={newMeetingForm.date}
                      onChange={(e) => setNewMeetingForm({...newMeetingForm, date: e.target.value})}
                      className="w-full p-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-700 block mb-1">Moderatör</label>
                    <input
                      type="text"
                      value={newMeetingForm.moderator}
                      onChange={(e) => setNewMeetingForm({...newMeetingForm, moderator: e.target.value})}
                      className="w-full p-2 rounded-xl border border-slate-200 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Atölye / Etkinlik</label>
                  <input
                    type="text"
                    value={newMeetingForm.activity}
                    onChange={(e) => setNewMeetingForm({...newMeetingForm, activity: e.target.value})}
                    className="w-full p-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">Buluşma Yeri / Platform</label>
                  <input
                    type="text"
                    value={newMeetingForm.locationOrPlatform}
                    onChange={(e) => setNewMeetingForm({...newMeetingForm, locationOrPlatform: e.target.value})}
                    className="w-full p-2 rounded-xl border border-slate-200 text-xs"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddMeeting(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                  >
                    İptal
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-brand-purple text-white hover:bg-purple-800"
                  >
                    Buluşmayı Kaydet
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
