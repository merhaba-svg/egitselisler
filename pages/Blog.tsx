
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BlogPost } from '../types';

export const posts: BlogPost[] = [
  { 
    id: 'hizli-okuma-ve-anlama-teknikleri-fixoku', 
    title: 'Yeni Nesil Sınavlarda ve Hayatta Hızlı Okuma & Anlama: Fixoku Metodu', 
    category: 'hızlı okuma', 
    excerpt: 'LGS ve YKS uzun paragraf sorularında 20-30 dakika kazandıran, göz kası antrenmanı, blok okuma ve iç seslendirmeyi azaltarak anlama oranını artıran bilimsel Fixoku ilkeleri...' 
  },
  { id: 'ergenlikte-dil-kaliplari', title: 'Ergenlik Döneminde Ebeveyn Olmak: Dil Kalıpları', category: 'veli', excerpt: 'Çocuğunuzla çatışmak yerine uzlaşmayı sağlayan NLP teknikleri ve iletişim stratejileri...' },
  { id: 'ogrenci-vize-basvurusu-dikkat-edilmesi-gerekenler', title: 'Öğrenci Vize Başvurusunda Dikkat Edilmesi Gerekenler', category: 'yurt dışı eğitim', excerpt: 'Yurt dışında eğitim almak için en kritik adım olan vize sürecinde başarıyı yakalamanın yolları ve stratejik ipuçları...' },
  { id: 'meslek-secimi-hatalari', title: 'Meslek Seçerken Yapılan 5 Kritik Hata', category: 'öğrenci', excerpt: 'Doğru meslek seçimi sadece üniversite tercihi değil, hayat tercihi yapmaktır...' },
  { id: 'duygusal-dayaniklilik', title: 'Duygusal Dayanıklılık: Zor Zamanlarda Ayakta Kalmak', category: 'kişisel gelişim', excerpt: 'Resilience becerisi günümüz dünyasında neden en önemli yetkinlik?' },
  { id: 'yapay-zeka-meslekler', title: 'Yapay Zeka Çağında Geleceğin Öne Çıkan Meslekleri', category: 'meslekler', excerpt: 'Hangi meslekler yok olacak, hangileri evrilecek? Geleceğin dünyasında parlayacak stratejik mesleklerin analizi.' },
];

const Blog: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Tümü');

  const categories = ['Tümü', 'Hızlı Okuma', 'Öğrenci', 'Veli', 'Kişisel Gelişim', 'Meslekler', 'Yurt Dışı Eğitim'];

  const filteredPosts = selectedCategory === 'Tümü'
    ? posts
    : posts.filter(post => post.category.toLowerCase() === selectedCategory.toLowerCase());

  const getCategoryBadgeClass = (category: string) => {
    switch (category) {
      case 'hızlı okuma':
        return 'text-[#F15A24] bg-orange-50 border border-orange-200/60';
      case 'yurt dışı eğitim':
        return 'text-emerald-600 bg-emerald-50 border border-emerald-200/60';
      case 'öğrenci':
        return 'text-blue-600 bg-blue-50 border border-blue-200/60';
      case 'veli':
        return 'text-amber-600 bg-amber-50 border border-amber-200/60';
      case 'meslekler':
        return 'text-cyan-600 bg-cyan-50 border border-cyan-200/60';
      default:
        return 'text-purple-600 bg-purple-50 border border-purple-200/60';
    }
  };

  const getAccentBgClass = (category: string) => {
    switch (category) {
      case 'hızlı okuma':
        return 'bg-orange-50';
      case 'yurt dışı eğitim':
        return 'bg-emerald-50';
      case 'öğrenci':
        return 'bg-blue-50';
      default:
        return 'bg-purple-50';
    }
  };

  const getLinkColorClass = (category: string) => {
    switch (category) {
      case 'hızlı okuma':
        return 'text-[#F15A24]';
      case 'yurt dışı eğitim':
        return 'text-emerald-600';
      default:
        return 'text-purple-600';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-black text-purple-950 mb-4 uppercase tracking-tighter">BLOG YAZILARI</h1>
          <p className="text-slate-600 font-medium">Gelecek tasarımı, hızlı okuma & anlama, kariyer farkındalığı ve bilinçli ebeveynlik üzerine profesyonel perspektifler.</p>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto scrollbar-hide">
          {categories.map(cat => (
            <button 
              key={cat} 
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all shadow-2xs whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-purple-950 text-white shadow-md'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-orange-400 hover:text-orange-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        {filteredPosts.map(post => (
          <Link 
            key={post.id} 
            to={`/blog/${post.id}`} 
            className="group bg-white rounded-[2.5rem] p-8 sm:p-10 border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-slate-300 transition-all flex flex-col relative overflow-hidden"
          >
            <div className={`absolute top-0 right-0 w-32 h-32 rounded-full -mr-16 -mt-16 group-hover:bg-orange-100/50 transition-colors ${getAccentBgClass(post.category)}`}></div>
            <span className={`relative z-10 text-[10px] font-black uppercase tracking-widest px-3.5 py-1.5 rounded-full self-start mb-6 ${getCategoryBadgeClass(post.category)}`}>
              {post.category}
            </span>
            <h3 className="relative z-10 text-2xl font-black text-slate-900 mb-4 group-hover:text-[#F15A24] transition-colors leading-snug">
              {post.title}
            </h3>
            <p className="relative z-10 text-slate-600 mb-8 leading-relaxed font-medium line-clamp-3">
              {post.excerpt}
            </p>
            <div className="relative z-10 mt-auto flex justify-end items-center text-[11px] text-slate-400 font-black uppercase tracking-[0.2em]">
               <span className={`${getLinkColorClass(post.category)} group-hover:translate-x-2 transition-transform inline-flex items-center gap-2 font-bold`}>
                 OKUMAYA BAŞLA 
                 <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                 </svg>
               </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Blog;