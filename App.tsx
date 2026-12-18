
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Programs from './pages/Programs';
import ProgramDetail from './pages/ProgramDetail';
import Blog from './pages/Blog';
import BlogPostDetail from './pages/BlogPostDetail';
import Contact from './pages/Contact';
import BNO from './pages/BNO';
import CareerAtlas from './pages/CareerAtlas';
import ExamsGuide from './pages/ExamsGuide';
import Seminars from './pages/Seminars';
import CRM from './pages/CRM';
import BNODrama from './pages/BNODrama';
import BrandIdentity from './pages/BrandIdentity';
import Enneagram from './pages/Enneagram';
import StudentCoaching from './pages/StudentCoaching';
import CoachAdmin from './pages/CoachAdmin';
import StudentPortal from './pages/StudentPortal';
import Payment from './pages/Payment';
import BasariAkademisi from './pages/BasariAkademisi';
import LGSFixokuCoaching from './pages/LGSFixokuCoaching';
import { LeadCRM } from './pages/LeadCRM';
import { NuttyPricingPage } from './pages/NuttyPricingPage';
import { FixokuPage } from './pages/FixokuPage';
import BookClubPage from './pages/BookClubPage';
import YurtDisiEgitimPage from './pages/YurtDisiEgitimPage';
import PartnersPage from './pages/PartnersPage';
import BNOKoclukGelisim from './pages/BNOKoclukGelisim';
import APExamPage from './pages/APExamPage';
import IBExamPage from './pages/IBExamPage';
import ALevelPage from './pages/ALevelPage';
import SATExamPage from './pages/SATExamPage';
import IELTSExamPage from './pages/IELTSExamPage';
import TOEFLPage from './pages/TOEFLPage';
import BNOYolHaritam from './pages/BNOYolHaritam';
import BNOInternationalExamsGuidePage from './pages/BNOInternationalExamsGuidePage';
import BNOPortfolioGuidePage from './pages/BNOPortfolioGuidePage';
import BNOFamilyGuidePage from './pages/BNOFamilyGuidePage';
import BNOCareerOrientationTestPage from './pages/BNOCareerOrientationTestPage';
import AtolyelerWorkshopPage from './pages/AtolyelerWorkshopPage';

