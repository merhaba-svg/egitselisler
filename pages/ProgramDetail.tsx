
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { programsData } from './Programs';
import { Users, Award, CheckCircle2, BookOpen, FileCheck, ArrowRight } from 'lucide-react';

const ProgramDetail: React.FC = () => {
  const { id } = useParams();
  const program = (programsData || []).find(p => p.id === id);

  if (!program) return (
    <div className="py-24 text-center">
      <h2 className="text-2xl font-black text-purple-950">Program Bulunamadı</h2>
      <Link to="/programlar" className="text-purple-600 mt-4 inline-block font-bold">Programlara Geri Dön</Link>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column - Content */}
        <div className="lg:col-span-2 space-y-12">
          <div>
             <Link to="/programlar" className="text-xs text-purple-600 font-black uppercase tracking-widest mb-6 inline-block hover:text-orange-600 transition-colors">← TÜM PROGRAMLAR</Link>
             <h1 className="text-4xl md:text-5xl font-medium text-purple-950 mb-6 tracking-tighter uppercase">{program.title}</h1>
             <p className="text-xl text-slate-600 leading-relaxed font-light">{program.description}</p>
          </div>

          <section>
            <h3 className="text-2xl font-medium text-purple-900 mb-4 uppercase tracking-tight flex items-center gap-4">
              <Users className="h-6 w-6 text-brand-purple" /> KİMLER İÇİN?
            </h3>
            <p className="text-slate-700 leading-relaxed bg-purple-50 p-8 rounded-[2.5rem] border-l-8 border-orange-500 font-medium">
              {program.whoIsItFor}
            </p>
          </section>

          <section>
            <h3 className="text-2xl font-black text-purple-900 mb-6 uppercase tracking-tight flex items-center gap-4">
              <Award className="h-6 w-6 text-brand-orange" /> KAZANIMLAR
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {program.gains.map((gain, idx) => (
                <div key={idx} className="flex items-start bg-white p-5 rounded-2xl border border-slate-100 shadow-sm group">
                  <div className="flex-shrink-0 mr-4 mt-0.5 text-brand-purple group-hover:scale-110 transition-transform">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <span className="text-slate-700 font-bold text-sm leading-snug">{gain}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-2xl font-black text-purple-900 mb-8 uppercase tracking-tight flex items-center gap-4">
              <BookOpen className="h-6 w-6 text-brand-purple" /> PROGRAM İÇERİĞİ
            </h3>
            <div className="space-y-4">
               {program.content.map((item, idx) => (
                 <div key={idx} className="bg-white border border-purple-50 p-6 rounded-[1.5rem] shadow-sm hover:border-orange-200 transition-all flex items-center gap-6 group">
                    <div className="w-10 h-10 rounded-xl bg-purple-100 text-brand-purple flex items-center justify-center font-bold flex-shrink-0 group-hover:bg-brand-orange group-hover:text-white transition-colors">
                      {idx + 1}
                    </div>
                    <span className="text-slate-700 font-bold">{item}</span>
                 </div>
               ))}
            </div>
          </section>

          <section className="bg-purple-950 p-10 md:p-14 rounded-[3.5rem] text-white relative overflow-hidden shadow-2xl">
             <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl"></div>
             <h3 className="text-2xl font-black mb-8 uppercase tracking-tight text-yellow-400 flex items-center gap-4">
               <FileCheck className="h-6 w-6 text-yellow-400" /> ÇIKTILAR VE RAPORLAMA
             </h3>
             <ul className="space-y-4">
               {program.outputs.map((output, idx) => (
                 <li key={idx} className="flex items-center gap-4 text-purple-50 font-medium">
                   <div className="w-2 h-2 rounded-full bg-brand-orange flex-shrink-0"></div>
                   {output}
                 </li>
               ))}
             </ul>
          </section>
        </div>

        {/* Right Column - Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-purple-50 shadow-2xl rounded-[3rem] p-10 sticky top-24 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-orange-500"></div>
            <img src={program.image} className="w-full h-56 object-cover rounded-2xl mb-8 shadow-lg" alt={program.title} />
            <div className="mb-10">
              <h4 className="text-[10px] font-black uppercase text-slate-400 mb-3 tracking-widest">PROGRAM FORMATI</h4>
              <p className="text-purple-950 font-medium text-xl">{program.format}</p>
            </div>
            
            <Link to="/iletisim" className="w-full bg-orange-500 text-white text-center py-5 rounded-2xl font-black text-lg hover:bg-orange-600 transition-all shadow-xl shadow-orange-100 mb-6 uppercase tracking-widest active:scale-95 flex items-center justify-center gap-3">
              <ArrowRight className="h-5 w-5" />
              Hemen Başvur
            </Link>
            <p className="text-center text-[10px] text-slate-400 font-black uppercase tracking-widest">Ön görüşme için form doldurun</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgramDetail;
