import React from 'react';
import { Persona, Course, TaskItem } from '../types';
import { PlayCircle, CheckCircle2, Clock, TrendingUp, Award, BookOpen, ShieldCheck, ArrowLeft, Zap, Target } from 'lucide-react';

interface DashboardPageProps {
  activePersona: Persona;
  courses: Course[];
  tasks: TaskItem[];
  onNavigate: (tab: string) => void;
  onToggleTask: (taskId: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ activePersona = {}, courses = [], tasks = [], onNavigate, onToggleTask }) => {
  // Filter courses or stats based on persona if desired, or show general progress
  const completedTasksCount = tasks.filter(t => t.status === 'completed').length;
  const totalTasksCount = tasks.length;
  const progressPercentage = Math.round((completedTasksCount / (totalTasksCount || 1)) * 100);

  return (
    <div className="space-y-8 pb-12" dir="rtl">
      
      {/* Welcome Banner */}
      <div className="bg-[#05102D] text-white rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-xl border border-[#CDB178]/20">
        <div className="absolute left-0 bottom-0 opacity-10 w-96 h-96 bg-cover bg-no-repeat" style={{ backgroundImage: `url('/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg')` }} />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 space-x-reverse bg-[#CDB178]/20 text-[#05102D] px-3 py-1 rounded-full text-xs font-bold">
              <Zap className="w-3.5 h-3.5 ml-1" />
              <span>پروفایل فعال: {activePersona.name} ({activePersona.title})</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black">سلام {activePersona.name} عزیز، خوش آمدید!</h1>
            <p className="text-sm text-[#FFF7E3]/85 max-w-xl">
              هدف شما: <span className="text-[#CDB178] font-bold">{activePersona.goal}</span>. امروز چه مهارت فروشی را مرور می‌کنید؟
            </p>
          </div>

          <div className="bg-black/30 backdrop-blur border border-white/10 rounded-2xl p-4 min-w-[220px]">
            <div className="flex justify-between text-xs text-slate-300 mb-2">
              <span>پیشرفت کل یادگیری</span>
              <span className="font-bold text-[#CDB178]">{progressPercentage}%</span>
            </div>
            <div className="w-full bg-slate-700 h-2.5 rounded-full overflow-hidden">
              <div 
                className="bg-[#CDB178] h-full rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            <div className="mt-3 text-xs text-slate-400 flex items-center justify-between">
              <span>{completedTasksCount} از {totalTasksCount} تسک انجام شده</span>
              <button 
                onClick={() => onNavigate?.('settings')} 
                className="text-[#CDB178] hover:underline font-bold"
              >
                مدیریت تسک‌ها
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 flex items-center space-x-4 space-x-reverse">
          <div className="w-12 h-12 rounded-2xl bg-[#FFF7E3] text-[#05102D] flex items-center justify-center font-bold text-xl">
            📈
          </div>
          <div>
            <span className="text-xs text-slate-500 block">نرخ تبدیل لید</span>
            <span className="text-2xl font-black text-[#05102D]">۳۴.۵٪</span>
            <span className="text-xs text-[#CDB178] font-bold block mt-0.5">+۴.۲٪ نسبت به هفته قبل</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 flex items-center space-x-4 space-x-reverse">
          <div className="w-12 h-12 rounded-2xl bg-[#FFF7E3] text-[#05102D] flex items-center justify-center font-bold text-xl">
            ⏱️
          </div>
          <div>
            <span className="text-xs text-slate-500 block">زمان یادگیری امروز</span>
            <span className="text-2xl font-black text-[#05102D]">۲۴ دقیقه</span>
            <span className="text-xs text-[#CDB178] font-bold block mt-0.5">هدف روزانه: ۱۵ دقیقه</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 flex items-center space-x-4 space-x-reverse">
          <div className="w-12 h-12 rounded-2xl bg-[#FFF7E3] text-[#05102D] flex items-center justify-center font-bold text-xl">
            🎯
          </div>
          <div>
            <span className="text-xs text-slate-500 block">اسکریپت‌های تمرین‌شده</span>
            <span className="text-2xl font-black text-[#05102D]">۸ مورد</span>
            <span className="text-xs text-[#CDB178] font-bold block mt-0.5">آماده برای تماس واقعی</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 flex items-center space-x-4 space-x-reverse">
          <div className="w-12 h-12 rounded-2xl bg-[#FFF7E3] text-[#05102D] flex items-center justify-center font-bold text-xl">
            🏆
          </div>
          <div>
            <span className="text-xs text-slate-500 block">سطح فعلی مهارت</span>
            <span className="text-xl font-black text-[#05102D]">{activePersona.level}</span>
            <span className="text-xs text-[#CDB178] font-bold block mt-0.5">آماده برای ارتقا</span>
          </div>
        </div>
      </div>

      {/* Main Content Grid: Micro-Courses & Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Micro Courses Catalog */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black text-[#05102D] flex items-center">
              <BookOpen className="w-5 h-5 ml-2 text-[#CDB178]" />
              میکرو‌دوره‌های پیشنهادی (زیر ۱۵ دقیقه)
            </h2>
            <button 
              onClick={() => onNavigate?.('inbox')}
              className="text-xs font-bold text-[#CDB178] hover:underline flex items-center"
            >
              مشاهده صندوق کامل
              <ArrowLeft className="w-4 h-4 mr-1" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {courses.slice(0, 4).map((course) => (
              <div 
                key={course.id}
                onClick={() => onNavigate?.('inbox')}
                className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 hover:border-[#CDB178] transition cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-[#FFF7E3] text-[#05102D] text-xs font-bold px-2.5 py-1 rounded-full flex items-center">
                      <Clock className="w-3.5 h-3.5 ml-1" />
                      {course.duration}
                    </span>
                    <span className="text-xs text-slate-400">{course.category}</span>
                  </div>
                  <h3 className="font-bold text-[#05102D] group-hover:text-[#CDB178] transition text-base mb-2">
                    {course.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2 mb-4">
                    مدرس: {course.instructor} — یادگیری سریع تکنیک‌های کاربردی برای افزایش بسته شدن قراردادها.
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-medium">کلیک برای مشاهده ویدیو</span>
                  <PlayCircle className="w-5 h-5 text-[#CDB178]" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tasks & Getting Started Checklist */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 shadow-md border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-[#05102D] text-lg">تسک‌های امروز شما</h3>
              <span className="text-xs bg-[#CDB178]/10 text-[#05102D] px-2.5 py-1 rounded-full font-bold">
                {completedTasksCount}/{totalTasksCount} انجام شده
              </span>
            </div>

            <div className="space-y-3">
              {tasks.map((task) => (
                <div 
                  key={task.id}
                  onClick={() => onToggleTask?.(task.id)}
                  className={`p-3.5 rounded-xl border transition cursor-pointer flex items-center space-x-3 space-x-reverse ${
                    task.status === 'completed' 
                      ? 'bg-[#FFF7E3]/60 border-[#FFF7E3] text-slate-500 line-through' 
                      : 'bg-slate-50 border-slate-200 text-[#05102D] hover:border-[#CDB178]'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                    task.status === 'completed'
                      ? 'bg-[#CDB178] border-[#CDB178] text-[#05102D]'
                      : 'border-slate-300 bg-white'
                  }`}>
                    {task.status === 'completed' && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </div>
                  <span className="text-sm font-medium flex-1">{task.title}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => onNavigate?.('settings')}
              className="w-full mt-5 bg-slate-100 hover:bg-slate-200 text-[#05102D] font-bold py-2.5 rounded-xl text-xs transition text-center block"
            >
              افزودن یا مدیریت تسک‌ها
            </button>
          </div>

          <div className="bg-gradient-to-br from-[#05102D] to-[#CDB178]/80 text-white rounded-3xl p-6 shadow-lg">
            <h3 className="font-bold text-lg mb-2">ارتقا به پلن حرفه‌ای</h3>
            <p className="text-xs text-white/80 mb-4">
              دسترسی نامحدود به تمام اسکریپت‌های فروش، بوم استراتژی و مشاوره اختصاصی.
            </p>
            <button
              onClick={() => onNavigate?.('pricing')}
              className="w-full bg-white text-[#05102D] hover:bg-slate-100 font-bold py-3 rounded-xl text-sm transition shadow"
            >
              مشاهده پلن‌ها و تعرفه‌ها
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};