// Eski BNO adresini korurken menüdeki giriş bağlantısını gerçek öğrenci girişine aç.
const BnoAcademyEntry: React.FC = () => {
  const location = useLocation();
  return new URLSearchParams(location.search).get('login') === 'true'
    ? <BasariAkademisi initialTab="portal" />
    : <BNO />;
};

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bno" element={<BNO />} />
          <Route path="/buyuyunce-ne-olacaksin" element={<BNO />} />
          <Route path="/programlar/bno" element={<BNO />} />
          {/* BNO 6 Alt Başlık Sayfaları */}
          <Route path="/bno/yol-haritam" element={<BNOYolHaritam />} />
          <Route path="/yol-haritam" element={<BNOYolHaritam />} />
          <Route path="/bno/uluslararasi-programlar" element={<BNOInternationalExamsGuidePage />} />
          <Route path="/bno/uluslararasi-akademik-programlar" element={<BNOInternationalExamsGuidePage />} />
          <Route path="/bno-uluslararasi-programlar" element={<BNOInternationalExamsGuidePage />} />
          <Route path="/bno/portfolyo-rehberi" element={<BNOPortfolioGuidePage />} />
          <Route path="/bno/portfolyo" element={<BNOPortfolioGuidePage />} />
          <Route path="/portfolyo-rehberi" element={<BNOPortfolioGuidePage />} />
          <Route path="/bno/aile-rehberi" element={<BNOFamilyGuidePage />} />
          <Route path="/aile-rehberi" element={<BNOFamilyGuidePage />} />
          <Route path="/bno/meslek-ve-yonelim-testi" element={<BNOCareerOrientationTestPage />} />
          <Route path="/meslek-ve-yonelim-testi" element={<BNOCareerOrientationTestPage />} />

          {/* Atölye Çalışmaları ve Workshoplar */}
          <Route path="/atolye-calismalari-ve-workshoplar" element={<AtolyelerWorkshopPage />} />
          <Route path="/atolye-calismalari" element={<AtolyelerWorkshopPage />} />
          <Route path="/atolyeler-ve-workshop" element={<AtolyelerWorkshopPage />} />
          <Route path="/atolyeler" element={<AtolyelerWorkshopPage />} />
          <Route path="/workshoplar" element={<AtolyelerWorkshopPage />} />

          {/* Uluslararası Akademik Programlar ve Sınavlar */}
          <Route path="/ap-sinavi" element={<APExamPage />} />
          <Route path="/ap" element={<APExamPage />} />
          <Route path="/ap-sinav" element={<APExamPage />} />
          <Route path="/programlar/bno/ap-sinavi" element={<APExamPage />} />
          <Route path="/bno/ap-sinavi" element={<APExamPage />} />
          <Route path="/sinavlar/ap" element={<APExamPage />} />

          <Route path="/ib-diploma" element={<IBExamPage />} />
          <Route path="/ib" element={<IBExamPage />} />
          <Route path="/programlar/bno/ib" element={<IBExamPage />} />
          <Route path="/bno/ib" element={<IBExamPage />} />
          <Route path="/sinavlar/ib" element={<IBExamPage />} />

          <Route path="/a-level" element={<ALevelPage />} />
          <Route path="/alevel" element={<ALevelPage />} />
          <Route path="/programlar/bno/a-level" element={<ALevelPage />} />
          <Route path="/bno/a-level" element={<ALevelPage />} />
          <Route path="/sinavlar/a-level" element={<ALevelPage />} />

          <Route path="/sat-sinavi" element={<SATExamPage />} />
          <Route path="/sat" element={<SATExamPage />} />
          <Route path="/programlar/bno/sat" element={<SATExamPage />} />
          <Route path="/bno/sat" element={<SATExamPage />} />
          <Route path="/sinavlar/sat" element={<SATExamPage />} />

          <Route path="/ielts-sinavi" element={<IELTSExamPage />} />
          <Route path="/ielts" element={<IELTSExamPage />} />
          <Route path="/programlar/bno/ielts" element={<IELTSExamPage />} />
          <Route path="/bno/ielts" element={<IELTSExamPage />} />
          <Route path="/sinavlar/ielts" element={<IELTSExamPage />} />

          <Route path="/toefl-sinavi" element={<TOEFLPage />} />
          <Route path="/toefl" element={<TOEFLPage />} />
          <Route path="/toefl-ibt" element={<TOEFLPage />} />
          <Route path="/programlar/bno/toefl" element={<TOEFLPage />} />
          <Route path="/bno/toefl" element={<TOEFLPage />} />
          <Route path="/sinavlar/toefl" element={<TOEFLPage />} />
          <Route path="/bno-kocluk-programlari" element={<BNOKoclukGelisim />} />
          <Route path="/kocluk-programlari" element={<BNOKoclukGelisim />} />
          <Route path="/bno-kocluk-gelisim" element={<BNOKoclukGelisim />} />
          <Route path="/bno-kocluk-gelisim-programlari" element={<BNOKoclukGelisim />} />
          <Route path="/programlar/bno-kocluk-gelisim" element={<BNOKoclukGelisim />} />
          <Route path="/bno-kocluk-paketleri" element={<BNOKoclukGelisim />} />
          <Route path="/oku-dusun-konus" element={<BookClubPage />} />
          <Route path="/workshoplar/oku-dusun-konus" element={<BookClubPage />} />
          <Route path="/kitap-kulubu" element={<BookClubPage />} />
          <Route path="/programlar/oku-dusun-konus" element={<BookClubPage />} />
          <Route path="/hizli-okuma-fixoku" element={<FixokuPage />} />
          <Route path="/fixoku" element={<FixokuPage />} />
          <Route path="/hizli-okuma" element={<FixokuPage />} />
          <Route path="/programlar/hizli-okuma-fixoku" element={<FixokuPage />} />
          <Route path="/programlar" element={<Programs />} />
          <Route path="/programlar/lgs-fixoku-kocluk" element={<LGSFixokuCoaching />} />
          <Route path="/bno-arsiv" element={<BNO />} />
          <Route path="/bno-basari-akademisi" element={<BnoAcademyEntry />} />
          <Route path="/yurt-disi-egitim" element={<YurtDisiEgitimPage />} />
          <Route path="/yurtdisi-egitim" element={<YurtDisiEgitimPage />} />
          <Route path="/programlar/yurt-disi-egitim" element={<YurtDisiEgitimPage />} />
          <Route path="/programlar/bno/yurt-disi-egitim" element={<YurtDisiEgitimPage />} />
          <Route path="/is-ortaklarimiz" element={<PartnersPage />} />
          <Route path="/program-partnerlerimiz" element={<PartnersPage />} />
          <Route path="/partnerlerimiz" element={<PartnersPage />} />
          <Route path="/is-ortaklari" element={<PartnersPage />} />
          <Route path="/programlar/bno/kariyer-atlasi" element={<CareerAtlas />} />
          <Route path="/programlar/bno/sinavlar-rehberi" element={<ExamsGuide />} />
          <Route path="/programlar/bno/drama-atolyeleri" element={<BNODrama />} />
          <Route path="/programlar/:id" element={<ProgramDetail />} />
          <Route path="/seminerler" element={<AtolyelerWorkshopPage />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogPostDetail />} />
          <Route path="/iletisim" element={<Contact />} />
          <Route path="/crm" element={<CRM />} />
          <Route path="/aday-crm" element={<LeadCRM />} />
          <Route path="/aday-gorusme-crm" element={<LeadCRM />} />
          <Route path="/lead-crm" element={<LeadCRM />} />
          <Route path="/bilim-steam" element={<NuttyPricingPage />} />
          <Route path="/nutty-scientists" element={<NuttyPricingPage />} />
          <Route path="/nutty-scientists/programlar" element={<NuttyPricingPage />} />
          <Route path="/nutty-scientists/programlar-fiyatlar" element={<NuttyPricingPage />} />
          <Route path="/nutty-fiyatlar" element={<NuttyPricingPage />} />
          <Route path="/bilim-steam/nutty-scientists" element={<NuttyPricingPage />} />
          <Route path="/bilim-steam/programlar-fiyatlar" element={<NuttyPricingPage />} />
          <Route path="/marka-kimligi" element={<BrandIdentity />} />
          <Route path="/enneagram" element={<Enneagram />} />
          <Route path="/ogrenci-koclugu" element={<StudentCoaching />} />
          <Route path="/kocluk-paneli" element={<CoachAdmin />} />
          <Route path="/ogrenci-portali" element={<StudentPortal />} />
          <Route path="/basari-akademisi" element={<BNO defaultSection="basari" />} />
          <Route path="/odeme" element={<Payment />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
