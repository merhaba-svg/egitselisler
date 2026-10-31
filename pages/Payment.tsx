
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';
import { CreditCard, ShieldCheck, CheckCircle2, ArrowRight, Lock } from 'lucide-react';
import { Student } from '../types';

const Payment: React.FC = () => {
  const navigate = useNavigate();
  const [student, setStudent] = useState<Student | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    console.log("Payment page mounted. Checking session...");
    const activeStudentRaw = sessionStorage.getItem('yuka_active_student');
    if (!activeStudentRaw) {
      console.log("No student data found in session, redirecting to BNO");
      navigate('/bno-basari-akademisi');
      return;
    }
    try {
      const s = JSON.parse(activeStudentRaw);
      console.log("Payment for student:", s.studentName, "Status:", s.paymentStatus);
      setStudent(s);
      
      if (s.paymentStatus === 'Ödendi') {
        console.log("Already paid, redirecting to portal");
        navigate('/ogrenci-portali');
      }
    } catch (e) {
      console.error("Error parsing student data in payment", e);
      navigate('/bno-basari-akademisi');
    }
  }, [navigate]);

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      
      if (student) {
        const rawPrice = student.selectedPackagePrice || '₺4.250';
        const parsedAmount = parseInt(rawPrice.replace(/[^0-9]/g, '')) || 4250;
        const updatedStudent = { 
          ...student, 
          paymentStatus: 'Ödendi' as const,
          amountPaid: parsedAmount
        };
        
        // Update Session
        sessionStorage.setItem('yuka_active_student', JSON.stringify(updatedStudent));
        
        // Update LocalStorage (CRM)
        const studentsRaw = localStorage.getItem('yuka_crm_students');
        if (studentsRaw) {
          const students: Student[] = JSON.parse(studentsRaw);
          const idx = students.findIndex(s => s.id === student.id);
          if (idx !== -1) {
            students[idx] = updatedStudent;
            localStorage.setItem('yuka_crm_students', JSON.stringify(students));
          }
        }

        // Auto redirect after success message
        setTimeout(() => {
          navigate('/ogrenci-portali');
        }, 2000);
      }
    }, 2000);
  };

  if (!student) return null;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-xl w-full">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <Logo className="h-12 max-h-12" />
          </div>
          <h1 className="text-3xl font-black text-brand-purple uppercase tracking-tighter italic">Güvenli Ödeme Paneli</h1>
          <p className="text-slate-400 text-xs font-black uppercase tracking-widest mt-2 px-12 leading-relaxed">
            Programa erişim sağlamak için ödeme işlemini tamamlamanız gerekmektedir.
          </p>
        </div>

        <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100">
          <div className="bg-brand-purple p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16"></div>
            <div className="relative z-10">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] opacity-60 block mb-2">Seçilen Program</span>
              <h2 className="text-2xl font-bold uppercase tracking-tight">{student.programName || 'Kariyer Paketi'}</h2>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="text-4xl font-black italic tracking-tighter">{student.selectedPackagePrice || '₺4.250'}</span>
                <span className="text-xs font-bold uppercase tracking-widest opacity-60">Kargo Dahil Değil</span>
              </div>
            </div>
          </div>

          <div className="p-8 md:p-12">
            {!isSuccess ? (
              <form onSubmit={handlePayment} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Kart Üzerindeki İsim</label>
                  <input 
                    required 
                    type="text" 
                    placeholder="AD SOYAD" 
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-brand-purple font-bold" 
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Kart Numarası</label>
                  <div className="relative">
                    <input 
                      required 
                      type="text" 
                      placeholder="0000 0000 0000 0000" 
                      className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-brand-purple font-bold pl-14" 
                    />
                    <CreditCard className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-300" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Skt</label>
                    <input 
                      required 
                      type="text" 
                      placeholder="AA/YY" 
                      className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-brand-purple font-bold text-center" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Cvv</label>
                    <input 
                      required 
                      type="text" 
                      placeholder="***" 
                      className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 outline-none focus:border-brand-purple font-bold text-center" 
                    />
                  </div>
                </div>

                <button 
                  disabled={isProcessing}
                  type="submit" 
                  className="w-full bg-brand-orange text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-brand-purple transition-all shadow-xl mt-4 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>İŞLEM YAPILIYOR...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-6 h-6" />
                      <span>ÖDEMEYİ GÜVENLE TAMAMLA</span>
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-2 text-slate-400">
                  <Lock className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">256-bit SSL Güvenli Altyapı</span>
                </div>
              </form>
            ) : (
              <div className="text-center py-12 animate-fade-in">
                <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-green-100 animate-bounce">
                  <CheckCircle2 className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-3xl font-black text-brand-purple uppercase tracking-tighter italic mb-4">Ödeme Başarılı!</h3>
                <p className="text-slate-500 font-bold mb-8">Kaydınız tamamlandı. Platforma yönlendiriliyorsunuz...</p>
                <div className="flex items-center justify-center gap-2 text-brand-purple font-black uppercase tracking-widest text-xs">
                  <span>SABIRSIZLANIYORUZ</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 flex justify-center gap-8 grayscale opacity-50">
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" referrerPolicy="no-referrer" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" referrerPolicy="no-referrer" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-5" referrerPolicy="no-referrer" />
        </div>
      </div>
    </div>
  );
};

export default Payment;
