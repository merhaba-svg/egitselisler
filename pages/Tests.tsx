
import React from 'react';
import { Inventory } from '../types';

const inventories: Inventory[] = [
  {
    id: 'career',
    title: 'Meslek Belirleme Testleri',
    description: 'Bilimsel temelli Holland Envanteri ve ilgi alanları analizi ile hangi mesleğe ne kadar yatkın olduğunuzu keşfedin. Raporlanan sonuçlar uzmanlarımızca yorumlanır.',
    icon: '🧭'
  },
  {
    id: 'personality',
    title: 'Takım Rolü & Performans Envanterleri',
    description: 'Belbin temelli analizlerle ekip içindeki en verimli olduğunuz rolleri belirleyin. Kolektif çalışma becerilerinizi ve potansiyelinizi profesyonel raporlarla ölçün.',
    icon: '🤝'
  },
  {
    id: 'nlp',
    title: 'NLP & Zihinsel Süreç Analizleri',
    description: 'Zihinsel filtrelerinizi, baskın temsil sistemlerinizi ve sınırlayıcı inançlarınızı fark etmenizi sağlayan derinlikli bir analiz süreci.',
    icon: '🧠'
  }
];

const Tests: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="text-4xl font-bold text-blue-950 mb-6 uppercase tracking-tighter">Testler & Envanterler</h1>
        <p className="text-xl text-slate-600 leading-relaxed">
          Gelişimin ilk adımı kendini doğru tanımaktır. Bilimsel temelli, raporlanan ve profesyonel olarak yorumlanan testlerimizle farkındalığınızı artırın.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {inventories.map((test) => (
          <div key={test.id} className="bg-white p-10 rounded-3xl border border-slate-100 shadow-sm hover:shadow-2xl transition-all flex flex-col">
            <div className="flex justify-between items-start mb-6">
              <div className="text-5xl">{test.icon}</div>
            </div>
            <h3 className="text-2xl font-bold text-blue-900 mb-4">{test.title}</h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-8 flex-grow">{test.description}</p>
            <button className="bg-slate-50 hover:bg-blue-600 hover:text-white text-blue-600 font-bold py-3 rounded-xl transition-all border border-blue-100">
              Süreci ve Örnek Raporu İncele
            </button>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 text-white rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="max-w-xl">
           <h2 className="text-3xl font-bold mb-4">Kurumsal Envanter Çözümleri</h2>
           <p className="text-slate-300">Şirketinizdeki ekiplerin yetkinlik analizi ve doğru pozisyon eşleşmeleri için toplu envanter çözümlerimiz hakkında bilgi alın.</p>
        </div>
        <button className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold whitespace-nowrap hover:bg-blue-700 transition-all">Teklif İste</button>
      </div>
    </div>
  );
};

export default Tests;
