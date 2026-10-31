import React, { useState } from 'react';
import { 
  CheckSquare, 
  Plus, 
  Clock, 
  Calendar, 
  CheckCircle2, 
  AlertCircle, 
  Trash2, 
  Filter
} from 'lucide-react';
import { ExtendedCoachingStudent, StudentDetailedTask } from './types';

interface TasksViewProps {
  students?: ExtendedCoachingStudent[];
  selectedStudentId: string | null;
  onSelectStudent: (id: string) => void;
  onUpdateStudent: (updatedStudent: ExtendedCoachingStudent) => void;
}

export const TasksView: React.FC<TasksViewProps> = ({
  students = [],
  selectedStudentId,
  onSelectStudent,
  onUpdateStudent
}) => {
  const safeStudents = students || [];
  const activeStudents = safeStudents.filter(s => !s.isArchived);
  const currentStudent = selectedStudentId 
    ? safeStudents.find(s => s.id === selectedStudentId) 
    : activeStudents[0];

  const [filter, setFilter] = useState<'ALL' | 'PENDING' | 'COMPLETED'>('ALL');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // New task form
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Matematik');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState<'Düşük' | 'Orta' | 'Yüksek'>('Yüksek');

  if (!currentStudent) {
    return (
      <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center text-slate-500">
        Henüz aktif öğrenci bulunmuyor.
      </div>
    );
  }

  const tasks = currentStudent.detailedTasks || [];

  const filteredTasks = tasks.filter(t => {
    if (filter === 'PENDING') return t.status !== 'Tamamlandı';
    if (filter === 'COMPLETED') return t.status === 'Tamamlandı';
    return true;
  });

  const handleToggleTaskStatus = (taskId: string) => {
    const updated = tasks.map(t => {
      if (t.id === taskId) {
        const isDone = t.status === 'Tamamlandı';
        return {
          ...t,
          status: isDone ? ('Devam Ediyor' as any) : ('Tamamlandı' as any),
          completionPercentage: isDone ? 50 : 100
        };
      }
      return t;
    });

    onUpdateStudent({
      ...currentStudent,
      detailedTasks: updated,
      updatedAt: new Date().toISOString()
    });
  };

  const handleDeleteTask = (taskId: string) => {
    const updated = tasks.filter(t => t.id !== taskId);
    onUpdateStudent({
      ...currentStudent,
      detailedTasks: updated,
      updatedAt: new Date().toISOString()
    });
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTask: StudentDetailedTask = {
      id: `task-${Date.now()}`,
      studentId: currentStudent.id,
      title: title.trim(),
      description: description.trim(),
      category: category.trim(),
      assignedDate: new Date().toISOString().split('T')[0],
      dueDate: dueDate || new Date(Date.now() + 7 * 24 * 3600 * 1000).toISOString().split('T')[0],
      priority,
      status: 'Bekliyor',
      completionPercentage: 0
    };

    onUpdateStudent({
      ...currentStudent,
      detailedTasks: [newTask, ...tasks],
      updatedAt: new Date().toISOString()
    });

    setIsModalOpen(false);
    setTitle('');
    setDescription('');
    setDueDate('');
  };

  return (
    <div id="coaching-tasks-view" className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <CheckSquare className="w-5 h-5 text-orange-600" />
            <h2 className="text-lg font-black text-slate-900 tracking-tight">
              Görevler & Ödev Takip Modülü
            </h2>
          </div>
          <p className="text-xs text-slate-500 font-medium">
            Koçluk görüşmelerinde atanan akademik ve alışkanlık görevlerinin teslim tarihini ve durumunu izleyin.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <select
            value={currentStudent.id}
            onChange={(e) => onSelectStudent(e.target.value)}
            className="p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
          >
            {activeStudents.map(s => (
              <option key={s.id} value={s.id}>
                {s.studentName} ({s.studentGrade})
              </option>
            ))}
          </select>

          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-xl text-xs font-black shadow-xs cursor-pointer transition-all shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Yeni Görev Ekle</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-xs font-bold text-slate-600">
          <button
            onClick={() => setFilter('ALL')}
            className={`px-3 py-1 rounded-lg transition-all ${filter === 'ALL' ? 'bg-white text-slate-900 shadow-xs' : 'hover:text-slate-900'}`}
          >
            Tüm Görevler ({tasks.length})
          </button>
          <button
            onClick={() => setFilter('PENDING')}
            className={`px-3 py-1 rounded-lg transition-all ${filter === 'PENDING' ? 'bg-white text-orange-700 shadow-xs' : 'hover:text-slate-900'}`}
          >
            Devam Edenler ({tasks.filter(t => t.status !== 'Tamamlandı').length})
          </button>
          <button
            onClick={() => setFilter('COMPLETED')}
            className={`px-3 py-1 rounded-lg transition-all ${filter === 'COMPLETED' ? 'bg-white text-emerald-700 shadow-xs' : 'hover:text-slate-900'}`}
          >
            Tamamlananlar ({tasks.filter(t => t.status === 'Tamamlandı').length})
          </button>
        </div>
      </div>

      {/* Tasks List */}
      <div className="space-y-3">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => {
            const isDone = task.status === 'Tamamlandı';
            const isOverdue = !isDone && new Date(task.dueDate) < new Date();

            return (
              <div
                key={task.id}
                className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs ${
                  isDone 
                    ? 'bg-slate-50/70 border-slate-200 text-slate-500' 
                    : isOverdue 
                    ? 'bg-red-50/40 border-red-200 text-slate-900' 
                    : 'bg-white border-slate-200 hover:border-orange-200'
                }`}
              >
                <div className="flex items-start gap-3">
                  <button
                    onClick={() => handleToggleTaskStatus(task.id)}
                    className={`w-6 h-6 rounded-lg flex items-center justify-center transition-colors shrink-0 mt-0.5 cursor-pointer ${
                      isDone 
                        ? 'bg-emerald-600 text-white shadow-xs' 
                        : 'bg-slate-100 hover:bg-orange-100 text-slate-400 hover:text-orange-600 border border-slate-300'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </button>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className={`text-sm font-black ${isDone ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                        {task.title}
                      </h4>
                      <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                        {task.category}
                      </span>
                      <span className={`text-[10px] font-black px-2 py-0.5 rounded-md ${
                        task.priority === 'Yüksek' ? 'bg-red-100 text-red-700' : task.priority === 'Orta' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {task.priority} Öncelik
                      </span>
                    </div>

                    {task.description && (
                      <p className="text-slate-600 leading-relaxed max-w-2xl font-medium">
                        {task.description}
                      </p>
                    )}

                    <div className="flex items-center gap-3 text-[11px] text-slate-400 font-semibold pt-0.5">
                      <span>Veriliş: {task.assignedDate}</span>
                      <span>•</span>
                      <span className={isOverdue ? 'text-red-600 font-bold' : ''}>
                        Son Teslim: {task.dueDate} {isOverdue && '(Süresi Geçti)'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center">
                  <div className="text-right">
                    <span className={`text-[11px] font-black px-2.5 py-1 rounded-full ${
                      isDone ? 'bg-emerald-100 text-emerald-800' : 'bg-orange-100 text-orange-900'
                    }`}>
                      {isDone ? 'Tamamlandı' : 'Devam Ediyor'}
                    </span>
                  </div>

                  <button
                    onClick={() => handleDeleteTask(task.id)}
                    className="p-1 text-slate-300 hover:text-red-500 transition-colors cursor-pointer"
                    title="Görevi Sil"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="bg-white p-8 rounded-2xl border border-slate-200 text-center space-y-2">
            <CheckSquare className="w-8 h-8 text-slate-300 mx-auto" />
            <p className="text-xs text-slate-600 font-bold">
              Bu filtreye uygun görev bulunmuyor.
            </p>
          </div>
        )}
      </div>

      {/* Add Task Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 border border-slate-200 shadow-2xl space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-black text-slate-900">Yeni Görev / Ödev Ata</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-700">✕</button>
            </div>

            <form onSubmit={handleAddTask} className="space-y-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Görev Başlığı *</label>
                <input
                  type="text"
                  required
                  placeholder="Örn: Paragrafta Ana Düşünce 50 Soru"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold text-slate-900"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Açıklama / Yöntem</label>
                <textarea
                  rows={2}
                  placeholder="Süre tutarak çözülmesi, yanlışların hata analizine yazılması..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Ders / Kategori</label>
                  <input
                    type="text"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Öncelik</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as any)}
                    className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                  >
                    <option value="Düşük">Düşük</option>
                    <option value="Orta">Orta</option>
                    <option value="Yüksek">Yüksek</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Son Teslim Tarihi</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full p-2 bg-slate-50 border border-slate-300 rounded-xl font-bold"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl font-bold cursor-pointer"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-orange-600 text-white rounded-xl font-black hover:bg-orange-700 cursor-pointer"
                >
                  Görevi Ata
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
