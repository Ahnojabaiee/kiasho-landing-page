"use client";

import { useEffect, useRef, useState } from "react";
import {
  Layers,
  FolderLock,
  Building2,
  CalendarClock,
  UserCog,
  BarChart3,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { motion } from "framer-motion";
import SpotlightCard from "./SpotlightCard";
import { useTheme } from "./ThemeContext";

const features = [
  {
    icon: Layers,
    badge: "یکپارچه",
    short: "فضای کاری",
    title: "فضای کاری متمرکز",
    desc: "پروژه‌ها، گفتگوها و مستندات تیم را بدون جابه‌جایی میان چندین اپلیکیشن در یک محیط واحد و منظم مدیریت کنید.",
    file: "workspace.png",
    span: "lg:col-span-7",
    wide: true,
  },
  {
    icon: FolderLock,
    badge: "رمزنگاری E2E",
    short: "اسناد و فایل‌ها",
    title: "مدیریت امن اسناد و فایل‌ها",
    desc: "ذخیره‌سازی، نسخه‌بندی و اشتراک‌گذاری فایل‌های سازمانی با کنترل دقیق دسترسی و بکاپ خودکار روزانه.",
    file: "files.png",
    span: "lg:col-span-5",
    wide: false,
  },
  {
    icon: Building2,
    badge: "اختصاصی",
    short: "دامنه و برند",
    title: "هویت و دامنه اختصاصی سازمان",
    desc: "فضای کاری را با لوگو، دامنه اختصاصی و ساختار دپارتمان‌های سازمان خود شخصی‌سازی کنید.",
    file: "branding.png",
    span: "lg:col-span-5",
    wide: false,
  },
  {
    icon: CalendarClock,
    badge: "هماهنگ",
    short: "تقویم هوشمند",
    title: "تقویم و زمان‌بندی هوشمند",
    desc: "برنامه‌ریزی جلسات، یادآورهای دقیق و هماهنگی خودکار زمان‌های خالی اعضای تیم بدون تداخل.",
    file: "calendar.png",
    span: "lg:col-span-7",
    wide: true,
  },
  {
    icon: UserCog,
    badge: "سطوح دسترسی",
    short: "مدیریت نقش‌ها",
    title: "مدیریت پیشرفته نقش‌ها",
    desc: "تعریف ساختار درختی سازمان، تعیین نقش‌های سفارشی و کنترل دسترسی هر واحد به پروژه‌های حساس.",
    file: "roles.png",
    span: "lg:col-span-6",
    wide: false,
  },
  {
    icon: BarChart3,
    badge: "گزارش زنده",
    short: "گزارش‌گیری",
    title: "تحلیل عملکرد و گزارش‌گیری",
    desc: "رصد لحظه‌ای پیشرفت اسپرینت‌ها، حجم کار اعضا و دریافت خروجی گزارش مدیریتی با یک کلیک.",
    file: "analytics.png",
    span: "lg:col-span-6",
    wide: false,
  },
];

export default function Features() {
  const { accent } = useTheme();
  const [mobileIdx, setMobileIdx] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const tabsContainerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const imgBase = `/images/themes/${accent}/features`;
  const activeItem = features[mobileIdx];
  const ActiveIcon = activeItem.icon;

  // Smoothly auto-scroll the top mobile tab bar horizontally to center the active tab
  useEffect(() => {
    const container = tabsContainerRef.current;
    const activeBtn = tabRefs.current[mobileIdx];
    if (!container || !activeBtn) return;

    const cRect = container.getBoundingClientRect();
    const bRect = activeBtn.getBoundingClientRect();
    const delta =
      bRect.left + bRect.width / 2 - (cRect.left + cRect.width / 2);

    container.scrollBy({ left: delta, behavior: "smooth" });
  }, [mobileIdx]);

  const goNext = () => setMobileIdx((prev) => (prev + 1) % features.length);
  const goPrev = () => setMobileIdx((prev) => (prev - 1 + features.length) % features.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) < 40) return;
    if (diff > 0) {
      if (mobileIdx < features.length - 1) setMobileIdx(mobileIdx + 1);
    } else {
      if (mobileIdx > 0) setMobileIdx(mobileIdx - 1);
    }
  };

  return (
    <section id="features" className="relative mx-auto max-w-6xl px-4 sm:px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-2xl text-center mb-10 md:mb-14"
      >
        <span className="inline-block rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1 text-xs font-medium text-zinc-400 mb-4">
          امکانات کلیدی
        </span>
        <h2 className="text-3xl sm:text-[38px] font-black text-white leading-tight">
          همه ابزارهای کار،{" "}
          <span className="bg-gradient-to-l from-gold-100 via-gold-300 to-gold-500 bg-clip-text text-transparent">
            همیشه کنار شما
          </span>
        </h2>
        <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-7">
          طراحی‌شده برای تیم‌هایی که به سرعت، نظم و امنیت اطلاعات سازمانی اهمیت می‌دهند.
        </p>
      </motion.div>

      {/* MOBILE: Auto-Scrolling Tab Bar + Swipeable Card + Arrow-Only Buttons */}
      <div className="md:hidden">
        <div
          ref={tabsContainerRef}
          className="flex gap-2 overflow-x-auto no-scrollbar pb-3 mb-4 -mx-1 px-1"
        >
          {features.map((item, idx) => {
            const Icon = item.icon;
            const active = idx === mobileIdx;
            return (
              <button
                key={item.title}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                onClick={() => setMobileIdx(idx)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "border-gold-400/55 bg-gold-400/15 text-gold-200"
                    : "border-white/[0.08] bg-[#0B0D13] text-zinc-400"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.short}</span>
              </button>
            );
          })}
        </div>

        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="spotlight-card overflow-hidden rounded-3xl p-4 text-right select-none"
        >
          <div className="relative mb-4 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#090B10]">
            <img
              src={`${imgBase}/${activeItem.file}`}
              alt={activeItem.title}
              className="h-52 w-full object-cover"
            />
            <span className="absolute top-2.5 left-2.5 rounded-full bg-black/65 px-2.5 py-0.5 text-[11px] font-bold tabular-nums text-white backdrop-blur-sm">
              {(mobileIdx + 1).toLocaleString("fa-IR")} / {features.length.toLocaleString("fa-IR")}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 mb-2.5">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-gold-400/25 bg-gold-400/10 text-gold-300">
                <ActiveIcon className="h-4 w-4" />
              </div>
              <h3 className="text-base font-bold text-white">{activeItem.title}</h3>
            </div>
            <span className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 text-[10.5px] text-zinc-400">
              {activeItem.badge}
            </span>
          </div>

          <p className="text-[13px] text-zinc-400 leading-7 min-h-[56px]">{activeItem.desc}</p>

          {/* Bottom Navigation Bar: Arrow-Only Prev / Dots / Arrow-Only Next */}
          <div className="mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3.5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="قبلی"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.1] bg-white/[0.04] text-zinc-200 active:scale-95 transition"
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-1.5">
              {features.map((f, idx) => (
                <button
                  key={f.title}
                  onClick={() => setMobileIdx(idx)}
                  aria-label={f.short}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === mobileIdx ? "w-5 bg-gold-400" : "w-1.5 bg-zinc-600/60"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="بعدی"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-l from-gold-400 to-gold-300 text-[#090A0D] shadow-gold-sm active:scale-95 transition"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* DESKTOP: Asymmetric Bento Grid */}
      <div className="hidden md:grid grid-cols-1 gap-5 lg:grid-cols-12">
        {features.map((item, idx) => {
          const Icon = item.icon;
          return (
            <SpotlightCard
              key={item.title}
              delay={idx * 0.05}
              className={`group overflow-hidden rounded-3xl p-5 sm:p-6 text-right flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1 ${item.span}`}
            >
              <div className="relative mb-5 overflow-hidden rounded-2xl border border-white/[0.07] bg-[#090B10]">
                <img
                  src={`${imgBase}/${item.file}`}
                  alt={item.title}
                  className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                    item.wide ? "h-56" : "h-48"
                  }`}
                />
              </div>

              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-gold-400/20 bg-gold-400/[0.09] text-gold-300 transition-colors group-hover:bg-gold-400/15">
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="text-base sm:text-[17px] font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <span className="rounded-md border border-white/[0.06] bg-white/[0.025] px-2.5 py-0.5 text-[11px] font-medium text-zinc-400">
                    {item.badge}
                  </span>
                </div>
                <p className="text-[13.5px] text-zinc-400 leading-7">{item.desc}</p>
              </div>
            </SpotlightCard>
          );
        })}
      </div>
    </section>
  );
}
