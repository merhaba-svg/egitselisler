import React, { useState } from 'react';
import { Student, StudentDocumentItem } from '../../types';
import { 
  FileText, Plus, Download, Trash2, X, 
  ExternalLink, UploadCloud, Calendar, Tag, File
} from 'lucide-react';

interface Props {
  student: Student;
  onUpdateStudent: (updated: Student) => void;
}

export const DocumentsModule: React.FC<Props> = ({ student, onUpdateStudent }) => {
  const docs = student.documentsList || [];
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categories = [
    'Tümü', 'Deneme Sonuç Belgesi', 'Transkript & Karne', 
    'Ödev & Çalışma Kağıdı', 'Portfolyo & Sertifika', 'Sözleşme & Form', 'Diğer'
  ];

  const [formData, setFormData] = useState<Partial<StudentDocumentItem>>({
    title: '',
    category: 'Deneme Sonuç Belgesi',
    fileType: 'PDF',
    fileSize: '1.2 MB',
    fileUrl: '',
    uploadDate: new Date().toISOString().split('T')[0],
    note: ''
  });

  const handleOpenAddModal = () => {
    setFormData({
      title: '',
      category: 'Deneme Sonuç Belgesi',
      fileType: 'PDF',
      fileSize: '1.2 MB',
      fileUrl: '',
      uploadDate: new Date().toISOString().split('T')[0],
      note: ''
    });
    setIsModalOpen(true);
  };

  const handleSaveDocument = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return;

    const newDoc: StudentDocumentItem = {
      id: `doc-${Date.now()}`,
      studentId: student.id,
      title: formData.title || '',
      category: formData.category as any || 'Deneme Sonuç Belgesi',
      fileType: formData.fileType || 'PDF',
      fileSize: formData.fileSize || '1.5 MB',
      fileUrl: formData.fileUrl || '#',
      uploadDate: formData.uploadDate || new Date().toISOString().split('T')[0],
      note: formData.note || ''
    };

    onUpdateStudent({
      ...student,
      documentsList: [newDoc, ...docs]
    });
    setIsModalOpen(false);
  };

  const handleDeleteDocument = (id: string) => {
    if (confirm('Bu belgeyi silmek istediğinize emin misiniz?')) {
      const updatedList = docs.filter(d => d.id !== id);
      onUpdateStudent({
        ...student,
        documentsList: updatedList
      });
    }
  };

  const filteredDocs = selectedCategory === 'all'
    ? docs
    : docs.filter(d => d.category === selectedCategory);

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* 1. Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-brand-purple uppercase italic tracking-tight flex items-center gap-2">
            <FileText className="w-6 h-6 text-brand-orange" />
            Öğrenci Belgeleri & Dosya Arşivi
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Deneme karneleri, transkriptler, çalışma kağıtları, sertifikalar ve koçluk sözleşmeleri
          </p>
        </div>

        <button 
          onClick={handleOpenAddModal}
          className="px-6 py-3 bg-brand-purple hover:bg-brand-orange text-white rounded-2xl font-black text-xs uppercase tracking-wider shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Yeni Belge Yükle
        </button>
      </div>

      {/* 2. Filter Bar */}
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

      {/* 3. Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDocs.length > 0 ? (
          filteredDocs.map((doc) => (
            <div 
              key={doc.id}
              className="bg-white rounded-3xl p-6 shadow-md border border-purple-50 space-y-4 hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="w-10 h-10 rounded-2xl bg-purple-50 text-brand-purple flex items-center justify-center font-black text-xs border border-purple-100">
                    {doc.fileType || 'PDF'}
                  </div>
                  <button 
                    onClick={() => handleDeleteDocument(doc.id)}
                    className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div>
                  <span className="text-[10px] font-black uppercase px-2 py-0.5 bg-slate-100 text-slate-600 rounded-md">
                    {doc.category}
                  </span>
                  <h3 className="text-sm font-black text-slate-900 mt-2 line-clamp-2">
                    {doc.title}
                  </h3>
                </div>

                {doc.note && (
                  <p className="text-xs text-slate-500 font-medium bg-slate-50 p-2.5 rounded-xl">
                    {doc.note}
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 font-semibold">
                <div className="flex items-center gap-1 text-[11px]">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{doc.uploadDate} ({doc.fileSize})</span>
                </div>

                <a 
                  href={doc.fileUrl || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 bg-brand-purple hover:bg-brand-orange text-white rounded-xl font-bold text-xs flex items-center gap-1 transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  İndir
                </a>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-3 bg-white rounded-3xl p-12 text-center space-y-3 border border-purple-50">
            <FileText className="w-12 h-12 text-slate-300 mx-auto" />
            <h4 className="text-base font-bold text-slate-700">Belge Bulunamadı</h4>
            <p className="text-xs text-slate-400">Bu kategoriye ait herhangi bir dosya yüklenmedi.</p>
          </div>
        )}
      </div>

      {/* 4. Upload Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] p-6 sm:p-8 max-w-xl w-full shadow-2xl border border-purple-100 max-h-[90vh] overflow-y-auto space-y-6 animate-fade-in-up">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-xl font-black text-brand-purple uppercase italic tracking-tight flex items-center gap-2">
                <UploadCloud className="w-5 h-5 text-brand-orange" />
                Öğrenciye Yeni Belge Yükle
              </h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveDocument} className="space-y-4 text-xs font-bold">
              <div>
                <label className="text-slate-600 uppercase tracking-wider block mb-1">Belge Başlığı *</label>
                <input 
                  type="text"
                  placeholder="Örn: 11. Sınıf Yıl Sonu Transkript veya 3D Deneme Karnesi"
                  value={formData.title || ''}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Belge Kategorisi</label>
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
                  <label className="text-slate-600 uppercase tracking-wider block mb-1">Dosya Formatı</label>
                  <select 
                    value={formData.fileType}
                    onChange={(e) => setFormData({ ...formData, fileType: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-800 focus:outline-none focus:border-brand-purple"
                  >
                    <option value="PDF">PDF Belgesi</option>
                    <option value="DOCX">Word (DOCX)</option>
                    <option value="XLSX">Excel (XLSX)</option>
                    <option value="PNG/JPG">Görsel (PNG/JPG)</option>
                    <option value="ZIP">Arşiv (ZIP)</option>
                  </select>
                </div>
              </div>

              {/* Upload Dropzone UI */}
              <div className="border-2 border-dashed border-purple-200 rounded-3xl p-6 text-center space-y-2 bg-purple-50/20 hover:bg-purple-50/50 transition-all cursor-pointer">
                <UploadCloud className="w-8 h-8 text-brand-purple mx-auto" />
                <p className="text-slate-700 font-bold">Dosyayı buraya sürükleyin veya bilgisayardan seçin</p>
                <p className="text-slate-400 text-[11px]">PDF, DOCX, PNG, JPG, XLSX (Maks. 25MB)</p>
                <input 
                  type="file" 
                  className="hidden" 
                  id="doc-file-upload" 
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      setFormData({
                        ...formData,
                        title: formData.title || file.name,
                        fileSize: `${(file.size / (1024 * 1024)).toFixed(2)} MB`
                      });
                    }
                  }}
                />
                <label 
                  htmlFor="doc-file-upload"
                  className="inline-block px-4 py-1.5 bg-brand-purple text-white rounded-xl text-xs font-bold cursor-pointer hover:bg-brand-orange transition-all mt-2"
                >
                  Dosya Seç
                </label>
              </div>

              <div>
                <label className="text-slate-600 uppercase tracking-wider block mb-1">Belge Notu / Açıklama</label>
                <textarea 
                  rows={2}
                  placeholder="Belge ile ilgili koçluk notu..."
                  value={formData.note || ''}
                  onChange={(e) => setFormData({ ...formData, note: e.target.value })}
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
                  Belgeyi Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
