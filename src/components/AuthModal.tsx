import React, { useState } from 'react';
import { X, User, Lock, Phone, ArrowLeft, CheckCircle2, Building, Target, TrendingUp, HelpCircle } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (userData: { name: string; role: string }) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  
  // Login form state
  const [loginName, setLoginName] = useState('');
  const [loginPhone, setLoginPhone] = useState('');

  // Register form state (4 business questions + basic info)
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regAge, setRegAge] = useState('');
  const [businessType, setBusinessType] = useState('b2b_sales');
  const [monthlyRevenue, setMonthlyRevenue] = useState('0_50m');
  const [mainChallenge, setMainChallenge] = useState('closing');
  const [salesExperience, setSalesExperience] = useState('beginner');

  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState(false);

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginName.trim()) {
      setError('لطفاً نام و نام خانوادگی خود را وارد کنید.');
      return;
    }
    setError('');
    setSuccessMsg(true);
    setTimeout(() => {
      onSuccess?.({ name: loginName, role: 'کاربر فروش' });
      setSuccessMsg(false);
      onClose?.();
    }, 1000);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regPhone.trim() || !regAge) {
      setError('لطفاً اطلاعات هویتی (نام، تلفن، سن) را کامل وارد کنید.');
      return;
    }
    setError('');
    setSuccessMsg(true);
    setTimeout(() => {
      onSuccess?.({ name: regName, role: 'عضو جدید' });
      setSuccessMsg(false);
      onClose?.();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#05102D]/80 backdrop-blur-sm overflow-y-auto animate-fadeIn" dir="rtl">
      <div 
        className="bg-[#FFF7E3] w-full max-w-lg rounded-3xl shadow-2xl border border-[#CDB178] overflow-hidden my-8 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-[#05102D] text-white p-6 relative flex items-center justify-between shrink-0">
          <div>
            <span className="text-xs text-[#CDB178] font-bold block mb-1">سامانه آموزشی مینی‌فروشنده</span>
            <h2 className="text-xl font-black">
              {mode === 'login' ? 'ورود به حساب کاربری' : 'ثبت‌نام کامل در مینی‌فروشنده'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition"
            aria-label="بستن"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-[#CDB178]/30 bg-[#FFF7E3] shrink-0">
          <button
            type="button"
            onClick={() => { setMode('login'); setError(''); }}
            className={`flex-1 py-3 text-center font-bold text-sm transition border-b-2 ${
              mode === 'login'
                ? 'border-[#05102D] text-[#05102D] bg-white/50'
                : 'border-transparent text-slate-500 hover:text-[#05102D]'
            }`}
          >
            ورود سریع (نام و تلفن)
          </button>
          <button
            type="button"
            onClick={() => { setMode('register'); setError(''); }}
            className={`flex-1 py-3 text-center font-bold text-sm transition border-b-2 ${
              mode === 'register'
                ? 'border-[#05102D] text-[#05102D] bg-white/50'
                : 'border-transparent text-slate-500 hover:text-[#05102D]'
            }`}
          >
            ثبت‌نام کامل (۴ سوال بیزینسی)
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {successMsg ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 bg-[#CDB178]/20 text-[#05102D] rounded-full flex items-center justify-center mx-auto text-3xl">
                <CheckCircle2 className="w-10 h-10 text-[#05102D]" />
              </div>
              <h3 className="text-xl font-black text-[#05102D]">اطلاعات با موفقیت ثبت شد!</h3>
              <p className="text-sm text-slate-600">در حال ورود به میزکار تخصصی فروش شما...</p>
            </div>
          ) : (
            <>
              {error && (
                <div className="bg-[#FFF7E3] border border-[#FFF7E3] text-[#05102D] px-4 py-3 rounded-xl text-xs font-medium">
                  {error}
                </div>
              )}

              {mode === 'login' ? (
                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#05102D] mb-1.5">
                      نام و نام خانوادگی <span className="text-[#CDB178]">*</span>
                    </label>
                    <div className="relative">
                      <User className="absolute right-3.5 top-3.5 w-5 h-5 text-slate-400" />
                      <input
                        type="text"
                        required
                        value={loginName}
                        onChange={(e) => setLoginName(e.target.value)}
                        placeholder="مثال: سارا رضایی"
                        className="w-full bg-white border border-[#CDB178]/50 rounded-xl pr-12 pl-4 py-3 text-sm text-[#05102D] focus:outline-none focus:ring-2 focus:ring-[#05102D]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#05102D] mb-1.5">
                      شماره تماس (اختیاری)
                    </label>
                    <div className="relative">
                      <Phone className="absolute right-3.5 top-3.5 w-5 h-5 text-slate-400" />
                      <input
                        type="tel"
                        value={loginPhone}
                        onChange={(e) => setLoginPhone(e.target.value)}
                        placeholder="09123456789"
                        className="w-full bg-white border border-[#CDB178]/50 rounded-xl pr-12 pl-4 py-3 text-sm text-[#05102D] focus:outline-none focus:ring-2 focus:ring-[#05102D]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#05102D] hover:bg-[#05102D]/90 text-[#FFF7E3] font-black py-3.5 rounded-xl text-sm transition shadow-lg flex items-center justify-center space-x-2 space-x-reverse"
                  >
                    <span>ورود به سیستم</span>
                    <ArrowLeft className="w-4 h-4 mr-2 text-[#CDB178]" />
                  </button>
                </form>
              ) : (
                <form onSubmit={handleRegisterSubmit} className="space-y-5">
                  <div className="bg-white/70 p-4 rounded-2xl border border-[#CDB178]/40 space-y-4">
                    <h3 className="text-xs font-extrabold text-[#05102D] uppercase tracking-wider flex items-center">
                      <User className="w-4 h-4 ml-1.5 text-[#CDB178]" />
                      اطلاعات شخصی
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-[#05102D] mb-1">
                          نام و نام خانوادگی <span className="text-[#CDB178]">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={regName}
                          onChange={(e) => setRegName(e.target.value)}
                          placeholder="مثال: علی احمدی"
                          className="w-full bg-white border border-[#CDB178]/50 rounded-xl px-3 py-2.5 text-xs text-[#05102D] focus:outline-none focus:ring-2 focus:ring-[#05102D]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#05102D] mb-1">
                          سن <span className="text-[#CDB178]">*</span>
                        </label>
                        <input
                          type="number"
                          min="18"
                          max="80"
                          required
                          value={regAge}
                          onChange={(e) => setRegAge(e.target.value)}
                          placeholder="مثال: ۲۸"
                          className="w-full bg-white border border-[#CDB178]/50 rounded-xl px-3 py-2.5 text-xs text-[#05102D] focus:outline-none focus:ring-2 focus:ring-[#05102D]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#05102D] mb-1">
                        شماره تماس <span className="text-[#CDB178]">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value)}
                        placeholder="09123456789"
                        className="w-full bg-white border border-[#CDB178]/50 rounded-xl px-3 py-2.5 text-xs text-[#05102D] focus:outline-none focus:ring-2 focus:ring-[#05102D]"
                      />
                    </div>
                  </div>

                  {/* 4 Business Questions */}
                  <div className="bg-white/70 p-4 rounded-2xl border border-[#CDB178]/40 space-y-4">
                    <h3 className="text-xs font-extrabold text-[#05102D] uppercase tracking-wider flex items-center">
                      <HelpCircle className="w-4 h-4 ml-1.5 text-[#CDB178]" />
                      سوالات بیزینسی و تخصصی فروش
                    </h3>

                    {/* Question 1 */}
                    <div>
                      <label className="block text-xs font-bold text-[#05102D] mb-1">
                        ۱. نوع حوزه فعالیت بیزینس شما چیست؟
                      </label>
                      <select
                        value={businessType}
                        onChange={(e) => setBusinessType(e.target.value)}
                        className="w-full bg-white border border-[#CDB178]/50 rounded-xl px-3 py-2.5 text-xs text-[#05102D] focus:outline-none focus:ring-2 focus:ring-[#05102D]"
                      >
                        <option value="b2b_sales">فروش سازمانی و B2B</option>
                        <option value="b2c_retail">فروشگاهی و B2C</option>
                        <option value="services">خدمات تخصصی و مشاوره</option>
                        <option value="digital_products">محصولات دیجیتال و آموزشی</option>
                      </select>
                    </div>

                    {/* Question 2 */}
                    <div>
                      <label className="block text-xs font-bold text-[#05102D] mb-1">
                        ۲. میانگین فروش ماهانه تیم شما چقدر است؟
                      </label>
                      <select
                        value={monthlyRevenue}
                        onChange={(e) => setMonthlyRevenue(e.target.value)}
                        className="w-full bg-white border border-[#CDB178]/50 rounded-xl px-3 py-2.5 text-xs text-[#05102D] focus:outline-none focus:ring-2 focus:ring-[#05102D]"
                      >
                        <option value="0_50m">زیر ۵۰ میلیون تومان</option>
                        <option value="50_200m">بین ۵۰ تا ۲۰۰ میلیون تومان</option>
                        <option value="200m_plus">بیش از ۲۰۰ میلیون تومان</option>
                      </select>
                    </div>

                    {/* Question 3 */}
                    <div>
                      <label className="block text-xs font-bold text-[#05102D] mb-1">
                        ۳. بزرگترین چالش فعلی شما در فرآیند فروش چیست؟
                      </label>
                      <select
                        value={mainChallenge}
                        onChange={(e) => setMainChallenge(e.target.value)}
                        className="w-full bg-white border border-[#CDB178]/50 rounded-xl px-3 py-2.5 text-xs text-[#05102D] focus:outline-none focus:ring-2 focus:ring-[#05102D]"
                      >
                        <option value="closing">نهایی کردن معامله (بستن قرارداد)</option>
                        <option value="objection">مدیریت ایرادات و نه شنیدن مشتری</option>
                        <option value="lead_gen">جذب لید و مشتریان بالقوه جدید</option>
                        <option value="follow_up">پیگیری منظم و حفظ ارتباط</option>
                      </select>
                    </div>

                    {/* Question 4 */}
                    <div>
                      <label className="block text-xs font-bold text-[#05102D] mb-1">
                        ۴. سطح تجربه خود یا تیمتان در مذاکره فروش چگونه است؟
                      </label>
                      <select
                        value={salesExperience}
                        onChange={(e) => setSalesExperience(e.target.value)}
                        className="w-full bg-white border border-[#CDB178]/50 rounded-xl px-3 py-2.5 text-xs text-[#05102D] focus:outline-none focus:ring-2 focus:ring-[#05102D]"
                      >
                        <option value="beginner">مبتدی (نیاز به آموزش از صفر)</option>
                        <option value="intermediate">متوسط (دارای تجربه عملی)</option>
                        <option value="advanced">حرفه‌ای (به دنبال بهینه‌سازی پیشرفته)</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#05102D] hover:bg-[#05102D]/90 text-[#FFF7E3] font-black py-3.5 rounded-xl text-sm transition shadow-lg flex items-center justify-center space-x-2 space-x-reverse"
                  >
                    <span>تکمیل ثبت‌نام و ورود به میزکار</span>
                    <ArrowLeft className="w-4 h-4 mr-2 text-[#CDB178]" />
                  </button>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
