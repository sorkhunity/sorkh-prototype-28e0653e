import React, { useState } from 'react';
import { X, User, Lock, Mail, Phone, Calendar, Briefcase, HelpCircle, CheckCircle } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (userData: { name: string; role?: string }) => void;
}

export function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  
  // Login form state
  const [loginName, setLoginName] = useState('');

  // Register form state
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');
  const [contact, setContact] = useState('');
  
  // 4 Business questions
  const [q1, setQ1] = useState('شروع از صفر و یادگیری فروش');
  const [q2, setQ2] = useState('افزایش نرخ تبدیل و درآمد');
  const [q3, setQ3] = useState('زیر ۱۵ دقیقه در روز');
  const [q4, setQ4] = useState('پلتفرم مینی فروشنده');

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginName.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccessMsg('با موفقیت وارد شدید!');
      setTimeout(() => {
        onSuccess?.({ name: loginName });
        onClose?.();
      }, 800);
    }, 500);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !contact.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccessMsg('حساب کاربری شما با موفقیت ساخته شد!');
      setTimeout(() => {
        onSuccess?.({ name: fullName });
        onClose?.();
      }, 800);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" dir="rtl">
      <div 
        className="bg-[#FFF7E3] border-2 border-[#CDB178] w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#05102D] text-white p-5 flex items-center justify-between border-b border-[#CDB178]/30">
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="w-9 h-9 rounded-xl bg-[#CDB178] text-[#05102D] font-black flex items-center justify-center">
              م‌ف
            </div>
            <div>
              <h2 className="font-bold text-lg text-white">ورود / ثبت‌نام در مینی فروشنده</h2>
              <p className="text-xs text-[#FFF7E3]/75">دسترسی به دوره‌های تخصصی فروش و مارکتینگ</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition"
            aria-label="بستن"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#CDB178]/40 bg-[#CDB178]/10">
          <button
            type="button"
            onClick={() => { setActiveTab('login'); setSuccessMsg(''); }}
            className={`flex-1 py-3.5 text-center font-bold text-sm transition border-b-2 ${
              activeTab === 'login'
                ? 'border-[#05102D] text-[#05102D] bg-[#FFF7E3]'
                : 'border-transparent text-slate-600 hover:text-[#05102D]'
            }`}
          >
            ورود اعضا
          </button>
          <button
            type="button"
            onClick={() => { setActiveTab('register'); setSuccessMsg(''); }}
            className={`flex-1 py-3.5 text-center font-bold text-sm transition border-b-2 ${
              activeTab === 'register'
                ? 'border-[#05102D] text-[#05102D] bg-[#FFF7E3]'
                : 'border-transparent text-slate-600 hover:text-[#05102D]'
            }`}
          >
            ثبت‌نام جدید
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {successMsg ? (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-2xl text-center space-y-3">
              <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
              <h4 className="font-bold text-lg">{successMsg}</h4>
              <p className="text-xs text-emerald-700">در حال انتقال به داشبورد اختصاصی...</p>
            </div>
          ) : activeTab === 'login' ? (
            /* Login Form */
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="bg-white p-4 rounded-2xl border border-[#CDB178]/40 shadow-sm space-y-2">
                <label className="block text-xs font-bold text-[#05102D]">نام و نام خانوادگی (یا ایمیل ثبت‌نامی)</label>
                <div className="relative">
                  <User className="absolute right-3.5 top-3.5 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={loginName}
                    onChange={(e) => setLoginName(e.target.value)}
                    placeholder="مثال: سارا رضایی یا آرش مهدوی"
                    className="w-full pr-11 pl-4 py-3 rounded-xl border border-slate-200 focus:border-[#05102D] focus:ring-1 focus:ring-[#05102D] text-sm bg-slate-50 text-[#05102D]"
                  />
                </div>
                <p className="text-[11px] text-slate-500 pt-1">اگر قبلا در پلتفرم ثبت‌نام کرده‌اید، نام خود را وارد کنید.</p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#05102D] hover:bg-[#05102D]/90 text-white font-bold py-3.5 rounded-xl shadow-lg transition flex items-center justify-center space-x-2 space-x-reverse"
              >
                {loading ? 'در حال بررسی...' : 'ورود به پلتفرم مینی فروشنده'}
              </button>
            </form>
          ) : (
            /* Register Form */
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="space-y-4 bg-white p-5 rounded-2xl border border-[#CDB178]/40 shadow-sm">
                <h3 className="font-bold text-sm text-[#05102D] border-b pb-2 flex items-center">
                  <User className="w-4 h-4 ml-2 text-[#05102D]" />
                  اطلاعات فردی
                </h3>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">نام و نام خانوادگی <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="مثال: سارا رضایی"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#05102D] text-sm bg-slate-50 text-[#05102D]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">سن <span className="text-red-500">*</span></label>
                    <input
                      type="number"
                      min="16"
                      max="90"
                      required
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="مثال: ۲۸"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#05102D] text-sm bg-slate-50 text-[#05102D]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">ایمیل یا شماره تماس <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="0912... یا ایمیل"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-[#05102D] text-sm bg-slate-50 text-[#05102D]"
                    />
                  </div>
                </div>
              </div>

              {/* 4 Business questions */}
              <div className="space-y-4 bg-white p-5 rounded-2xl border border-[#CDB178]/40 shadow-sm">
                <h3 className="font-bold text-sm text-[#05102D] border-b pb-2 flex items-center">
                  <Briefcase className="w-4 h-4 ml-2 text-[#05102D]" />
                  چهار سوال کلیدی کسب‌وکار شما
                </h3>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">۱. هدف اصلی شما از شرکت در دوره‌ها چیست؟</label>
                  <select
                    value={q1}
                    onChange={(e) => setQ1(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50 text-[#05102D]"
                  >
                    <option value="شروع از صفر و یادگیری فروش">شروع از صفر و یادگیری فروش</option>
                    <option value="رشد فروش و مقیاس‌پذیری بیزینس">رشد فروش و مقیاس‌پذیری بیزینس</option>
                    <option value="مدیریت تیم و سیستم‌سازی">مدیریت تیم و سیستم‌سازی</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">۲. بزرگترین چالش فعلی شما در مارکتینگ چیست؟</label>
                  <select
                    value={q2}
                    onChange={(e) => setQ2(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50 text-[#05102D]"
                  >
                    <option value="افزایش نرخ تبدیل و درآمد">افزایش نرخ تبدیل و درآمد</option>
                    <option value="جذب لید و مشتری جدید">جذب لید و مشتری جدید</option>
                    <option value="آموزش و مدیریت نیروها">آموزش و مدیریت نیروها</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">۳. چه میزان وقت در روز برای یادگیری اختصاص می‌دهید؟</label>
                  <select
                    value={q3}
                    onChange={(e) => setQ3(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50 text-[#05102D]"
                  >
                    <option value="زیر ۱۵ دقیقه در روز">زیر ۱۵ دقیقه در روز (میکرو‌دوره)</option>
                    <option value="نیم ساعت تا یک ساعت">نیم ساعت تا یک ساعت</option>
                    <option value="بیش از یک ساعت">بیش از یک ساعت فشرده</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">۴. از چه طریقی با مینی فروشنده آشنا شدید؟</label>
                  <select
                    value={q4}
                    onChange={(e) => setQ4(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs bg-slate-50 text-[#05102D]"
                  >
                    <option value="پلتفرم مینی فروشنده">اینستاگرام یا شبکه‌های اجتماعی</option>
                    <option value="معرفی دوستان">معرفی دوستان و همکاران</option>
                    <option value="جستجوی گوگل">جستجوی گوگل / وب</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#05102D] hover:bg-[#05102D]/90 text-white font-bold py-3.5 rounded-xl shadow-lg transition flex items-center justify-center space-x-2 space-x-reverse"
              >
                {loading ? 'در حال ثبت‌نام و پردازش...' : 'تکمیل ثبت‌نام و ورود به پلتفرم'}
              </button>
            </form>
          )}
        </div>

        {/* Footer */}
        <div className="bg-[#CDB178]/10 p-4 border-t border-[#CDB178]/30 text-center text-xs text-slate-600">
          با عضویت در مینی فروشنده، به تمامی منابع آموزشی و ابزارها دسترسی خواهید داشت.
        </div>
      </div>
    </div>
  );
}
