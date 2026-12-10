import { useState, useEffect } from "react";
import { X, UserCheck, UserPlus, Sparkles, CheckCircle2, ArrowRight } from "lucide-react";
import { Persona } from "../types";
import { PERSONAS } from "../data/mockData";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: { name: string; isNew: boolean; persona?: Persona }) => void;
}

export default function AuthModal({ isOpen, onClose, onLoginSuccess }: AuthModalProps) {
  const [activeTab, setActiveTab] = useState<"login" | "register">("register");
  
  // Login form state
  const [loginName, setLoginName] = useState("");
  const [loginError, setLoginError] = useState("");

  // Register form state
  const [regName, setRegName] = useState("");
  const [regAge, setRegAge] = useState("28");
  const [regContact, setRegContact] = useState("");
  
  // 4 Business Questions for Register
  const [q1Business, setQ1Business] = useState("آموزش و مشاوره فروش");
  const [q2Goal, setQ2Goal] = useState("افزایش فروش و جذب مشتریان سازمان‌ها");
  const [q3Challenge, setQ3Challenge] = useState("کمبود ابزارها و اسکریپت‌های تبدیل حرفه‌ای");
  const [q4Experience, setQ4Experience] = useState("intermediate");

  const [regError, setRegError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose?.();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginName.trim()) {
      setLoginError("لطفاً نام و نام خانوادگی خود را وارد کنید.");
      return;
    }
    setLoginError("");
    setSuccessMsg("خوش آمدید! ورود با موفقیت انجام شد.");
    setTimeout(() => {
      onLoginSuccess?.({ name: loginName.trim(), isNew: false, persona: PERSONAS[1] });
      setSuccessMsg("");
      onClose?.();
    }, 1000);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim()) {
      setRegError("لطفاً نام و نام خانوادگی خود را وارد کنید.");
      return;
    }
    if (!regContact.trim()) {
      setRegError("لطفاً ایمیل یا شماره تماس خود را وارد کنید.");
      return;
    }
    setRegError("");
    setSuccessMsg("ثبت‌نام شما با موفقیت انجام شد و پروفایل مینی‌فروشنده ساخته شد!");
    
    setTimeout(() => {
      onLoginSuccess?.({
        name: regName.trim(),
        isNew: true,
        persona: {
          id: "custom-" + Date.now(),
          name: regName.trim(),
          title: q1Business,
          level: regExperience as any,
          goal: q2Goal,
          challenge: q3Challenge,
          avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
          recommendedPlanId: "plan-2",
          progress: 15
        }
      });
      setSuccessMsg("");
      onClose?.();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" dir="rtl">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#05102D]/70 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Card */}
      <div 
        role="dialog"
        aria-modal="true"
        aria-label="ورود و ثبت‌نام در مینی فروشنده"
        className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white shadow-2xl border border-[#CDB178]/30 p-6 sm:p-8 text-[#05102D]"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
          <div className="flex items-center gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#05102D] text-[#CDB178] shadow-inner">
              <Sparkles className="size-5" />
            </span>
            <div>
              <h3 className="text-xl font-black text-[#05102D]">مینی فروشنده</h3>
              <p className="text-xs text-neutral-500">ورود به حساب کاربری یا ثبت‌نام سریع</p>
            </div>
          </div>
          <button 
            type="button" 
            onClick={onClose} 
            aria-label="بستن"
            className="grid size-10 place-items-center rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 transition"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Success message banner */}
        {successMsg && (
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800 border border-emerald-200 shadow-sm">
            <CheckCircle2 className="size-5 shrink-0 text-emerald-600" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Tabs */}
        <div className="mt-6 flex rounded-2xl bg-[#FFF7E3] p-1.5 border border-[#CDB178]/30">
          <button
            type="button"
            onClick={() => { setActiveTab("register"); setRegError(""); }}
            className={`flex-1 flex items-center justify-center gap-2 rounded-xl py-3 text-xs sm:text-sm font-bold transition ${
              activeTab === "register" 
                ? "bg-[#05102D] text-[#CDB178] shadow-md" 
                : "text-[#05102D]/70 hover:text-[#05102D]"
            }`}
          >
            <UserPlus className="size-4" />
            <span>ثبت‌نام جدید (تکمیل پرسش‌نامه)</span>
          </button>
          <button
            type="button"
            onClick={() => { setActiveTab("login"); setLoginError(""); }}
            className={`flex-1 flex items-center justify-center gap-2 rounded-xl py-3 text-xs sm:text-sm font-bold transition ${
              activeTab === "login" 
                ? "bg-[#05102D] text-[#CDB178] shadow-md" 
                : "text-[#05102D]/70 hover:text-[#05102D]"
            }`}
          >
            <UserCheck className="size-4" />
            <span>ورود (قبلاً ثبت‌نام کرده‌ام)</span>
          </button>
        </div>

        {/* Tab Content: LOGIN */}
        {activeTab === "login" && (
          <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4">
            <p className="text-xs text-neutral-600 leading-relaxed">
              اگر قبلاً در مینی فروشنده حساب کاربری ساخته‌اید، فقط نام و نام خانوادگی خود را برای ورود وارد کنید.
            </p>

            {loginError && (
              <p className="rounded-lg bg-rose-50 p-3 text-xs text-rose-700 border border-rose-200">{loginError}</p>
            )}

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#05102D]">نام و نام خانوادگی *</label>
              <input
                type="text"
                value={loginName}
                onChange={e => setLoginName(e.target.value)}
                placeholder="مثال: سارا رضایی"
                className="h-12 w-full rounded-xl border border-neutral-300 bg-white px-4 text-sm text-[#05102D] focus:border-[#05102D] focus:outline-none focus:ring-2 focus:ring-[#05102D]/20 shadow-sm"
                required
              />
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#05102D] text-[#CDB178] font-bold text-sm shadow-lg hover:bg-[#05102D]/90 transition"
              >
                <span>ورود به حساب کاربری</span>
                <ArrowRight className="size-4" />
              </button>
            </div>
          </form>
        )}

        {/* Tab Content: REGISTER */}
        {activeTab === "register" && (
          <form onSubmit={handleRegisterSubmit} className="mt-6 space-y-4">
            <p className="text-xs text-neutral-600 leading-relaxed">
              فرم ثبت‌نام مینی‌فروشنده: اطلاعات اولیه و ۴ سوال کسب‌وکاری خود را وارد کنید تا پروفایل تخصصی و مسیر آموزشی شما ساخته شود.
            </p>

            {regError && (
              <p className="rounded-lg bg-rose-50 p-3 text-xs text-rose-700 border border-rose-200">{regError}</p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#05102D]">نام و نام خانوادگی *</label>
                <input
                  type="text"
                  value={regName}
                  onChange={e => setRegName(e.target.value)}
                  placeholder="مثال: آرش کیوان‌فر"
                  className="h-11 w-full rounded-xl border border-neutral-300 bg-white px-3 text-sm text-[#05102D] focus:border-[#05102D] focus:outline-none focus:ring-2 focus:ring-[#05102D]/20"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#05102D]">سن *</label>
                <input
                  type="number"
                  min="16"
                  max="80"
                  value={regAge}
                  onChange={e => setRegAge(e.target.value)}
                  className="h-11 w-full rounded-xl border border-neutral-300 bg-white px-3 text-sm text-[#05102D] focus:border-[#05102D] focus:outline-none focus:ring-2 focus:ring-[#05102D]/20"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#05102D]">ایمیل یا شماره تماس *</label>
              <input
                type="text"
                value={regContact}
                onChange={e => setRegContact(e.target.value)}
                placeholder="09123456789 یا info@domain.ir"
                className="h-11 w-full rounded-xl border border-neutral-300 bg-white px-3 text-sm text-[#05102D] focus:border-[#05102D] focus:outline-none focus:ring-2 focus:ring-[#05102D]/20"
                required
              />
            </div>

            {/* 4 Business Questions */}
            <div className="rounded-2xl bg-[#FFF7E3]/60 p-4 border border-[#CDB178]/30 space-y-3">
              <h4 className="text-xs font-black text-[#05102D] uppercase tracking-wider">۴ سوال کلیدی کسب‌وکار شما</h4>
              
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-neutral-700">۱. حوزه فعالیت یا کسب‌وکار شما چیست؟</label>
                <input
                  type="text"
                  value={q1Business}
                  onChange={e => setQ1Business(e.target.value)}
                  className="h-10 w-full rounded-lg border border-neutral-300 bg-white px-3 text-xs text-[#05102D]"
                  placeholder="مثال: فروشگاه آنلاین / خدمات آموزشی"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-neutral-700">۲. بزرگ‌ترین هدف فروش شما در ماه جاری چیست؟</label>
                <input
                  type="text"
                  value={q2Goal}
                  onChange={e => setQ2Goal(e.target.value)}
                  className="h-10 w-full rounded-lg border border-neutral-300 bg-white px-3 text-xs text-[#05102D]"
                  placeholder="مثال: افزایش ۲ برابری فروش و جذب مشتری سازمانی"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-neutral-700">۳. بزرگ‌ترین چالش یا مانع فروش شما چیست؟</label>
                <input
                  type="text"
                  value={q3Challenge}
                  onChange={e => setQ3Challenge(e.target.value)}
                  className="h-10 w-full rounded-lg border border-neutral-300 bg-white px-3 text-xs text-[#05102D]"
                  placeholder="مثال: عدم مهارت تیم در بستن قرارداد و پیگیری لیدها"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-neutral-700">۴. سطح مهارت فعلی شما در فروش و بازاریابی؟</label>
                <select
                  value={q4Experience}
                  onChange={e => setQ4Experience(e.target.value)}
                  className="h-10 w-full rounded-lg border border-neutral-300 bg-white px-3 text-xs text-[#05102D]"
                >
                  <option value="beginner">مبتدی (سطح ۱ - نیازمند آموزش پایه‌ای)</option>
                  <option value="intermediate">متوسط (سطح ۲ - نیازمند اسکریپت و بهینه‌سازی)</option>
                  <option value="advanced">پیشرفته (سطح ۳ - مدیر و اسکیل‌آپ)</option>
                </select>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#05102D] text-[#CDB178] font-bold text-sm shadow-lg hover:bg-[#05102D]/90 transition"
              >
                <span>تکمیل ثبت‌نام و ورود به داشبورد</span>
                <ArrowRight className="size-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
