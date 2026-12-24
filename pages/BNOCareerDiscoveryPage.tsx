import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CareerDiscoveryCenter from '../components/bno/CareerDiscoveryCenter';

const BNOCareerDiscoveryPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen bg-white pt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Sayfa yolu" className="flex items-center gap-2 text-xs font-bold text-slate-500">
          <Link to="/bno" className="hover:text-brand-purple">BNO Ana Sayfa</Link>
          <span>/</span>
          <span className="text-brand-purple">Kariyer Keşif Merkezi</span>
        </nav>
      </div>
      <CareerDiscoveryCenter onOpenConsultation={() => navigate('/bno-kocluk-gelisim?action=consultation')} />
    </main>
  );
};

export default BNOCareerDiscoveryPage;
