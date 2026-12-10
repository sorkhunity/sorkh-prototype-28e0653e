import React, { useState } from 'react';
import { X, Sparkles, User, Briefcase, CheckCircle2 } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (userData: { name: string; email: string; isNew: boolean }) => void;
}

export function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('signup');
  
  // Login fields
  const [loginFullName, setLoginFullName] = useState('');
  
  // Signup fields
  const [signupFullName, setSignupFullName] = useState('');
  const [age, setAge] = useState('');
  const [contact, setContact] = useState('');
  
  // 4 Business Questions for Signup
  const [bizQ1, setBizQ1] = useState('شروع از صفر و جذب اولین مشتری');
  const [bizQ2, setBizQ2] = useState('حوزه خدمات و آموزش آنلاین');
  const [bizQ3, setBizQ3] = useState('کمتر از ۵۰ میلیون تومان');
  const [bizQ4, setBizQ4] = useState('افزایش نرخ تبدیل و بستن قرارداد');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginFullName.trim()) {
      setError('لطفاً نام و نام خانوادگی خود را وارد کنید.');
      return;
    }
    setError(null);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSuccess?.({ name: loginFullName, email: 'user@miniforooshande.ir', isNew: false });
      onClose?.();
    }, 600);
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signupFullName.trim()) {
      setError('لطفاً نام و نام خانوادگی را وارد کنید.');
      return;
    }
    if (!age.trim() || isNaN(Number(age))) {
      setError('لطفاً سن خود را به صورت عدد وارد کنید.');
      return;
    }
    if (!contact.trim()) {
      setError('لطفاً ایمیل یا شماره تماس را وارد کنید.');
      return;
    }

    setError(null);
    setLoading(true);
    
    // Save to db if needed
    db.insert('users_profile', {
      full_name: signupFullName,
      age: Number(age),
      contact,
      q1: bizQ1,
      q2: bizQ2,
      q3: bizQ3,
      q4: bizQ4,
      created_at: new Date().toISOString()
    }).catch(() => {});

    setTimeout(() => {
      setLoading(false);
      onSuccess?.({ name: signupFullName, email: contact, isNew: true });
      onClose?.();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in" dir="rtl">
      <div 
        className="bg-white rounded-3xl shadow-2xl border border-[#CDB178]/40 w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#05102D] text-white p-6 flex items-center justify-between relative">
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="w-10 h-10 rounded-xl bg-[#CDB178] flex items-center justify-center text-[#05102D] font-black text-lg shadow-md">
              م‌ف
            </div>
            <div>
              <h3 className="text-lg font-black tracking-tight">ورود به مینی فروشنده</h3>
              <p className="text-xs text-[#FFF7E3]/80">پلتفرم تخصصی آموزش فروش و مارکتینگ</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition"
            aria-label="بستن"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-2 bg-slate-100 p-1.5 border-b border-slate-200">
          <button
            type="button"
            onClick={() => { setActiveTab('login'); setError(null); }}
            className={`py-3 text-sm font-bold rounded-2xl transition flex items-center justify-center gap-2 ${
              activeTab === 'login'
                ? 'bg-white text-[#05102D] shadow-sm border border-slate-200/80'
                : 'text-slate-500 hover:text-[#05102D]'
            }`}
          >
            <User className="w-4 h-4 text-[#CDB178]" />
            <span>قبلاً ثبت‌نام کرده‌ام (ورود)</span>
          </button>
          
          <button
            type="button"
            onClick={() => { setActiveTab('signup'); setError(null); }}
            className={`py-3 text-sm font-bold rounded-2xl transition flex items-center justify-center gap-2 ${
              activeTab === 'signup'
                ? 'bg-[#CDB178] text-[#05102D] shadow-sm'
                : 'text-slate-500 hover:text-[#05102D]'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>ثبت‌نام جدید در سایت</span>
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-xs font-medium flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
              <span>{error}</span>
            </div>
          )}

          {activeTab === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-5">
              <div className="bg-[#FFF7E3]/60 p-4 rounded-2xl border border-[#CDB178]/30">
                <p className="text-xs text-[#05102D] font-medium leading-relaxed">
                  اگر قبلاً در مینی فروشنده حساب کاربری ساخته‌اید، فقط نام و نام خانوادگی ثبت‌شده خود را وارد کنید تا مستقیماً وارد حساب شوید.
                </p>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-[#05102D]">نام و نام خانوادگی</label>
                <input
                  type="text"
                  required
                  placeholder="مثال: سارا رضایی"
                  value={loginFullName}
                  onChange={(e) => setLoginFullName(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-300 bg-white text-[#05102D] focus:outline-none focus:ring-2 focus:ring-[#CDB178] text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#05102D] hover:bg-[#05102D]/90 text-white font-bold py-4 rounded-xl shadow-lg transition flex items-center justify-center gap-2 text-sm"
              >
                {loading ? (
                  <span>در حال ورود...</span>
                ) : (
                  <>
                    <span>ورود به حساب کاربری</span>
                    <CheckCircle2 className="w-4 h-4 text-[#CDB178]" />
                  </>
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={handleSignupSubmit} className="space-y-5">
              <div className="bg-[#FFF7E3]/60 p-4 rounded-2xl border border-[#CDB178]/30 flex items-start gap-3">
                <Briefcase className="w-5 h-5 text-[#CDB178] shrink-0 mt-0.5" />
                <p className="text-xs text-[#05102D] leading-relaxed">
                  خوش آمدید! لطفاً اطلاعات شخصی و ۴ پرسش زیر درباره کسب‌وکار خود را تکمیل کنید تا مسیر فروش اختصاصی شما فعال شود.
                </p>
              </div>

              {/* Personal info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-[#05102D]">نام و نام خانوادگی <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: آرش کیانی"
                    value={signupFullName}
                    onChange={(e) => setSignupFullName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-[#05102D] focus:outline-none focus:ring-2 focus:ring-[#CDB178] text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold text-[#05102D]">سن <span className="text-red-500">*</span></label>
                  <input
                    type="number"
                    min="15"
                    max="99"
                    required
                    placeholder="مثال: ۲۸"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-[#05102D] focus:outline-none focus:ring-2 focus:ring-[#CDB178] text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-[#05102D]">ایمیل یا شماره تماس <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  required
                  placeholder="مثال: 09123456789 یا info@domain.com"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-[#05102D] focus:outline-none focus:ring-2 focus:ring-[#CDB178] text-sm"
                />
              </div>

              <hr className="border-slate-200 my-2" />

              {/* 4 Business Questions */}
              <div className="space-y-4">
                <h4 className="font-bold text-sm text-[#05102D] flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#CDB178] text-[#05102D] text-xs flex items-center justify-center font-black">۴</span>
                  <span>پرسش‌های تخصصی کسب‌وکار</span>
                </h4>

                {/* Q1 */}
                <div className="space-y-1.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <label className="block text-xs font-bold text-slate-700">۱. بزرگترین چالش فعلی کسب‌وکار شما چیست؟</label>
                  <select
                    value={bizQ1}
                    onChange={(e) => setBizQ1(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white text-xs text-[#05102D] focus:outline-none focus:ring-2 focus:ring-[#CDB178]"
                  >
                    <option value="شروع از صفر و جذب اولین مشتری">شروع از صفر و جذب اولین مشتری</option>
                    <option value="ثابت ماندن فروش و ریزش لیدها">ثابت ماندن فروش و ریزش لیدها</option>
                    <option value="مقیاس‌پذیری و استخدام تیم فروش">مقیاس‌پذیری و استخدام تیم فروش</option>
                  </select>
                </div>

                {/* Q2 */}
                <div className="space-y-1.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <label className="block text-xs font-bold text-slate-700">۲. مدل فعالیت یا حوزه کسب‌وکار شما چیست؟</label>
                  <select
                    value={bizQ2}
                    onChange={(e) => setBizQ2(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white text-xs text-[#05102D] focus:outline-none focus:ring-2 focus:ring-[#CDB178]"
                  >
                    <option value="حوزه خدمات و آموزش آنلاین">حوزه خدمات و آموزش آنلاین</option>
                    <option value="فروشگاه اینترنتی و کالای فیزیکی">فروشگاه اینترنتی و کالای فیزیکی</option>
                    <option value="خدمات سازمانی B2B و مشاوره">خدمات سازمانی B2B و مشاوره</option>
                  </select>
                </div>

                {/* Q3 */}
                <div className="space-y-1.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <label className="block text-xs font-bold text-slate-700">۳. میانگین درآمد ماهیانه فعلی شما چقدر است؟</label>
                  <select
                    value={bizQ3}
                    onChange={(e) => setBizQ3(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white text-xs text-[#05102D] focus:outline-none focus:ring-2 focus:ring-[#CDB178]"
                  >
                    <option value="کمتر از ۵۰ میلیون تومان">کمتر از ۵۰ میلیون تومان (شروع)</option>
                    <option value="بین ۵۰ تا ۲۰۰ میلیون تومان">بین ۵۰ تا ۲۰۰ میلیون تومان (رشد)</option>
                    <option value="بالای ۲۰۰ میلیون تومان">بالای ۲۰۰ میلیون تومان (مقیاس)</option>
                  </select>
                </div>

                {/* Q4 */}
                <div className="space-y-1.5 bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <label className="block text-xs font-bold text-slate-700">۴. هدف اصلی شما از پیوستن به مینی فروشنده چیست؟</label>
                  <select
                    value={bizQ4}
                    onChange={(e) => setBizQ4(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-300 bg-white text-xs text-[#05102D] focus:outline-none focus:ring-2 focus:ring-[#CDB178]"
                  >
                    <option value="افزایش نرخ تبدیل و بستن قرارداد">افزایش نرخ تبدیل و بستن قرارداد</option>
                    <option value="یادگیری اسکریپت‌های مذاکره و فروش تلفنی">یادگیری اسکریپت‌های مذاکره و فروش تلفنی</option>
                    <option value="ساخت قیف فروش و اتوماسیون مارکتینگ">ساخت قیف فروش و اتوماسیون مارکتینگ</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#CDB178] hover:bg-[#CDB178]/90 text-[#05102D] font-bold py-4 rounded-xl shadow-lg transition flex items-center justify-center gap-2 text-sm mt-4"
              >
                {loading ? (
                  <span>در حال ثبت‌نام و ساخت پروفایل...</span>
                ) : (
                  <>
                    <span>تکمیل ثبت‌نام و ورود به پلتفرم</span>
                    <Sparkles className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
