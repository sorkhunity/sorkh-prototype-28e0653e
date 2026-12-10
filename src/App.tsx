import OrganizationServices from "./components/OrganizationServices";
import React, { useState, useEffect } from 'react';
import { PERSONAS, COURSES, SALES_TOOLS, PRICING_PLANS, INITIAL_TASKS } from './data/mockData';
import { Persona, Course, SalesTool, PricingPlan, TaskItem } from './types';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { 
  BookOpen, 
  LayoutDashboard, 
  Inbox, 
  Wrench, 
  CreditCard, 
  Settings as SettingsIcon, 
  User, 
  CheckCircle2, 
  Play, 
  Download, 
  Copy, 
  Check, 
  ChevronLeft, 
  Sparkles, 
  Clock, 
  ShieldCheck, 
  Award,
  TrendingUp,
  FileText,
  Calculator,
  Search,
  Plus,
  Trash2,
  AlertCircle
} from 'lucide-react';

// --- Shared Navbar Component ---
interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  activePersona: Persona;
  setActivePersona: (p: Persona) => void;
  onOpenAssessment: () => void;
}

function Navbar({ currentTab, setCurrentTab, activePersona = {}, setActivePersona, onOpenAssessment }: NavbarProps) {
  const [personaDropdownOpen, setPersonaDropdownOpen] = useState(false);

  const navItems = [
    { id: 'landing', label: 'لندینگ', icon: Sparkles },
    { id: 'dashboard', label: 'داشبورد', icon: LayoutDashboard },
    { id: 'inbox', label: 'صندوق آموزش', icon: Inbox },
    { id: 'toolkit', label: 'جعبه‌ابزار', icon: Wrench },
    { id: 'pricing', label: 'تعرفه‌ها', icon: CreditCard },
    { id: 'settings', label: 'تسک‌ها و تنظیمات', icon: SettingsIcon },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#1E293B] text-white shadow-md border-b border-[#1E293B]/40">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        
        {/* Brand & Logo */}
        <div className="flex items-center gap-3">
          <div 
            onClick={() => setCurrentTab?.('landing')}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-[#0EA5E9] text-[#1E293B] shadow-lg transition hover:scale-105"
          >
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <span 
              onClick={() => setCurrentTab?.('landing')}
              className="cursor-pointer font-bold text-lg text-white tracking-tight hover:text-[#0EA5E9]"
            >
              مینی فروشنده
            </span>
            <span className="block text-[11px] text-[#F1F5F9]/80">آموزش مهارتی فروش و مارکتینگ</span>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-[#1E293B]/80 p-1 rounded-xl border border-[#1E293B]/50">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentTab?.(item.id)}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition ${
                  isActive 
                    ? 'bg-[#0EA5E9] text-[#1E293B] shadow' 
                    : 'text-[#F1F5F9]/80 hover:bg-[#1E293B]/40 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Persona Switcher & CTA */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              onClick={() => setPersonaDropdownOpen(!personaDropdownOpen)}
              className="flex items-center gap-2 rounded-xl bg-[#F1F5F9]/10 hover:bg-[#F1F5F9]/20 px-3 py-2 text-xs font-medium text-[#1E293B] border border-[#0EA5E9]/20 transition"
              title="تغییر پرسونا"
            >
              <img 
                src={activePersona.avatar} 
                alt={activePersona.name} 
                className="h-6 w-6 rounded-full object-cover border border-[#0EA5E9]"
              />
              <span className="hidden sm:inline font-semibold">{activePersona.name}</span>
              <span className="rounded bg-[#0EA5E9] px-1.5 py-0.5 text-[10px] text-[#1E293B]">
                {activePersona.level.split(' ')[0]}
              </span>
            </button>

            {personaDropdownOpen && (
              <div className="absolute left-0 mt-2 w-72 rounded-2xl bg-[#1E293B] border border-[#0EA5E9]/30 p-3 shadow-2xl z-50">
                <div className="mb-2 px-2 text-[11px] font-bold text-[#0EA5E9]">
                  تغییر پرسونا (کاربر فعال سیستم):
                </div>
                <div className="space-y-1.5">
                  {PERSONAS.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        setActivePersona?.(p);
                        setPersonaDropdownOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 rounded-xl p-2 text-start text-xs transition ${
                        activePersona.id === p.id 
                          ? 'bg-[#0EA5E9] text-[#1E293B] font-bold' 
                          : 'hover:bg-[#1E293B]/50 text-[#F1F5F9]'
                      }`}
                    >
                      <img src={p.avatar} alt={p.name} className="h-8 w-8 rounded-full object-cover" />
                      <div>
                        <div className="font-semibold">{p.name}</div>
                        <div className="text-[10px] text-[#F1F5F9]/70">{p.title}</div>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="mt-3 border-t border-[#1E293B]/60 pt-2 text-center">
                  <button 
                    onClick={() => {
                      setPersonaDropdownOpen(false);
                      onOpenAssessment?.();
                    }}
                    className="text-[11px] text-[#0EA5E9] hover:underline font-semibold"
                  >
                    ✨ انجام آزمون تعیین سطح هوشمند
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => setCurrentTab?.('pricing')}
            className="hidden sm:flex items-center gap-1.5 rounded-xl bg-[#0EA5E9] hover:bg-[#0EA5E9] px-4 py-2 text-xs font-bold text-[#1E293B] shadow transition"
          >
            <Sparkles className="h-4 w-4" />
            <span>ارتقای پلن</span>
          </button>
        </div>
      </div>

      {/* Mobile Subheader Navigation */}
      <div className="flex md:hidden overflow-x-auto bg-[#1E293B] px-2 py-1.5 border-t border-[#1E293B]/30 gap-1 no-scrollbar">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab?.(item.id)}
              className={`flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                isActive 
                  ? 'bg-[#0EA5E9] text-[#1E293B]' 
                  : 'text-[#F1F5F9]/80 hover:bg-[#1E293B]/40 hover:text-white'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    <OrganizationServices business={"پلتفرم آموزش و توسعه کسب‌وکار در حوزه فر"} />
</header>
  );
}

// --- Page 3: Three Panel Inbox (Micro-learning Queue & Customer Context) ---
function ThreePanelInbox({ activePersona = {} }: { activePersona: Persona }) {
  const [coursesList, setCoursesList] = useState<Course[]>(COURSES);
  const [selectedCourse, setSelectedCourse] = useState<Course>(COURSES[0]);
  const [filterCategory, setFilterCategory] = useState<string>('همه');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const categories = ['همه', 'فروش مستقیم', 'مارکتینگ', 'استراتژی', 'دیجیتال مارکتینگ', 'مهارت‌های نرم'];

  const filteredCourses = coursesList.filter(c => filterCategory === 'همه' || c.category === filterCategory);

  const toggleComplete = (courseId: string) => {
    setCoursesList(prev => prev.map(c => c.id === courseId ? { ...c, completed: !c.completed } : c));
    if (selectedCourse.id === courseId) {
      setSelectedCourse(prev => ({ ...prev, completed: !prev.completed }));
    }
    setToastMessage('وضعیت آموزش به‌روزرسانی شد.');
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] pb-12 pt-6" dir="rtl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        
        {toastMessage && (
          <div className="mb-4 rounded-xl bg-[#1E293B] p-3 text-sm text-white shadow-lg flex items-center justify-between border-r-4 border-[#0EA5E9]">
            <span>{toastMessage}</span>
            <CheckCircle2 className="h-5 w-5 text-[#0EA5E9]" />
          </div>
        )}

        <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-[#1E293B]">صندوق سه پنلی آموزش و مهارت‌آموزی</h1>
            <p className="text-sm text-neutral-600">مدیریت صف یادگیری زیر ۱۵ دقیقه و بررسی وضعیت مشتری و پروفایل پرسونا</p>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                  filterCategory === cat 
                    ? 'bg-[#1E293B] text-white shadow' 
                    : 'bg-white text-neutral-700 hover:bg-neutral-100 border border-neutral-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 3-Panel Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Panel 1: Learning Queue (List) */}
          <div className="lg:col-span-4 rounded-2xl bg-white p-4 shadow-sm border border-neutral-200 flex flex-col h-[650px]">
            <div className="mb-3 flex items-center justify-between border-b pb-3">
              <h2 className="font-bold text-[#1E293B] text-sm flex items-center gap-2">
                <Inbox className="h-4 w-4 text-[#0EA5E9]" />
                صف آموزش زیر ۱۵ دقیقه ({filteredCourses.length})
              </h2>
              <span className="text-[11px] text-neutral-500">زیر نظر اساتید</span>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
              {filteredCourses.map(course => (
                <div
                  key={course.id}
                  onClick={() => setSelectedCourse(course)}
                  className={`cursor-pointer rounded-xl p-3.5 transition border ${
                    selectedCourse.id === course.id
                      ? 'bg-[#F1F5F9] border-[#0EA5E9] shadow-sm'
                      : 'bg-white hover:bg-neutral-50 border-neutral-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded bg-[#F1F5F9] px-2 py-0.5 text-[10px] font-semibold text-[#1E293B]">
                      {course.category}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] font-medium text-neutral-500">
                      <Clock className="h-3 w-3" />
                      {course.durationMinutes} دقیقه
                    </span>
                  </div>
                  <h3 className="mt-2 font-bold text-sm text-[#1E293B] line-clamp-1">{course.title}</h3>
                  <div className="mt-2 flex items-center justify-between text-[11px] text-neutral-500">
                    <span>مدرس: {course.instructor}</span>
                    {course.completed ? (
                      <span className="flex items-center gap-1 text-[#0EA5E9] font-semibold">
                        <CheckCircle2 className="h-3.5 w-3.5" /> تکمیل شده
                      </span>
                    ) : (
                      <span className="text-[#0EA5E9] font-semibold">در حال انتظار</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Panel 2: Record Details & Video Player Simulation */}
          <div className="lg:col-span-5 rounded-2xl bg-white p-5 shadow-sm border border-neutral-200 flex flex-col h-[650px]">
            <div className="mb-3 flex items-center justify-between border-b pb-3">
              <h2 className="font-bold text-[#1E293B] text-sm flex items-center gap-2">
                <Play className="h-4 w-4 text-[#0EA5E9]" />
                جزئیات رکورد و ویدیو آموزشی
              </h2>
              <button
                onClick={() => toggleComplete(selectedCourse.id)}
                className={`flex items-center gap-1 rounded-xl px-3 py-1 text-xs font-bold transition ${
                  selectedCourse.completed
                    ? 'bg-[#F1F5F9] text-[#1E293B] hover:bg-[#F1F5F9]'
                    : 'bg-[#0EA5E9] text-[#1E293B] hover:bg-[#0EA5E9]'
                }`}
              >
                <Check className="h-3.5 w-3.5" />
                {selectedCourse.completed ? 'نشان دادن به عنوان خوانده‌نشده' : 'تکمیل آموزش'}
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4">
              {/* Simulated Video Player Box with subject image */}
              <div className="relative overflow-hidden rounded-xl bg-[#1E293B] text-white aspect-video flex flex-col items-center justify-center p-6 text-center shadow-inner">
                <img 
                  src="/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg" 
                  alt={selectedCourse.title} 
                  className="absolute inset-0 h-full w-full object-cover opacity-30"
                />
                <div className="relative z-10 space-y-3">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#0EA5E9] text-[#1E293B] shadow-lg cursor-pointer hover:scale-110 transition">
                    <Play className="h-6 w-6 ml-0.5 fill-white" />
                  </div>
                  <div>
                    <span className="text-xs font-medium text-[#0EA5E9]">میکرو لرنینگ ({selectedCourse.durationMinutes} دقیقه‌ای)</span>
                    <h3 className="font-bold text-base mt-1">{selectedCourse.title}</h3>
                  </div>
                </div>
              </div>

              <div>
                <span className="text-xs font-semibold text-neutral-500">توضیحات تکمیلی:</span>
                <p className="mt-1 text-xs text-neutral-700 leading-relaxed bg-neutral-50 p-3 rounded-xl border border-neutral-200">
                  {selectedCourse.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="rounded-xl bg-[#F1F5F9] p-3 border border-[#F1F5F9]">
                  <span className="text-[10px] text-neutral-500">مدرس دوره</span>
                  <p className="font-bold text-xs text-[#1E293B] mt-0.5">{selectedCourse.instructor}</p>
                </div>
                <div className="rounded-xl bg-[#F1F5F9] p-3 border border-[#F1F5F9]">
                  <span className="text-[10px] text-neutral-500">زمان کل</span>
                  <p className="font-bold text-xs text-[#1E293B] mt-0.5">{selectedCourse.durationMinutes} دقیقه ویدیو تخصصی</p>
                </div>
              </div>
            </div>
          </div>

          {/* Panel 3: Customer / User Persona Details */}
          <div className="lg:col-span-3 rounded-2xl bg-white p-5 shadow-sm border border-neutral-200 flex flex-col h-[650px]">
            <div className="mb-3 flex items-center justify-between border-b pb-3">
              <h2 className="font-bold text-[#1E293B] text-sm flex items-center gap-2">
                <User className="h-4 w-4 text-[#0EA5E9]" />
                پروفایل کاربر / پرسونا
              </h2>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4">
              <div className="text-center pt-2">
                <img 
                  src={activePersona.avatar} 
                  alt={activePersona.name} 
                  className="mx-auto h-20 w-20 rounded-full object-cover border-2 border-[#0EA5E9] shadow-md"
                />
                <h3 className="mt-3 font-bold text-base text-[#1E293B]">{activePersona.name}</h3>
                <span className="inline-block mt-1 rounded bg-[#F1F5F9] px-2.5 py-0.5 text-[11px] font-bold text-[#1E293B]">
                  {activePersona.title}
                </span>
              </div>

              <div className="space-y-3 pt-2">
                <div className="rounded-xl bg-neutral-50 p-3 border border-neutral-200">
                  <span className="text-[10px] font-semibold text-neutral-500">سطح فعلی در پلتفرم:</span>
                  <p className="text-xs font-bold text-[#1E293B] mt-0.5">{activePersona.level}</p>
                </div>

                <div className="rounded-xl bg-neutral-50 p-3 border border-neutral-200">
                  <span className="text-[10px] font-semibold text-neutral-500">هدف اصلی بیزینس:</span>
                  <p className="text-xs font-bold text-[#1E293B] mt-0.5">{activePersona.goal}</p>
                </div>

                <div className="rounded-xl bg-neutral-50 p-3 border border-neutral-200">
                  <span className="text-[10px] font-semibold text-neutral-500">بزرگ‌ترین چالش:</span>
                  <p className="text-xs font-bold text-[#0EA5E9] mt-0.5">{activePersona.challenge}</p>
                </div>

                <div className="rounded-xl bg-[#1E293B] text-white p-3 shadow">
                  <div className="flex justify-between text-xs mb-1">
                    <span>پیشرفت کلی یادگیری</span>
                    <span className="font-bold">{activePersona.progress}٪</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-white/20">
                    <div className="h-2 rounded-full bg-[#0EA5E9]" style={{ width: `${activePersona.progress}%` }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

// --- Page 4: Sales Toolkit (Scripts, Canvas, Calculators) ---
function SalesToolkit() {
  const [toolsList, setToolsList] = useState<SalesTool[]>(SALES_TOOLS);
  const [activeTool, setActiveTool] = useState<SalesTool>(SALES_TOOLS[0]);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Calculator states
  const [calcTraffic, setCalcTraffic] = useState(1000);
  const [calcConversion, setCalcConversion] = useState(2.5);
  const [calcPrice, setCalcPrice] = useState(1500000);

  const estimatedSales = Math.round(calcTraffic * (calcConversion / 100));
  const estimatedRevenue = estimatedSales * calcPrice;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setToast('متن اسکریپت با موفقیت کپی شد.');
    setTimeout(() => {
      setCopied(false);
      setToast(null);
    }, 2500);
  };

  const handleDownload = (tool: SalesTool) => {
    setToolsList(prev => prev.map(t => t.id === tool.id ? { ...t, downloadsCount: t.downloadsCount + 1 } : t));
    setToast(`فایل «${tool.title}» با موفقیت دانلود شد.`);
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] pb-12 pt-6" dir="rtl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">

        {toast && (
          <div className="mb-4 rounded-xl bg-[#1E293B] p-3 text-sm text-white shadow-lg flex items-center justify-between border-r-4 border-[#0EA5E9]">
            <span>{toast}</span>
            <CheckCircle2 className="h-5 w-5 text-[#0EA5E9]" />
          </div>
        )}

        <div className="mb-6">
          <h1 className="text-2xl font-black text-[#1E293B]">جعبه‌ابزار فروش و اسکریپت‌های آماده</h1>
          <p className="text-sm text-neutral-600">ابزارهای عملیاتی، متون تماس تلفنی و محاسبه‌گرهای تخصصی برای افزایش سریع فروش</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Tools List Sidebar */}
          <div className="lg:col-span-5 space-y-3">
            {toolsList.map((tool) => {
              const isSelected = activeTool.id === tool.id;
              return (
                <div
                  key={tool.id}
                  onClick={() => setActiveTool(tool)}
                  className={`cursor-pointer rounded-2xl p-4 transition border bg-white ${
                    isSelected 
                      ? 'border-[#0EA5E9] shadow-md ring-2 ring-[#F1F5F9]' 
                      : 'border-neutral-200 hover:border-neutral-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="rounded bg-[#F1F5F9] px-2.5 py-0.5 text-[11px] font-bold text-[#1E293B]">
                      {tool.type === 'script' ? 'اسکریپت تلفنی' : tool.type === 'canvas' ? 'بوم استراتژی' : tool.type === 'calculator' ? 'ماشین‌حساب' : 'چک‌لیست'}
                    </span>
                    <span className="text-[11px] text-neutral-500 flex items-center gap-1">
                      <Download className="h-3.5 w-3.5" />
                      {tool.downloadsCount} دانلود
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-[#1E293B] mt-2">{tool.title}</h3>
                  <p className="text-xs text-neutral-600 mt-1 line-clamp-2">{tool.description}</p>
                </div>
              );
            })}
          </div>

          {/* Tool Workspace / Detail View */}
          <div className="lg:col-span-7 rounded-2xl bg-white p-6 shadow-sm border border-neutral-200">
            <div className="flex items-center justify-between border-b pb-4 mb-4">
              <div>
                <span className="rounded bg-[#1E293B] px-2.5 py-1 text-[11px] font-bold text-white">
                  {activeTool.type === 'calculator' ? 'ابزار تعاملی' : 'محتوای آماده'}
                </span>
                <h2 className="text-lg font-bold text-[#1E293B] mt-2">{activeTool.title}</h2>
              </div>
              
              <div className="flex gap-2">
                {activeTool.type === 'script' && (
                  <button
                    onClick={() => handleCopy(activeTool.content)}
                    className="flex items-center gap-1.5 rounded-xl bg-[#0EA5E9] hover:bg-[#0EA5E9] px-4 py-2 text-xs font-bold text-[#1E293B] shadow transition"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    <span>{copied ? 'کپی شد' : 'کپی اسکریپت'}</span>
                  </button>
                )}
                <button
                  onClick={() => handleDownload(activeTool)}
                  className="flex items-center gap-1.5 rounded-xl bg-[#1E293B] hover:bg-[#1E293B] px-4 py-2 text-xs font-bold text-white shadow transition"
                >
                  <Download className="h-4 w-4" />
                  <span>دانلود فایل</span>
                </button>
              </div>
            </div>

            <p className="text-xs text-neutral-600 mb-6">{activeTool.description}</p>

            {/* If calculator, render live interactive calculator */}
            {activeTool.type === 'calculator' ? (
              <div className="space-y-5 bg-[#F1F5F9]/60 p-5 rounded-2xl border border-[#F1F5F9]">
                <h3 className="font-bold text-sm text-[#1E293B] flex items-center gap-2">
                  <Calculator className="h-4 w-4 text-[#0EA5E9]" />
                  محاسبه‌گر آنلاین پیش‌بینی فروش و درآمد
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">
                      بازدید ماهانه از صفحه / لندینگ: {(calcTraffic ?? 0).toLocaleString()} نفر
                    </label>
                    <input
                      type="range"
                      min="100"
                      max="10000"
                      step="100"
                      value={calcTraffic}
                      onChange={(e) => setCalcTraffic(Number(e.target.value))}
                      className="w-full accent-[#0EA5E9]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">
                      نرخ تبدیل خرید (درصد): {calcConversion}%
                    </label>
                    <input
                      type="range"
                      min="0.5"
                      max="10"
                      step="0.5"
                      value={calcConversion}
                      onChange={(e) => setCalcConversion(Number(e.target.value))}
                      className="w-full accent-[#0EA5E9]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">
                      میانگین قیمت محصول (تومان): {(calcPrice ?? 0).toLocaleString()}
                    </label>
                    <input
                      type="number"
                      step="100000"
                      value={calcPrice}
                      onChange={(e) => setCalcPrice(Number(e.target.value))}
                      className="w-full rounded-xl bg-white p-2.5 text-xs border border-neutral-300 font-bold text-[#1E293B]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#F1F5F9]">
                  <div className="rounded-xl bg-white p-4 shadow-sm border border-[#F1F5F9]">
                    <span className="text-[11px] text-neutral-500">تعداد فروش تخمینی</span>
                    <p className="text-lg font-black text-[#1E293B] mt-1">{(estimatedSales ?? 0).toLocaleString()} عدد</p>
                  </div>
                  <div className="rounded-xl bg-[#1E293B] p-4 text-white shadow">
                    <span className="text-[11px] text-[#0EA5E9]">درآمد ناخالص پیش‌بینی شده</span>
                    <p className="text-lg font-black text-[#0EA5E9] mt-1">{(estimatedRevenue ?? 0).toLocaleString()} تومان</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl bg-[#1E293B] text-white p-5 font-mono text-xs leading-relaxed whitespace-pre-wrap shadow-inner border border-[#1E293B]">
                {activeTool.content}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

// --- Page 5: Pricing Page (Annual Plans & Checkout) ---
function PricingPage() {
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan>(PRICING_PLANS[1]); // Default Silver
  const [isAnnual, setIsAnnual] = useState(true);
  const [checkoutModal, setCheckoutModal] = useState(false);
  const [successPaid, setSuccessPaid] = useState(false);
  const [loadingPay, setLoadingPay] = useState(false);

  const handleSimulatePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingPay(true);
    setTimeout(() => {
      setLoadingPay(false);
      setSuccessPaid(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] pb-16 pt-8" dir="rtl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center mb-10">
          <span className="rounded-full bg-[#F1F5F9] px-3 py-1 text-xs font-bold text-[#1E293B]">
            سرمایه‌گذاری روی آینده بیزینس
          </span>
          <h1 className="text-3xl font-black text-[#1E293B] mt-3">تعرفه‌های اشتراک سالانه مینی فروشنده</h1>
          <p className="text-sm text-neutral-600 mt-2">
            با انتخاب پلن مناسب، به تمام دوره‌های میکرو لرنینگ، اسکریپت‌ها و ابزارهای رشد دسترسی کامل داشته باشید.
          </p>

          <div className="mt-6 inline-flex items-center gap-3 rounded-full bg-white p-1.5 shadow-sm border border-neutral-200">
            <button
              onClick={() => setIsAnnual(true)}
              className={`rounded-full px-5 py-2 text-xs font-bold transition ${
                isAnnual ? 'bg-[#1E293B] text-white shadow' : 'text-neutral-600 hover:text-black'
              }`}
            >
              اشتراک سالانه (۲۰٪ تخفیف)
            </button>
            <button
              onClick={() => setIsAnnual(false)}
              className={`rounded-full px-5 py-2 text-xs font-bold transition ${
                !isAnnual ? 'bg-[#1E293B] text-white shadow' : 'text-neutral-600 hover:text-black'
              }`}
            >
              اشتراک ۶ ماهه
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const isPopular = plan.popular;
            return (
              <div
                key={plan.id}
                className={`relative flex flex-col rounded-3xl bg-white p-8 shadow-sm transition border ${
                  isPopular 
                    ? 'border-[#0EA5E9] ring-2 ring-[#F1F5F9] shadow-xl scale-105 md:-translate-y-2' 
                    : 'border-neutral-200 hover:border-neutral-300'
                }`}
              >
                {isPopular && (
                  <span className="absolute -top-4 right-1/2 translate-x-1/2 rounded-full bg-[#0EA5E9] px-4 py-1 text-xs font-bold text-[#1E293B] shadow">
                    ⭐ پرفروش‌ترین پلن آرش و مدیران
                  </span>
                )}

                <div className="mb-6">
                  <h3 className="font-bold text-lg text-[#1E293B]">{plan.name}</h3>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-3xl font-black text-[#1E293B]">{plan.priceToman}</span>
                    <span className="text-xs text-neutral-500">تومان / سالانه</span>
                  </div>
                </div>

                <div className="flex-1 space-y-3 border-t border-neutral-100 pt-6 mb-8">
                  {plan.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-neutral-700">
                      <CheckCircle2 className="h-4 w-4 text-[#0EA5E9] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => {
                    setSelectedPlan(plan);
                    setSuccessPaid(false);
                    setCheckoutModal(true);
                  }}
                  className={`w-full rounded-2xl py-3 text-xs font-bold shadow transition ${
                    isPopular 
                      ? 'bg-[#0EA5E9] hover:bg-[#0EA5E9] text-[#1E293B]' 
                      : 'bg-[#1E293B] hover:bg-[#1E293B] text-white'
                  }`}
                >
                  انتخاب و خرید {plan.name.split(' ')[0]}
                </button>
              </div>
            );
          })}
        </div>

        {/* Checkout Modal */}
        {checkoutModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
            <div className="relative w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl border border-[#F1F5F9] animate-in fade-in zoom-in-95">
              
              <div className="flex items-center justify-between border-b pb-4 mb-4">
                <h3 className="font-bold text-base text-[#1E293B]">تکمیل خرید و فعال‌سازی اشتراک</h3>
                <button 
                  onClick={() => setCheckoutModal(false)}
                  className="rounded-full bg-neutral-100 hover:bg-neutral-200 p-2 text-neutral-600"
                >
                  ✕
                </button>
              </div>

              {successPaid ? (
                <div className="py-8 text-center space-y-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F1F5F9] text-[#1E293B] shadow-inner">
                    <CheckCircle2 className="h-10 w-10" />
                  </div>
                  <h4 className="font-bold text-lg text-[#1E293B]">پرداخت موفقیت‌آمیز بود!</h4>
                  <p className="text-xs text-neutral-600">
                    اشتراک <span className="font-bold text-[#0EA5E9]">{selectedPlan.name}</span> با موفقیت برای حساب شما فعال شد.
                  </p>
                  <button
                    onClick={() => setCheckoutModal(false)}
                    className="w-full rounded-2xl bg-[#1E293B] py-3 text-xs font-bold text-white shadow hover:bg-[#1E293B] transition"
                  >
                    بازگشت به داشبورد و شروع یادگیری
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSimulatePayment} className="space-y-4">
                  <div className="rounded-2xl bg-[#F1F5F9] p-4 border border-[#F1F5F9]">
                    <div className="flex justify-between text-xs text-neutral-600 mb-1">
                      <span>پلن انتخابی:</span>
                      <span className="font-bold text-[#1E293B]">{selectedPlan.name}</span>
                    </div>
                    <div className="flex justify-between text-xs text-neutral-600">
                      <span>مبلغ قابل پرداخت:</span>
                      <span className="font-bold text-[#0EA5E9] text-sm">{selectedPlan.priceDisplay}</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">نام و نام خانوادگی خریدار</label>
                    <input 
                      type="text" 
                      required 
                      defaultValue="سارا رضایی" 
                      className="w-full rounded-xl bg-neutral-50 p-3 text-xs border border-neutral-300 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">شماره موبایل</label>
                    <input 
                      type="text" 
                      required 
                      defaultValue="09123456789" 
                      className="w-full rounded-xl bg-neutral-50 p-3 text-xs border border-neutral-300 font-medium"
                    />
                  </div>

                  <div className="rounded-xl bg-[#F1F5F9] p-3 text-[11px] text-[#1E293B] border border-[#F1F5F9] flex items-start gap-2">
                    <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5 text-[#0EA5E9]" />
                    <span>درگاه پرداخت تستی امن مینی فروشنده. پس از کلیک روی دکمه پرداخت، اشتراک فوراً فعال می‌شود.</span>
                  </div>

                  <button
                    type="submit"
                    disabled={loadingPay}
                    className="w-full rounded-2xl bg-[#0EA5E9] hover:bg-[#0EA5E9] py-3.5 text-xs font-bold text-[#1E293B] shadow transition flex items-center justify-center gap-2"
                  >
                    {loadingPay ? (
                      <>
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        <span>در حال اتصال به بانکی…</span>
                      </>
                    ) : (
                      <span>پرداخت امن و فعال‌سازی اشتراک</span>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
}

// --- Page 6: Settings and Tasks Management ---
function SettingsTasks({ activePersona = {} }: { activePersona: Persona }) {
  const [tasks, setTasks] = useState<TaskItem[]>(INITIAL_TASKS);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTask: TaskItem = {
      id: `tsk-${Date.now()}`,
      title: newTaskTitle.trim(),
      status: 'pending',
      dueDate: 'امروز',
      assignedPersona: activePersona.id,
    };

    setTasks([newTask, ...tasks]);
    setNewTaskTitle('');
    setToast('تسک جدید با موفقیت اضافه شد.');
    setTimeout(() => setToast(null), 3000);
  };

  const toggleTaskStatus = (taskId: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        const nextStatus = t.status === 'completed' ? 'pending' : t.status === 'in_progress' ? 'completed' : 'in_progress';
        return { ...t, status: nextStatus };
      }
      return t;
    }));
    setToast('وضعیت تسک به‌روزرسانی شد.');
    setTimeout(() => setToast(null), 3000);
  };

  const deleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
    setToast('تسک حذف شد.');
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] pb-12 pt-6" dir="rtl">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">

        {toast && (
          <div className="mb-4 rounded-xl bg-[#1E293B] p-3 text-sm text-white shadow-lg flex items-center justify-between border-r-4 border-[#0EA5E9]">
            <span>{toast}</span>
            <CheckCircle2 className="h-5 w-5 text-[#0EA5E9]" />
          </div>
        )}

        <div className="mb-6">
          <h1 className="text-2xl font-black text-[#1E293B]">سیستم مدیریت تسک‌ها و تنظیمات حساب</h1>
          <p className="text-sm text-neutral-600">پیگیری وظایف روزانه فروش و شخصی‌سازی پروفایل کاربری مینی فروشنده</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Tasks Manager (8 cols) */}
          <div className="md:col-span-8 rounded-2xl bg-white p-6 shadow-sm border border-neutral-200">
            <div className="flex items-center justify-between border-b pb-4 mb-4">
              <h2 className="font-bold text-sm text-[#1E293B] flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#0EA5E9]" />
                فهرست تسک‌های فروش روزانه ({tasks.length})
              </h2>
            </div>

            {/* Add Task Form */}
            <form onSubmit={addTask} className="flex gap-2 mb-6">
              <input
                type="text"
                placeholder="افزودن تسک جدید (مثلاً: پیگیری لیدهای اینستاگرام)…"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                className="flex-1 rounded-xl bg-neutral-50 px-4 py-2.5 text-xs border border-neutral-300 font-medium focus:outline-none focus:border-[#0EA5E9]"
              />
              <button
                type="submit"
                className="flex items-center gap-1 rounded-xl bg-[#0EA5E9] hover:bg-[#0EA5E9] px-4 py-2.5 text-xs font-bold text-[#1E293B] shadow transition"
              >
                <Plus className="h-4 w-4" />
                <span>افزودن</span>
              </button>
            </form>

            <div className="space-y-2.5">
              {tasks.map(task => (
                <div 
                  key={task.id}
                  className="flex items-center justify-between rounded-xl bg-neutral-50 p-3.5 border border-neutral-200 hover:border-neutral-300 transition"
                >
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => toggleTaskStatus(task.id)}
                      className={`flex h-5 w-5 items-center justify-center rounded-md transition ${
                        task.status === 'completed' 
                          ? 'bg-[#0EA5E9] text-[#1E293B]' 
                          : task.status === 'in_progress'
                          ? 'bg-[#0EA5E9] text-[#1E293B]'
                          : 'border-2 border-neutral-400 bg-white'
                      }`}
                    >
                      {task.status === 'completed' && <Check className="h-3 w-3" />}
                    </button>
                    <div>
                      <p className={`text-xs font-bold ${task.status === 'completed' ? 'line-through text-neutral-400' : 'text-[#1E293B]'}`}>
                        {task.title}
                      </p>
                      <span className="text-[10px] text-neutral-500 mt-0.5 block">مهلت: {task.dueDate}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`rounded px-2 py-0.5 text-[10px] font-semibold ${
                      task.status === 'completed' ? 'bg-[#F1F5F9] text-[#1E293B]' :
                      task.status === 'in_progress' ? 'bg-[#F1F5F9] text-[#1E293B]' : 'bg-neutral-200 text-neutral-700'
                    }`}>
                      {task.status === 'completed' ? 'تکمیل شده' : task.status === 'in_progress' ? 'در حال اجرا' : 'انتظار'}
                    </span>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="text-neutral-400 hover:text-[#0EA5E9] p-1 transition"
                      title="حذف تسک"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Account Settings (4 cols) */}
          <div className="md:col-span-4 rounded-2xl bg-white p-6 shadow-sm border border-neutral-200 space-y-4">
            <h2 className="font-bold text-sm text-[#1E293B] border-b pb-3">تنظیمات پروفایل و اعلان‌ها</h2>

            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-semibold text-neutral-700 mb-1">نام نمایشی پرسونا</label>
                <input 
                  type="text" 
                  disabled 
                  value={activePersona.name} 
                  className="w-full rounded-xl bg-neutral-100 p-2.5 text-xs border border-neutral-200 text-neutral-600 font-medium"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-neutral-700 mb-1">ایمیل یا شماره تماس</label>
                <input 
                  type="text" 
                  defaultValue="user@miniforooshande.ir" 
                  className="w-full rounded-xl bg-neutral-50 p-2.5 text-xs border border-neutral-300 font-medium"
                />
              </div>

              <div className="pt-2 border-t">
                <span className="block text-[11px] font-semibold text-neutral-700 mb-2">تنظیمات نوتیفیکیشن</span>
                <div className="space-y-2 text-xs">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" defaultChecked className="accent-[#0EA5E9]" />
                    <span>یادآوری تسک‌های روزانه فروش</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" defaultChecked className="accent-[#0EA5E9]" />
                    <span>اطلاع‌رسانی دوره‌های جدید زیر ۱۵ دقیقه</span>
                  </label>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => alert('تغییرات پروفایل با موفقیت ذخیره شد.')}
                  className="w-full rounded-xl bg-[#1E293B] hover:bg-[#1E293B] py-2.5 text-xs font-bold text-white shadow transition"
                >
                  ذخیره تغییرات
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

// --- Main App Component ---
export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('landing');
  const [activePersona, setActivePersona] = useState<Persona>(PERSONAS[0]); // Default Sara

  // Check URL hash for routing sync
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '');
      if (['landing', 'dashboard', 'inbox', 'toolkit', 'pricing', 'settings'].includes(hash)) {
        setCurrentTab?.(hash);
      }
    };

    if (window.location.hash) {
      handleHashChange();
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const changeTab = (tab: string) => {
    setCurrentTab?.(tab);
    window.location.hash = `#/${tab}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] font-sans text-[#1E293B] antialiased" dir="rtl">
      {/* Navbar shared across app */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={changeTab}
        activePersona={activePersona}
        setActivePersona={setActivePersona}
        onOpenAssessment={() => changeTab('landing')}
      />

      {/* View Router */}
      <main>
        {currentTab === 'landing' && (
          <LandingPage 
            onNavigateDashboard={() => changeTab('dashboard')} 
            onSelectPersona={setActivePersona}
          />
        )}
        {currentTab === 'dashboard' && (
          <DashboardPage 
            activePersona={activePersona} 
            onNavigate={(tab) => changeTab(tab)} 
          />
        )}
        {currentTab === 'inbox' && (
          <ThreePanelInbox activePersona={activePersona} />
        )}
        {currentTab === 'toolkit' && (
          <SalesToolkit />
        )}
        {currentTab === 'pricing' && (
          <PricingPage />
        )}
        {currentTab === 'settings' && (
          <SettingsTasks activePersona={activePersona} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#1E293B] text-white py-8 border-t border-[#1E293B]/40 text-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold">مینی فروشنده (Mini Forooshande)</span>
            <span className="text-[#0EA5E9]">|</span>
            <span className="text-[#F1F5F9]/85">پلتفرم تخصصی آموزش فروش و مارکتینگ</span>
          </div>
          <div className="flex gap-4 text-[#F1F5F9]/85">
            <button onClick={() => changeTab('landing')} className="hover:text-white">لندینگ</button>
            <button onClick={() => changeTab('dashboard')} className="hover:text-white">داشبورد</button>
            <button onClick={() => changeTab('toolkit')} className="hover:text-white">جعبه‌ابزار</button>
            <button onClick={() => changeTab('pricing')} className="hover:text-white">تعرفه‌ها</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
