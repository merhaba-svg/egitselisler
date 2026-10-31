import React, { useState } from 'react';
import { Student, StudentPortfolioItem } from '../../types';
import { 
  FolderGit2, Plus, Award, Calendar, ExternalLink, 
  Trash2, Edit3, X, CheckCircle2, Clock, Sparkles, Globe
} from 'lucide-react';

interface Props {
  student: Student;
  onUpdateStudent: (updated: Student) => void;
}

export const PortfolioModule: React.FC<Props> = ({ student, onUpdateStudent }) => {
  const items = student.portfolioItems || [];
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<StudentPortfolioItem | null>(null);

  const categories = [
    'Tümü', 'Dil Sınavı', 'Yarışma & Olimpiyat', 'Proje', 
    'Sosyal Sorumluluk', 'Sertifika', 'Spor & Sanat', 'Staj / Atölye', 'Diğer'
  ];

  const [formData, setFormData] = useState<Partial<StudentPortfolioItem>>({
    title: '',
    category: 'Proje',
    institution: '',
    date: new Date().toISOString().split('T')[0],
    description: '',
    roleOrLevel: 'Takım Kaptanı',
    status: 'Devam Ediyor',
    link: '',
    coachNote: ''
  });

  const handleOpenAddModal = () => {
    setEditingItem(null);
    setFormData({
      title: '',
      category: 'Proje',
      institution: '',
      date: new Date().toISOString().split('T')[0],
      description: '',
      roleOrLevel: 'Katılımcı',
      status: 'Devam Ediyor',
      link: '',
      coachNote: ''
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (item: StudentPortfolioItem) => {
    setEditingItem(item);
    setFormData({ ...item });
    setIsModalOpen(true);
  };

  const handleSaveItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return;

    let updatedList: StudentPortfolioItem[];

    if (editingItem) {
      updatedList = items.map(p => p.id === editingItem.id ? { ...p, ...formData } as StudentPortfolioItem : p);
    } else {
      const newItem: StudentPortfolioItem = {
        id: `pf-${Date.now()}`,
        studentId: student.id,
        title: formData.title || '',
        category: formData.category as any || 'Proje',
        institution: formData.institution || '',
        date: formData.date || new Date().toISOString().split('T')[0],
        description: formData.description || '',
        roleOrLevel: formData.roleOrLevel || '',
        status: formData.status as any || 'Devam Ediyor',
        link: formData.link || '',
        coachNote: formData.coachNote || ''
      };
      updatedList = [newItem, ...items];
    }

    onUpdateStudent({
      ...student,
      portfolioItems: updatedList
    });
    setIsModalOpen(false);
  };

  const handleDeleteItem = (id: string) => {
    if (confirm('Bu portfolyo kaydını silmek istediğinize emin misiniz?')) {
      const updatedList = items.filter(p => p.id !== id);
      onUpdateStudent({
        ...student,
        portfolioItems: updatedList
      });
    }
  };

  const filteredItems = selectedCategory === 'all'
    ? items
    : items.filter(i => i.category === selectedCategory);

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-brand-purple uppercase italic tracking-tight flex items-center gap-2">
            <FolderGit2 className="w-6 h-6 text-brand-orange" />
            Portfolyo, Dil & Proje Yönetimi
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Yurt içi/yurt dışı üniversite kabulleri ve burs başvuruları için CV, yarışma, dil skoru ve proje takibi
          </p>
        </div>

        <button 
          onClick={handleOpenAddModal}
          className="px-6 py-3 bg-brand-purple hover:bg-brand-orange text-white rounded-2xl font-black text-xs uppercase tracking-wider shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Portfolyo Kaydı Ekle
        </button>
      </div>

      {/* 2. Category Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {categories.map(c => {
          const val = c === 'Tümü' ? 'all' : c;
          return (
            <button
              key={c}
              onClick={() => setSelectedCategory(val)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === val
                  ? 'bg-brand-purple text-white shadow-md'
                  : 'bg-white text-slate-600 hover:bg-purple-50 border border-slate-100'
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      {/* 3. Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredItems.length > 0 ? (
          filteredItems.map(item => (
            <div 
              key={item.id}
              className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-purple-50 space-y-4 hover:shadow-xl transition-all"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase px-2.5 py-0.5 bg-brand-purple/10 text-brand-purple rounded-md">
                      {item.category}
                    </span>
                    <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                      item.status === 'Tamamlandı' ? 'bg-emerald-100 text-emerald-700' :
                      item.status === 'Devam Ediyor' ? 'bg-blue-100 text-blue-700' :
                      'bg-slate-100 text-slate-600'
                    }`}>
                      {item.status}
                    </span>
                    {item.roleOrLevel && (
                      <span className="text-[10px] font-bold bg-orange-50 text-brand-orange px-2 py-0.5 rounded-md">
                        {item.roleOrLevel}
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-black text-slate-900 mt-1">
                    {item.title}
                  </h3>
                  {item.institution && (
                    <p className="text-xs font-bold text-slate-500">{item.institution}</p>
                  )}
                </div>

                <div className="flex items-center gap-1">
                  {item.link && (
                    <a 
                      href={item.link.startsWith('http') ? item.link : `https://${item.link}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-2 text-slate-400 hover:text-brand-purple hover:bg-purple-50 rounded-xl"
                      title="Bağlantıyı Aç"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                  <button 
                    onClick={() => handleOpenEditModal(item)}
                    className="p-2 text-slate-400 hover:text-brand-purple hover:bg-purple-50 rounded-xl"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleDeleteItem(item.id)}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {item.description && (
                <p className="text-xs text-slate-600 font-medium leading-relaxed bg-slate-50 p-3 rounded-2xl border border-slate-100">
                  {item.description}
                </p>
              )}

              {item.coachNote && (
                <div className="text-xs text-slate-700 font-medium bg-purple-50/60 p-3 rounded-2xl border border-purple-100">
                  <span className="font-bold text-brand-purple block mb-0.5">Koç Notu / Başvuru Stratejisi:</span>
                  {item.coachNote}
                </div>
              )}

              <div className="flex items-center justify-between text-[11px] text-slate-400 font-semibold pt-2 border-t border-slate-100">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {item.date}
                </span>
                {item.link && (
                  <span className="text-brand-purple font-bold truncate max-w-[200px]">
                    {item.link}
                  </span>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-2 bg-white rounded-3xl p-12 text-center space-y-3 border border-purple-50">
            <FolderGit2 className="w-12 h-12 text-slate-300 mx-auto" />
            <h4 className="text-base font-bold text-slate-700">Portfolyo Kaydı Bulunamadı</h4>
            <p className="text-xs text-slate-400">Bu kategoriye ait herhangi bir portfolyo kaydı eklenmedi.</p>
          </div>
        )}
      </div>

      {/* 4. Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] p-6 sm:p-8 max-w-xl w-full shadow-2xl border border-purple-100 max-h-[90vh] overflow-y-auto space-y-6 animate-fade-in-up">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-xl font-black text-brand-purple uppercase italic tracking-tight flex items-center gap-2">
                <FolderGit2 className="w-5 h-5 text-brand-orange" />
                {editingItem ? 'Portfolyo Kaydını Düzenle' : 'Yeni Portfolyo & Dil Kaydı Ekle'}
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveItem} className="space-y-4 text-xs font-bold">
              <div>
                <label className="text-slate-600 uppercase tracking-wider block mb-1">Başlık / Proje Adı *</label>
                <input 
                  type="text"
                  placeholder="Örn: TEKNOFEST İHA Yazılım Projesi veya IELTS 7.5"
                  value={formData.title || ''}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Kategori</label>
                  <select 
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  >
                    {categories.filter(c => c !== 'Tümü').map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Kurum / Organizasyon</label>
                  <input 
                    type="text"
                    placeholder="Örn: British Council, TÜBİTAK"
                    value={formData.institution || ''}
                    onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Rol / Seviye</label>
                  <input 
                    type="text"
                    placeholder="Örn: Takım Kaptanı, B2, 1.lik"
                    value={formData.roleOrLevel || ''}
                    onChange={(e) => setFormData({ ...formData, roleOrLevel: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Tarih</label>
                  <input 
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  />
                </div>

                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Durum</label>
                  <select 
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  >
                    <option value="Tamamlandı">Tamamlandı</option>
                    <option value="Devam Ediyor">Devam Ediyor</option>
                    <option value="Planlandı">Planlandı</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-slate-600 uppercase tracking-wider block mb-1">Sertifika / Proje Bağlantısı (URL)</label>
                <input 
                  type="text"
                  placeholder="https://github.com/..."
                  value={formData.link || ''}
                  onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                />
              </div>

              <div>
                <label className="text-slate-600 uppercase tracking-wider block mb-1">Açıklama</label>
                <textarea 
                  rows={2}
                  placeholder="Projenin içeriği, kazanımlar, kullanılan teknolojiler..."
                  value={formData.description || ''}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple resize-none"
                />
              </div>

              <div>
                <label className="text-slate-600 uppercase tracking-wider block mb-1">Koçluk Strateji Notu</label>
                <textarea 
                  rows={2}
                  placeholder="CV'ye nasıl eklenecek, burs başvurusunda nasıl kullanılacak..."
                  value={formData.coachNote || ''}
                  onChange={(e) => setFormData({ ...formData, coachNote: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple resize-none"
                />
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
                  {editingItem ? 'Değişiklikleri Kaydet' : 'Kaydet'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
