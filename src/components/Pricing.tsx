"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Check, Rocket, Layers, Crown, PhoneCall, ChevronLeft, ChevronRight } from "lucide-react";
import { useContact } from "./ContactContext";

const plans = [
  {
    name: "پلن پایه",
    audience: "تیم‌های تا ۱۵ نفر",
    description:
      "مناسب استارتاپ‌ها و تیم‌های کوچک برای یکپارچه‌سازی گفتگو، تسک‌ها و تقویم جلسات روزانه.",
    icon: Rocket,
    featured: false,
    cta: "تماس برای استعلام و رزرو",
    features: [
      "گفتگوی تیمی و کانال‌های موضوعی",
      "مدیریت پروژه و پیگیری تسک‌ها",
      "تقویم تیمی و یادآور جلسات",
      "فضای ذخیره‌سازی امن با بکاپ روزانه",
      "پشتیبانی آنلاین در ساعات کاری",
    ],
  },
  {
    name: "پلن حرفه‌ای",
    audience: "شرکت‌های ۱۵ تا ۱۰۰ نفر",
    description:
      "مناسب شرکت‌های در حال رشد با چند واحد فعال که به تماس تصویری، گزارش‌گیری و اتصال ابزارها نیاز دارند.",
    icon: Layers,
    featured: true,
    badge: "پیشنهاد برای شرکت‌ها",
    cta: "رزرو جلسه دمو و استعلام",
    features: [
      "تمامی امکانات پلن پایه بدون محدودیت پروژه",
      "تماس صوتی و تصویری با اشتراک‌گذاری صفحه",
      "اتصال به GitHub، GitLab و Figma",
      "گزارش‌گیری عملکرد و مدیریت نقش‌ها",
      "پشتیبانی اولویت‌دار و جلسه آنبوردینگ تیم",
    ],
  },
  {
    name: "پلن سازمانی",
    audience: "سازمان‌های بالای ۱۰۰ نفر",
    description:
      "مناسب سازمان‌ها و هلدینگ‌ها با نیاز به استقرار اختصاصی، امنیت سفارشی و پشتیبانی متمرکز.",
    icon: Crown,
    featured: false,
    cta: "تماس با واحد فروش سازمانی",
    features: [
      "استقرار روی سرور اختصاصی سازمان (On-Premise)",
      "دامنه، لوگو و هویت بصری اختصاصی",
      "احراز هویت سازمانی SSO و سطوح دسترسی پیشرفته",
      "تضمین پایداری و نگهداری دوره‌ای",
      "کارشناس اختصاصی پشتیبانی فنی",
    ],
  },
];

