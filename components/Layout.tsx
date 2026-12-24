
import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="site-shell flex flex-col min-h-screen bg-white text-slate-900">
      <Navbar />
      <main className="flex-grow pt-16 bg-white">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
