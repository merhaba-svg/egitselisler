import React, { useState } from 'react';
import { Student, StudentHomework } from '../../types';
import { 
  Plus, CheckSquare, Clock, AlertCircle, Trash2, Edit3, 
  Search, Filter, CheckCircle2, Calendar, FileText, X, AlertTriangle
} from 'lucide-react';

interface Props {
  student: Student;
  onUpdateStudent: (updated: Student) => void;
}

export const HomeworksModule: React.FC<Props> = ({ student, onUpdateStudent }) => {
  const homeworks = student.homeworks || [];
  
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterSubject, setFilterSubject] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingHomework, setEditingHomework] = useState<StudentHomework | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<StudentHomework>>({
    subject: 'Matematik',
    topic: '',
    title: '',
    description: '',
    assignedDate: new Date().toISOString().split('T')[0],
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    estimatedHours: '2 saat',
    priority: 'Normal',
    status: 'Bekliyor',
    completionPercentage: 0,
    studentNote: '',
    coachNote: ''
  });

  const subjects = ['Tümü', 'Matematik', 'Geometri', 'Türkçe', 'Fizik', 'Kimya', 'Biyoloji', 'Tarih', 'Coğrafya', 'Felsefe', 'İngilizce', 'Rehberlik / Koçluk', 'Diğer'];

  // Calculations
  const totalCount = homeworks.length;
  const completedCount = homeworks.filter(h => h.status === 'Tamamlandı').length;
  const inProgressCount = homeworks.filter(h => h.status === 'Devam Ediyor' || h.status === 'Başlandı').length;
  const delayedCount = homeworks.filter(h => h.status === 'Gecikti').length;
  const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // Filter logic
  const filteredHomeworks = homeworks.filter(hw => {
    // Status Filter
    if (filterStatus === 'completed' && hw.status !== 'Tamamlandı') return false;
    if (filterStatus === 'inProgress' && hw.status !== 'Devam Ediyor' && hw.status !== 'Başlandı') return false;
    if (filterStatus === 'delayed' && hw.status !== 'Gecikti') return false;
    if (filterStatus === 'pending' && hw.status !== 'Bekliyor') return false;

    // Subject Filter
    if (filterSubject !== 'all' && hw.subject !== filterSubject) return false;

    // Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = hw.title.toLowerCase().includes(q);
      const matchTopic = hw.topic.toLowerCase().includes(q);
      const matchSubject = hw.subject.toLowerCase().includes(q);
      if (!matchTitle && !matchTopic && !matchSubject) return false;
    }

    return true;
  });

  const handleOpenAddModal = () => {
    setEditingHomework(null);
    setFormData({
      subject: 'Matematik',
      topic: '',
      title: '',
      description: '',
      assignedDate: new Date().toISOString().split('T')[0],
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      estimatedHours: '2 saat',
      priority: 'Normal',
      status: 'Bekliyor',
      completionPercentage: 0,
      studentNote: '',
      coachNote: ''
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (hw: StudentHomework) => {
    setEditingHomework(hw);
    setFormData({ ...hw });
    setIsModalOpen(true);
  };

  const handleSaveHomework = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.subject) return;

    let updatedList: StudentHomework[];

    if (editingHomework) {
      updatedList = homeworks.map(h => h.id === editingHomework.id ? {
        ...h,
        ...formData,
        completionPercentage: formData.status === 'Tamamlandı' ? 100 : (formData.completionPercentage || 0)
      } as StudentHomework : h);
    } else {
      const newHomework: StudentHomework = {
        id: `hw-${Date.now()}`,
        studentId: student.id,
        subject: formData.subject || 'Matematik',
        topic: formData.topic || '',
        title: formData.title || '',
        description: formData.description || '',
        assignedDate: formData.assignedDate || new Date().toISOString().split('T')[0],
        dueDate: formData.dueDate || new Date().toISOString().split('T')[0],
        estimatedHours: formData.estimatedHours || '2 saat',
        priority: formData.priority || 'Normal',
        status: formData.status || 'Bekliyor',
        completionPercentage: formData.status === 'Tamamlandı' ? 100 : (formData.completionPercentage || 0),
        studentNote: formData.studentNote || '',
        coachNote: formData.coachNote || '',
        createdAt: new Date().toISOString()
      };
      updatedList = [newHomework, ...homeworks];
    }

    onUpdateStudent({
      ...student,
      homeworks: updatedList
    });
    setIsModalOpen(false);
  };

  const handleDeleteHomework = (id: string) => {
    if (confirm('Bu ödevi silmek istediğinize emin misiniz?')) {
      const updatedList = homeworks.filter(h => h.id !== id);
      onUpdateStudent({
        ...student,
        homeworks: updatedList
      });
    }
  };

  const handleToggleComplete = (hw: StudentHomework) => {
    const newStatus = hw.status === 'Tamamlandı' ? 'Bekliyor' : 'Tamamlandı';
    const newPercentage = newStatus === 'Tamamlandı' ? 100 : 0;
    const updatedList = homeworks.map(h => h.id === hw.id ? {
      ...h,
      status: newStatus,
      completionPercentage: newPercentage
    } as StudentHomework : h);

    onUpdateStudent({
      ...student,
      homeworks: updatedList
    });
  };

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* 1. Header & Stats Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-brand-purple uppercase italic tracking-tight flex items-center gap-2">
            <CheckSquare className="w-6 h-6 text-brand-orange" />
            Ödev Takip Modülü
          </h2>
          <p className="text-xs text-slate-500 font-medium">Öğrencinin haftalık ödev yükü, teslim tarihleri ve tamamlanma oranları</p>
        </div>

        <button 
          onClick={handleOpenAddModal}
          className="px-6 py-3 bg-brand-purple hover:bg-brand-orange text-white rounded-2xl font-black text-xs uppercase tracking-wider shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Yeni Ödev Ekle
        </button>
      </div>

      {/* Mini KPI Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-purple-50 shadow-sm space-y-1">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Toplam Ödev</span>
          <p className="text-2xl font-black text-brand-purple">{totalCount}</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-purple-50 shadow-sm space-y-1">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Tamamlanma Oranı</span>
          <p className="text-2xl font-black text-emerald-600">%{completionRate}</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-purple-50 shadow-sm space-y-1">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Devam Eden</span>
          <p className="text-2xl font-black text-blue-600">{inProgressCount}</p>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-purple-50 shadow-sm space-y-1">
          <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">Geciken Ödevler</span>
          <p className="text-2xl font-black text-red-500">{delayedCount}</p>
        </div>
      </div>

      {/* 2. Filters & Search */}
      <div className="bg-white p-6 rounded-3xl border border-purple-50 shadow-md space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {/* Status Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'Tümü' },
              { id: 'pending', label: 'Bekleyenler' },
              { id: 'inProgress', label: 'Devam Edenler' },
              { id: 'delayed', label: 'Gecikenler' },
              { id: 'completed', label: 'Tamamlananlar' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setFilterStatus(tab.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  filterStatus === tab.id
                    ? 'bg-brand-purple text-white shadow-md'
                    : 'bg-slate-50 text-slate-600 hover:bg-purple-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input 
              type="text"
              placeholder="Ödev veya konu ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-brand-purple"
            />
          </div>
        </div>

        {/* Subject Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-2 border-t border-slate-100">
          <span className="text-[11px] font-bold text-slate-400 whitespace-nowrap">Ders:</span>
          {subjects.map(subj => {
            const val = subj === 'Tümü' ? 'all' : subj;
            return (
              <button
                key={subj}
                onClick={() => setFilterSubject(val)}
                className={`px-3 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all ${
                  filterSubject === val
                    ? 'bg-brand-orange text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {subj}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Homework Cards Grid */}
      <div className="space-y-4">
        {filteredHomeworks.length > 0 ? (
          filteredHomeworks.map(hw => (
            <div 
              key={hw.id}
              className={`bg-white rounded-3xl p-6 shadow-md border transition-all hover:shadow-xl ${
                hw.status === 'Tamamlandı' ? 'border-emerald-100 bg-emerald-50/10' :
                hw.status === 'Gecikti' ? 'border-red-200 bg-red-50/10' :
                'border-purple-50'
              }`}
            >
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
                {/* Left Section: Checkbox + Titles */}
                <div className="flex items-start gap-4 flex-1">
                  <button 
                    onClick={() => handleToggleComplete(hw)}
                    className={`mt-1 w-7 h-7 rounded-xl flex items-center justify-center transition-all ${
                      hw.status === 'Tamamlandı'
                        ? 'bg-emerald-500 text-white shadow-md'
                        : 'border-2 border-slate-300 hover:border-brand-purple text-transparent hover:text-purple-300'
                    }`}
                    title={hw.status === 'Tamamlandı' ? 'Geri Al' : 'Tamamlandı Olarak İşaretle'}
                  >
                    <CheckCircle2 className="w-5 h-5 fill-current" />
                  </button>

                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-black uppercase px-2.5 py-0.5 bg-brand-purple/10 text-brand-purple rounded-md">
                        {hw.subject}
                      </span>
                      {hw.topic && (
                        <span className="text-[11px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                          {hw.topic}
                        </span>
                      )}
                      <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                        hw.priority === 'Kritik' ? 'bg-red-500 text-white' :
                        hw.priority === 'Yüksek' ? 'bg-orange-500 text-white' :
                        hw.priority === 'Normal' ? 'bg-blue-100 text-blue-700' :
                        'bg-slate-100 text-slate-600'
                      }`}>
                        {hw.priority} Öncelik
                      </span>
                      <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                        hw.status === 'Tamamlandı' ? 'bg-emerald-100 text-emerald-700' :
                        hw.status === 'Gecikti' ? 'bg-red-100 text-red-700' :
                        hw.status === 'Devam Ediyor' ? 'bg-blue-100 text-blue-700' :
                        'bg-amber-100 text-amber-700'
                      }`}>
                        {hw.status}
                      </span>
                    </div>

                    <h3 className={`text-base font-bold ${hw.status === 'Tamamlandı' ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                      {hw.title}
                    </h3>

                    {hw.description && (
                      <p className="text-xs text-slate-600 font-medium leading-relaxed">
                        {hw.description}
                      </p>
                    )}

                    {/* Student & Coach Notes preview if present */}
                    {(hw.studentNote || hw.coachNote) && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-2 text-[11px]">
                        {hw.studentNote && (
                          <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                            <span className="font-bold text-slate-500 block">Öğrenci Notu:</span>
                            <span className="text-slate-700 font-medium">{hw.studentNote}</span>
                          </div>
                        )}
                        {hw.coachNote && (
                          <div className="bg-purple-50/50 p-2.5 rounded-xl border border-purple-100">
                            <span className="font-bold text-brand-purple block">Koç Notu:</span>
                            <span className="text-slate-800 font-medium">{hw.coachNote}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Section: Dates, Progress & Actions */}
                <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between w-full lg:w-auto gap-3 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                  <div className="text-left lg:text-right text-xs space-y-1">
                    <div className="flex items-center gap-1 text-slate-400 font-medium">
                      <span>Veriliş: {hw.assignedDate}</span>
                    </div>
                    <div className="flex items-center gap-1 font-bold text-brand-orange">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Teslim: {hw.dueDate}</span>
                    </div>
                    <div className="text-[11px] text-slate-400 font-bold">
                      Süre: {hw.estimatedHours}
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="w-28 space-y-1">
                    <div className="flex items-center justify-between text-[10px] font-black text-slate-500">
                      <span>İlerleme</span>
                      <span>%{hw.completionPercentage || 0}</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${
                          hw.completionPercentage === 100 ? 'bg-emerald-500' : 'bg-brand-purple'
                        }`} 
                        style={{ width: `${hw.completionPercentage || 0}%` }}
                      />
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => handleOpenEditModal(hw)}
                      className="p-2 text-slate-400 hover:text-brand-purple hover:bg-purple-50 rounded-xl transition-all"
                      title="Düzenle"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => handleDeleteHomework(hw.id)}
                      className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                      title="Sil"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center space-y-3 border border-purple-50 shadow-sm">
            <CheckSquare className="w-12 h-12 text-slate-300 mx-auto" />
            <h4 className="text-base font-bold text-slate-700">Ödev Bulunamadı</h4>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Seçilen filtrelere uygun ödev kaydı bulunmuyor. Yeni bir ödev eklemek için yukarıdaki butonu kullanabilirsiniz.
            </p>
          </div>
        )}
      </div>

      {/* 4. Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] p-6 sm:p-8 max-w-2xl w-full shadow-2xl border border-purple-100 max-h-[90vh] overflow-y-auto space-y-6 animate-fade-in-up">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-xl font-black text-brand-purple uppercase italic tracking-tight flex items-center gap-2">
                <CheckSquare className="w-5 h-5 text-brand-orange" />
                {editingHomework ? 'Ödevi Düzenle' : 'Yeni Ödev Ekle'}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveHomework} className="space-y-4 text-xs font-bold">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Ders *</label>
                  <select 
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                    required
                  >
                    {subjects.filter(s => s !== 'Tümü').map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Konu Başlığı</label>
                  <input 
                    type="text"
                    placeholder="Örn: Türev Alma Kuralları"
                    value={formData.topic || ''}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-600 uppercase tracking-wider block mb-1">Ödev Başlığı / Kitap-Test *</label>
                <input 
                  type="text"
                  placeholder="Örn: 345 AYT Soru Bankası Test 1-4 (80 Soru)"
                  value={formData.title || ''}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  required
                />
              </div>

              <div>
                <label className="text-slate-600 uppercase tracking-wider block mb-1">Detaylı Açıklama & Yönergeler</label>
                <textarea 
                  rows={3}
                  placeholder="Ödev ile ilgili koçun özel talimatları, dikkat edilecek noktalar..."
                  value={formData.description || ''}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Veriliş Tarihi</label>
                  <input 
                    type="date"
                    value={formData.assignedDate}
                    onChange={(e) => setFormData({ ...formData, assignedDate: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Son Teslim Tarihi</label>
                  <input 
                    type="date"
                    value={formData.dueDate}
                    onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Tahmini Süre</label>
                  <input 
                    type="text"
                    placeholder="Örn: 2.5 saat"
                    value={formData.estimatedHours || ''}
                    onChange={(e) => setFormData({ ...formData, estimatedHours: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Öncelik</label>
                  <select 
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  >
                    <option value="Düşük">Düşük</option>
                    <option value="Normal">Normal</option>
                    <option value="Yüksek">Yüksek</option>
                    <option value="Kritik">Kritik</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Durum</label>
                  <select 
                    value={formData.status}
                    onChange={(e) => {
                      const val = e.target.value as any;
                      setFormData({ 
                        ...formData, 
                        status: val,
                        completionPercentage: val === 'Tamamlandı' ? 100 : formData.completionPercentage 
                      });
                    }}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  >
                    <option value="Bekliyor">Bekliyor</option>
                    <option value="Başlandı">Başlandı</option>
                    <option value="Devam Ediyor">Devam Ediyor</option>
                    <option value="Tamamlandı">Tamamlandı</option>
                    <option value="Gecikti">Gecikti</option>
                    <option value="İptal">İptal</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Tamamlanma % ({formData.completionPercentage || 0}%)</label>
                  <input 
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={formData.completionPercentage || 0}
                    onChange={(e) => setFormData({ ...formData, completionPercentage: Number(e.target.value) })}
                    className="w-full mt-3 accent-brand-purple"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Öğrenci Notu / Geri Bildirimi</label>
                  <textarea 
                    rows={2}
                    placeholder="Öğrencinin takıldığı noktalar, çözemediği sorular..."
                    value={formData.studentNote || ''}
                    onChange={(e) => setFormData({ ...formData, studentNote: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple resize-none"
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Koç Notu & Değerlendirme</label>
                  <textarea 
                    rows={2}
                    placeholder="Seans esnasında koçun vereceği geribildirim notu..."
                    value={formData.coachNote || ''}
                    onChange={(e) => setFormData({ ...formData, coachNote: e.target.value })}
                    className="w-full bg-purple-50/50 border border-purple-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple resize-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl font-bold uppercase tracking-wider transition-all"
                >
                  Vazgeç
                </button>
                <button 
                  type="submit"
                  className="px-6 py-2.5 bg-brand-purple hover:bg-brand-orange text-white rounded-xl font-black uppercase tracking-wider shadow-lg transition-all"
                >
                  {editingHomework ? 'Değişiklikleri Kaydet' : 'Ödevi Kaydet'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
