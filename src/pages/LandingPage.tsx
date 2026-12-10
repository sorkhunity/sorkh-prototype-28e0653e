import React, { useState } from 'react';
import { Persona } from '../types';
import { Sparkles, ArrowLeft, Target } from 'lucide-react';

interface LandingPageProps {
  activePersona: Persona;
  setActivePersona: (p: Persona) => void;
  onNavigate: (tab: string) => void;
  allPersonas: Persona[];
}

export default function LandingPage({ activePersona, setActivePersona, onNavigate, allPersonas = [] }: LandingPageProps) {
  const [quizResult, setQuizResult] = useState<string | null>(null);
  const [currentQuestion] = useState(0);

  const quizQuestions = [
    {
      question: 'بزرگترین چالش فعلی کسب‌وکار یا مسیر شغلی شما چیست؟',
      options: [
        { text: 'شروع از صفر و ترس از نه شنیدن مشتری', personaMatch: 'sara' },
        { text: 'ثابت ماندن فروش و افت نرخ تبدیل لیدها', personaMatch: 'arash' },
        { text: 'ساختارشکنی تیم فروش و مقیاس‌پذیری درآمد', personaMatch: 'kamran' },
      ],
    },
  ];

  const handleAnswer = (personaMatch: string) => {
    const matchedP = allPersonas?.find(p => p.id === personaMatch) || allPersonas?.[0];
    if (matchedP) {
      setActivePersona?.(matchedP);
      setQuizResult(matchedP.name);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF7E3] text-[#05102D]" dir="rtl">
      {/* Hero Section */}
      <section className="relative bg-[#05102D] text-white py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-cover bg-center" style={{ backgroundImage: `url('/__l5e/assets-v1/459d47c5-f16d-4fab-a010-5ab0d6e5f8eb/prototype-education.jpg')` }} />
        <div className="absolute inset-0 bg-gradient-to-r from-[#05102D] via-[#05102D]/90 to-transparent" />
        
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 space-x-reverse bg-[#CDB178]/20 border border-[#CDB178] text-[#05102D] px-3.5 py-1.5 rounded-full text-xs font-bold">
              <Sparkles className="w-4 h-4 ml-1.5" />
              <span>پلتفرم تخصصی آموزش فروش و مارکتینگ</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight">
              هنر فروش را مثل حرفه‌ای‌ها <span className="text-[#CDB178]">قورت دهید!</span>
            </h1>
            
            <p className="text-lg text-[#FFF7E3]/90 max-w-xl leading-relaxed">
              «مینی فروشنده» با میکرو‌دوره‌های زیر ۱۵ دقیقه، اسکریپت‌های تست‌شده و آزمون هوشمند تعیین سطح، شما را از صفر به ماشین فروش قدرتمند تبدیل می‌کند.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => {
                  const quizEl = document.getElementById('quiz-section');
                  quizEl?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-[#CDB178] hover:bg-[#CDB178]/90 text-[#05102D] font-bold px-8 py-4 rounded-xl shadow-lg transition flex items-center space-x-2 space-x-reverse"
              >
                <span>شروع آزمون تعیین سطح هوشمند</span>
                <ArrowLeft className="w-5 h-5 mr-2" />
              </button>
              
              <button
                onClick={() => onNavigate?.('dashboard')}
                className="bg-[#05102D] border border-[#CDB178] text-white hover:bg-[#CDB178]/10 font-bold px-6 py-4 rounded-xl transition"
              >
                ورود به داشبورد پیشرفت
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
              <div>
                <div className="text-2xl font-black text-[#CDB178]">+۵۰</div>
                <div className="text-xs text-[#FFF7E3]/70">میکرو‌دوره زیر ۱۵ دقیقه</div>
              </div>
              <div>
                <div className="text-2xl font-black text-[#CDB178]">۳ پرسونا</div>
                <div className="text-xs text-[#FFF7E3]/70">سارا، آرش و کامران</div>
              </div>
              <div>
                <div className="text-2xl font-black text-[#CDB178]">۹۸٪</div>
                <div className="text-xs text-[#FFF7E3]/70">رضایت مهارت‌آموزان</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-[#05102D]/80 backdrop-blur border border-[#CDB178]/30 rounded-3xl p-6 shadow-2xl">
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                <div className="flex items-center space-x-3 space-x-reverse">
                  <img src={activePersona?.avatar} alt={activePersona?.name} className="w-12 h-12 rounded-full object-cover border-2 border-[#CDB178]" />
                  <div>
                    <h3 className="font-bold text-white text-base">{activePersona?.name}</h3>
                    <p className="text-xs text-[#CDB178]">{activePersona?.title}</p>
                  </div>
                </div>
                <span className="bg-[#CDB178]/20 text-[#05102D] text-xs px-3 py-1 rounded-full font-semibold">
                  {activePersona?.level}
                </span>
              </div>

              <div className="space-y-4">
                <div className="bg-black/30 p-4 rounded-xl">
                  <span className="text-xs text-[#CDB178] font-bold block mb-1">هدف اصلی:</span>
                  <p className="text-sm text-white">{activePersona?.goal}</p>
                </div>
                <div className="bg-black/30 p-4 rounded-xl">
                  <span className="text-xs text-[#CDB178] font-bold block mb-1">چالش کلیدی:</span>
                  <p className="text-sm text-white">{activePersona?.challenge}</p>
                </div>
                <button
                  onClick={() => onNavigate?.('dashboard')}
                  className="w-full bg-[#CDB178] hover:bg-[#CDB178]/90 text-[#05102D] font-bold py-3 rounded-xl transition text-center block"
                >
                  مشاهده مسیر اختصاصی {activePersona?.name}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Smart Quiz Section */}
      <section id="quiz-section" className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-200">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center space-x-2 space-x-reverse bg-[#FFF7E3] text-[#05102D] px-3 py-1 rounded-full text-xs font-bold mb-3">
              <Target className="w-4 h-4 ml-1" />
              <span>آزمون تعیین سطح هوشمند</span>
            </div>
            <h2 className="text-3xl font-black text-[#05102D]">کدام پرسونا یا مسیر آموزشی برای شما ساخته شده است؟</h2>
            <p className="text-slate-600 text-sm mt-2">به ۱ سوال کوتاه پاسخ دهید تا سیستم مینی فروشنده بهترین پکیج را پیشنهاد دهد.</p>
          </div>

          {!quizResult ? (
            <div className="space-y-8">
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <h3 className="text-lg font-bold text-[#05102D] mb-4">
                  {quizQuestions[currentQuestion].question}
                </h3>
                <div className="space-y-3">
                  {quizQuestions[currentQuestion].options.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleAnswer(opt.personaMatch)}
                      className="w-full text-right p-4 rounded-xl border border-slate-200 bg-white hover:bg-[#FFF7E3] hover:border-[#CDB178] transition font-medium text-[#05102D] flex items-center justify-between group"
                    >
                      <span>{opt.text}</span>
                      <ArrowLeft className="w-5 h-5 text-slate-400 group-hover:text-[#CDB178] transition transform group-hover:-translate-x-1" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center space-y-6 py-6 bg-[#FFF7E3]/50 rounded-2xl border border-[#FFF7E3] p-8">
              <div className="w-16 h-16 bg-[#CDB178] text-[#05102D] rounded-full flex items-center justify-center mx-auto text-2xl font-bold shadow-lg">
                ✓
              </div>
              <h3 className="text-2xl font-black text-[#05102D]">پیشنهاد هوشمند برای شما: {quizResult}</h3>
              <p className="text-slate-600 max-w-md mx-auto text-sm">
                پروفایل و مسیر آموزشی شما روی پرسونا تنظیم شد. اکنون می‌توانید وارد داشبورد شده و روند رشد فروش خود را آغاز کنید.
              </p>
              <div className="flex justify-center space-x-4 space-x-reverse pt-2">
                <button
                  onClick={() => onNavigate?.('dashboard')}
                  className="bg-[#CDB178] hover:bg-[#CDB178]/90 text-[#05102D] font-bold px-8 py-3.5 rounded-xl shadow-md transition"
                >
                  ورود به داشبورد اختصاصی
                </button>
                <button
                  onClick={() => setQuizResult(null)}
                  className="bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 font-bold px-6 py-3.5 rounded-xl transition"
                >
                  تکرار آزمون
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Personas Showcase */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-black text-[#05102D]">سه پرسونا، سه مسیر موفقیت تا فروش میلیونی</h2>
          <p className="text-slate-600 text-sm mt-2">فرقی نمی‌کند تازه کار باشید یا مدیر فروش یک سازمان بزرگ؛ مینی فروشنده برنامه شما را دارد.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {allPersonas?.map((p) => (
            <div 
              key={p.id}
              onClick={() => setActivePersona?.(p)}
              className={`bg-white rounded-3xl p-6 shadow-lg border-2 transition cursor-pointer flex flex-col justify-between ${
                activePersona?.id === p.id ? 'border-[#CDB178] ring-4 ring-[#CDB178]/10' : 'border-slate-200 hover:border-[#CDB178]/50'
              }`}
            >
              <div>
                <div className="flex items-center space-x-4 space-x-reverse mb-6">
                  <img src={p.avatar} alt={p.name} className="w-16 h-16 rounded-2xl object-cover border-2 border-[#CDB178]" />
                  <div>
                    <h3 className="text-xl font-bold text-[#05102D]">{p.name}</h3>
                    <span className="text-xs bg-[#CDB178]/10 text-[#05102D] px-2.5 py-1 rounded-full font-bold">{p.title}</span>
                  </div>
                </div>

                <div className="space-y-3 text-sm mb-6">
                  <div className="bg-slate-50 p-3.5 rounded-xl">
                    <span className="font-bold text-slate-700 block text-xs mb-1">هدف:</span>
                    <span className="text-slate-600">{p.goal}</span>
                  </div>
                  <div className="bg-slate-50 p-3.5 rounded-xl">
                    <span className="font-bold text-[#CDB178] block text-xs mb-1">چالش:</span>
                    <span className="text-slate-600">{p.challenge}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setActivePersona?.(p);
                  onNavigate?.('dashboard');
                }}
                className={`w-full py-3 rounded-xl font-bold text-sm transition ${
                  activePersona?.id === p.id
                    ? 'bg-[#CDB178] text-[#05102D] shadow-md'
                    : 'bg-slate-100 text-[#05102D] hover:bg-[#CDB178] hover:text-white'
                }`}
              >
                انتخاب و مشاهده داشبورد {p.name}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#05102D] text-[#FFF7E3] py-12 px-4 text-center border-t border-white/10 mt-16">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="w-8 h-8 rounded-lg bg-[#CDB178] flex items-center justify-center font-bold text-[#05102D]">م‌ف</div>
            <span className="font-bold text-white">پلتفرم مینی فروشنده (Mini Forooshande)</span>
          </div>
          <p className="text-xs text-slate-400">تمامی حقوق محفوظ است © ۱۴۰۳ | توسعه یافته با استاندارد واکنش‌گرا و RTL.</p>
        </div>
      </footer>
    </div>
  );
}

export { LandingPage };
