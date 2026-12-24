"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import SpotlightCard from "./SpotlightCard";
import { useContact } from "./ContactContext";
import { useTheme } from "./ThemeContext";

const faqs = [
  {
    q: "چطور از کیاشو برای سازمان خود استفاده کنیم؟",
    a: "کافی است از طریق دکمه درخواست دمو با تیم ما تماس بگیرید تا در یک جلسه کوتاه نیازسنجی انجام شده و فضای کاری اختصاصی تیم شما در کمتر از یک روز راه‌اندازی شود.",
  },
  {
    q: "آیا امکان ارتقا یا تغییر پلن در میانه دوره وجود دارد؟",
    a: "بله، در هر زمان می‌توانید بدون از دست رفتن داده‌ها، پلن سازمان خود را متناسب با رشد تیم ارتقا دهید.",
  },
  {
    q: "امنیت اطلاعات و فایل‌های سازمانی چطور تضمین می‌شود؟",
    a: "تمامی فایل‌ها و مکالمات با رمزنگاری استاندارد سازمانی ذخیره شده، بکاپ‌گیری خودکار روزانه انجام می‌شود و امکان استقرار روی سرور اختصاصی نیز فراهم است.",
  },
  {
    q: "در صورت بروز مشکل یا نیاز به آموزش تیم چه کنیم؟",
    a: "تیم پشتیبانی کیاشو از طریق چت آنلاین درون برنامه، تیکت و تماس تلفنی همراه شماست و برای تیم‌های جدید جلسه آنبوردینگ رایگان برگزار می‌کند.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { openContact } = useContact();
  const { accent } = useTheme();

  return (
    <section id="faq" className="mx-auto max-w-6xl px-4 sm:px-6 py-20">
      <div className="text-center md:text-right mb-10">
        <h2 className="text-3xl sm:text-[36px] font-black text-white">سوالات متداول</h2>
        <p className="mt-2 text-sm sm:text-base text-zinc-400">
          پاسخ پرسش‌های رایج درباره راه‌اندازی و استفاده از کیاشو
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        <SpotlightCard className="lg:col-span-4 relative flex flex-col items-center justify-center overflow-hidden rounded-3xl p-7 text-center">
          <div className="relative mb-3 flex h-36 w-36 items-center justify-center">
            <img
              src={`/images/themes/${accent}/support-headset.png`}
              alt="پشتیبانی کیاشو"
              className="h-36 w-36 object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.65)]"
            />
          </div>
          <h3 className="text-lg font-bold text-white">هنوز سوالی دارید؟</h3>
          <p className="mt-2 text-[13.5px] text-zinc-400 leading-7">
            کارشناسان ما آماده راهنمایی شما برای انتخاب بهترین ساختار تیمی هستند.
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1 text-[11px] text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span>پاسخ‌گویی سریع در ساعات کاری</span>
          </div>
          <button
            onClick={() => openContact("پشتیبانی و پاسخ به سوالات")}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] py-3 text-sm font-semibold text-white transition hover:border-gold-400/45 hover:text-gold-300"
          >
            <span>تماس با پشتیبانی</span>
          </button>
        </SpotlightCard>

        <div className="lg:col-span-8 flex flex-col gap-3">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className={`overflow-hidden rounded-2xl border transition-colors duration-200 ${
                  isOpen
                    ? "border-gold-400/35 bg-[#0D1017]"
                    : "border-white/[0.07] bg-[#0A0C11]/90 hover:border-white/[0.14]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-right"
                >
                  <span className="text-sm sm:text-[15px] font-semibold text-white">
                    {item.q}
                  </span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] text-gold-300">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="border-t border-white/[0.05] px-5 py-4 text-[13.5px] text-zinc-400 leading-7">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
