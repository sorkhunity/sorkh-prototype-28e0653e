import React from 'react';
import { Building, ClipboardList, ShieldCheck, Mail, Phone, MapPin, Sparkles } from 'lucide-react';

interface FooterProps {
  onOpenServices: () => void;
  onOpenRequests: () => void;
  onNavigate: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenServices, onOpenRequests, onNavigate }) => {
  return (
    <footer className="bg-[#05102D] text-[#FFF7E3] pt-16 pb-12 border-t border-[#CDB178]/30 mt-20" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Action Banner inside Footer */}
        <div className="bg-gradient-to-r from-[#CDB178]/20 via-[#05102D] to-[#CDB178]/20 border border-[#CDB178]/40 rounded-3xl p-8 mb-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-right">
            <span className="inline-flex items-center text-xs font-bold bg-[#CDB178] text-[#05102D] px-3 py-1 rounded-full mb-1">
              <Sparkles className="w-3.5 h-3.5 ml-1" />
              خدمات ویژه سازمان‌ها و تیم‌های فروش
            </span>
            <h3 className="text-2xl font-black text-white">آیا برای ارتقای فروش سازمان خود آماده‌اید؟</h3>
            <p className="text-sm text-slate-300 max-w-xl">
              از طریق دکمه‌های زیر می‌توانید به پنل خدمات سازمانی و پیگیری درخواست‌های ثبت‌شده خود دسترسی پیدا کنید.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 shrink-0">
            <button
              onClick={onOpenServices}
              className="bg-[#CDB178] hover:bg-[#CDB178]/90 text-[#05102D] font-black px-6 py-3.5 rounded-2xl text-sm transition shadow-lg flex items-center space-x-2 space-x-reverse"
            >
              <Building className="w-5 h-5 ml-2" />
              <span>خدمات سازمان‌ها</span>
            </button>
            <button
              onClick={onOpenRequests}
              className="bg-white/10 hover:bg-white/20 text-[#FFF7E3] border border-[#CDB178]/50 font-bold px-6 py-3.5 rounded-2xl text-sm transition shadow flex items-center space-x-2 space-x-reverse"
            >
              <ClipboardList className="w-5 h-5 ml-2 text-[#CDB178]" />
              <span>درخواست‌های من</span>
            </button>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-white/10">
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center space-x-3 space-x-reverse">
              <div className="w-10 h-10 rounded-2xl bg-[#CDB178] text-[#05102D] flex items-center justify-center font-black text-xl shadow">
                م
              </div>
              <span className="text-lg font-black text-white">مینی‌فروشنده</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              پلتفرم جامع آموزش و مهارت‌آموزی فروش حرفه‌ای، تسک‌های روزانه و استراتژی‌های نهایی‌سازی قراردادهای بیزینسی.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-sm text-[#CDB178] mb-4">دسترسی سریع</h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <button onClick={() => onNavigate?.('dashboard')} className="hover:text-white transition">
                  میزکار اصلی
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate?.('inbox')} className="hover:text-white transition">
                  صندوق آموزش‌ها
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate?.('pricing')} className="hover:text-white transition">
                  تعرفه پلن‌ها
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate?.('settings')} className="hover:text-white transition">
                  تنظیمات و تسک‌ها
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm text-[#CDB178] mb-4">خدمات سازمانی</h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <button onClick={onOpenServices} className="hover:text-white transition">
                  آموزش اختصاصی تیم فروش
                </button>
              </li>
              <li>
                <button onClick={onOpenServices} className="hover:text-white transition">
                  مشاوره و بومی‌سازی اسکریپت
                </button>
              </li>
              <li>
                <button onClick={onOpenRequests} className="hover:text-white transition">
                  پیگیری وضعیت درخواست‌ها
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm text-[#CDB178] mb-4">ارتباط با پشتیبانی</h4>
            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-center space-x-2 space-x-reverse">
                <Phone className="w-4 h-4 text-[#CDB178] shrink-0" />
                <span>۰۲۱-۸۸۸۸۹۹۰۰ (پشتیبانی تلفنی)</span>
              </li>
              <li className="flex items-center space-x-2 space-x-reverse">
                <Mail className="w-4 h-4 text-[#CDB178] shrink-0" />
                <span>support@minisales.ir</span>
              </li>
              <li className="flex items-center space-x-2 space-x-reverse">
                <MapPin className="w-4 h-4 text-[#CDB178] shrink-0" />
                <span>تهران، خیابان وزرا، پلاک ۴۲</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© ۱۴۰۳ مینی‌فروشنده. تمامی حقوق محفوظ است.</p>
          <div className="flex items-center space-x-4 space-x-reverse">
            <span className="text-[#CDB178] font-bold">پالت رنگی: کرم (`#FFF7E3`) • طلایی (`#CDB178`) • سرمه‌ای (`#05102D`)</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