export default function Pricing() {
  const { openContact } = useContact();
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const handleScroll = () => {
    const el = sliderRef.current;
    if (!el) return;
    const cardWidth = el.clientWidth * 0.86;
    const idx = Math.round(Math.abs(el.scrollLeft) / cardWidth);
    setActiveSlide(Math.min(plans.length - 1, Math.max(0, idx)));
  };

  const scrollToSlide = (idx: number) => {
    const el = sliderRef.current;
    if (!el) return;
    const clamped = Math.min(plans.length - 1, Math.max(0, idx));
    const cardWidth = el.clientWidth * 0.86;
    el.scrollTo({ left: -clamped * cardWidth, behavior: "smooth" });
    setActiveSlide(clamped);
  };

  return (
    <section id="pricing" className="relative mx-auto max-w-6xl px-4 sm:px-6 py-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-14 text-center md:text-right">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1 text-xs font-medium text-zinc-400 mb-3">
            ساختارهای همکاری
          </span>
          <h2 className="text-3xl sm:text-[38px] font-black text-white">
            پلن مناسب سازمان شما
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-zinc-400 leading-7">
            تعرفه هر سازمان متناسب با تعداد اعضا و زیرساخت مورد نیاز محاسبه می‌شود. برای دریافت مشاوره، استعلام قیمت و رزرو جلسه دمو با ما تماس بگیرید.
          </p>
        </div>

        <button
          onClick={() => openContact("مشاوره انتخاب پلن مناسب")}
          className="mx-auto md:mx-0 inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/[0.08] px-5 py-2.5 text-xs sm:text-sm font-semibold text-gold-200 transition hover:bg-gold-400/15"
        >
          <PhoneCall className="h-4 w-4 text-gold-300" />
          <span>نیاز به راهنمایی دارید؟ تماس بگیرید</span>
        </button>
      </div>

      {/* MOBILE: Smooth Horizontal Swipe Slider */}
      <div className="md:hidden">
        <div
          ref={sliderRef}
          onScroll={handleScroll}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4 pt-4 -mx-4 px-4"
        >
          {plans.map((plan) => {
            const Icon = plan.icon;
            return (
              <div
                key={plan.name}
                className={`relative flex w-[86%] shrink-0 snap-center flex-col rounded-3xl p-6 text-right ${
                  plan.featured ? "glass-card-gold" : "spotlight-card"
                }`}
              >
                {plan.badge && (
                  <span className="absolute -top-3 right-5 rounded-full border border-gold-300/40 bg-[#0F121A] px-3 py-0.5 text-[10.5px] font-bold text-gold-200">
                    {plan.badge}
                  </span>
                )}

                <div className="flex items-center gap-3 mb-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                      plan.featured
                        ? "border-gold-400/35 bg-gold-400/15 text-gold-300"
                        : "border-white/[0.08] bg-white/[0.03] text-zinc-300"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">{plan.name}</h3>
                    <p className="text-[11.5px] text-gold-300/85 font-medium">{plan.audience}</p>
                  </div>
                </div>

                <p className="text-xs text-zinc-400 leading-6 border-b border-white/[0.06] pb-4 mb-4">
                  {plan.description}
                </p>

                <ul className="space-y-2.5 mb-6 flex-1">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-[13px] text-zinc-300 leading-6"
                    >
                      <Check className="h-4 w-4 shrink-0 mt-1 text-gold-400" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => openContact(`استعلام و رزرو ${plan.name}`)}
                  className={`w-full inline-flex items-center justify-center gap-2 rounded-xl py-3 text-xs font-bold transition active:scale-[0.98] ${
                    plan.featured
                      ? "bg-gradient-to-l from-gold-400 to-gold-300 text-[#090A0D] shadow-gold-sm"
                      : "border border-white/[0.12] bg-white/[0.04] text-white"
                  }`}
                >
                  <PhoneCall className="h-3.5 w-3.5" />
                  <span>{plan.cta}</span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Mobile Slider Controls & Dots */}
        <div className="mt-3 flex items-center justify-center gap-4">
          <button
            onClick={() => scrollToSlide(activeSlide - 1)}
            disabled={activeSlide === 0}
            aria-label="پلن قبلی"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 disabled:opacity-30"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-1.5">
            {plans.map((p, idx) => (
              <button
                key={p.name}
                onClick={() => scrollToSlide(idx)}
                aria-label={p.name}
                className={`h-1.5 rounded-full transition-all ${
                  activeSlide === idx ? "w-6 bg-gold-400" : "w-1.5 bg-zinc-700"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => scrollToSlide(activeSlide + 1)}
            disabled={activeSlide === plans.length - 1}
            aria-label="پلن بعدی"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-300 disabled:opacity-30"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* DESKTOP: 3-Column Grid */}
      <div className="hidden md:grid grid-cols-3 gap-6 items-stretch">
        {plans.map((plan, idx) => {
          const Icon = plan.icon;
          return (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.48, delay: idx * 0.08 }}
              className={`relative flex flex-col rounded-3xl p-7 text-right transition-transform duration-300 hover:-translate-y-1 ${
                plan.featured ? "glass-card-gold" : "spotlight-card"
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3 right-6 rounded-full border border-gold-300/40 bg-[#0F121A] px-3.5 py-1 text-[11px] font-bold text-gold-200">
                  {plan.badge}
                </span>
              )}

              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                    plan.featured
                      ? "border-gold-400/35 bg-gold-400/15 text-gold-300"
                      : "border-white/[0.08] bg-white/[0.03] text-zinc-300"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                  <p className="text-[11.5px] text-gold-300/85 font-medium">{plan.audience}</p>
                </div>
              </div>

              <p className="text-xs text-zinc-400 leading-6 border-b border-white/[0.06] pb-5 mb-5">
                {plan.description}
              </p>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-[13.5px] text-zinc-300 leading-6"
                  >
                    <Check className="h-4 w-4 shrink-0 mt-1 text-gold-400" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => openContact(`استعلام و رزرو ${plan.name}`)}
                className={`w-full inline-flex items-center justify-center gap-2 rounded-xl py-3.5 text-sm font-bold transition active:scale-[0.99] ${
                  plan.featured
                    ? "bg-gradient-to-l from-gold-400 to-gold-300 text-[#090A0D] shadow-gold-sm hover:brightness-105"
                    : "border border-white/[0.12] bg-white/[0.03] text-white hover:border-gold-400/45 hover:text-gold-200"
                }`}
              >
                <PhoneCall className="h-4 w-4" />
                <span>{plan.cta}</span>
              </button>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
