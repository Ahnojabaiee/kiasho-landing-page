"use client";

import { motion } from "framer-motion";
import {
  GitBranch,
  Figma,
  Calendar,
  Webhook,
  ShieldCheck,
  Database,
  ArrowUpLeft,
} from "lucide-react";
import SpotlightCard from "./SpotlightCard";
import { useContact } from "./ContactContext";
import { useTheme } from "./ThemeContext";

const tools = [
  {
    name: "GitHub و GitLab",
    category: "توسعه نرم‌افزار",
    desc: "نمایش خودکار Pull Requestها، وضعیت بیلد و اتصال مستقیم کامیت‌ها به تسک‌های پروژه.",
    icon: GitBranch,
    status: "متصل",
    file: "git.png",
  },
  {
    name: "Figma",
    category: "طراحی محصول",
    desc: "پیش‌نمایش زنده فایل‌های طراحی داخل کانال‌ها و دریافت اعلان کامنت‌های جدید تیم طراحی.",
    icon: Figma,
    status: "متصل",
    file: "figma.png",
  },
  {
    name: "Google Calendar",
    category: "زمان‌بندی",
    desc: "همگام‌سازی دوطرفه جلسات و نمایش خودکار وضعیت «در جلسه» کنار نام اعضای تیم.",
    icon: Calendar,
    status: "دوطرفه",
    file: "gcal.png",
  },
  {
    name: "Webhooks و API",
    category: "اتوماسیون اختصاصی",
    desc: "اتصال به CRM، سیستم‌های مالی و سرویس‌های داخلی سازمان با مستندات کامل توسعه‌دهندگان.",
    icon: Webhook,
    status: "API آماده",
    file: "api.png",
  },
  {
    name: "احراز هویت SSO",
    category: "امنیت سازمانی",
    desc: "ورود یکپارچه با حساب سازمانی، تایید دومرحله‌ای و مدیریت متمرکز نشست‌های فعال.",
    icon: ShieldCheck,
    status: "سازمانی",
    file: "sso.png",
  },
  {
    name: "انتقال از Jira و Trello",
    category: "مهاجرت سریع",
    desc: "وارد کردن تمام بردها، تسک‌ها و تاریخچه پروژه‌های قبلی شما در کمتر از ۵ دقیقه.",
    icon: Database,
    status: "۱ کلیکی",
    file: "migration.png",
  },
];

export default function Integrations() {
  const { openContact } = useContact();
  const { accent } = useTheme();
  const imgBase = `/images/themes/${accent}/integrations`;

  return (
    <section id="integrations" className="relative mx-auto max-w-6xl px-4 sm:px-6 py-24">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-14 text-right">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1 text-xs font-medium text-zinc-400 mb-4">
            یکپارچگی و اکوسیستم
          </span>
          <h2 className="text-3xl sm:text-[38px] font-black text-white leading-tight">
            هماهنگ با ابزارهایی که{" "}
            <span className="bg-gradient-to-l from-gold-100 via-gold-300 to-gold-500 bg-clip-text text-transparent">
              هر روز استفاده می‌کنید
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-7">
            نیازی نیست جریان کار تیم فنی یا طراحی را عوض کنید؛ کیاشو به ابزارهای فعلی شما متصل می‌شود و همه رویدادها را یکجا متمرکز می‌کند.
          </p>
        </motion.div>

        <motion.button
          onClick={() => openContact("مشاوره فنی API و یکپارچگی‌ها")}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-1.5 self-start lg:self-end text-xs sm:text-sm font-semibold text-gold-300 hover:text-gold-200 transition"
        >
          <span>درخواست مشاوره اتصال و API</span>
          <ArrowUpLeft className="h-4 w-4" />
        </motion.button>
      </div>

      {/* MOBILE (1 compact wide card per row) + DESKTOP (2 horizontal cards per row) */}
      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 md:gap-5">
        {tools.map((tool, idx) => {
          const Icon = tool.icon;
          return (
            <SpotlightCard
              key={tool.name}
              delay={idx * 0.04}
              className="group overflow-hidden rounded-2xl p-3.5 sm:p-4 md:p-5 text-right transition-transform duration-300 md:hover:-translate-y-1"
            >
              <div className="flex flex-row items-center sm:items-stretch gap-3.5 sm:gap-5">
                {/* Compact Horizontal Thumbnail */}
                <div className="relative w-24 h-24 sm:w-36 sm:h-auto md:w-44 shrink-0 overflow-hidden rounded-xl border border-white/[0.07] bg-[#090B10]">
                  <img
                    src={`${imgBase}/${tool.file}`}
                    alt={tool.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>

                {/* Details + Description */}
                <div className="flex flex-1 flex-col justify-center min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1.5 md:mb-2.5">
                    <span className="inline-flex items-center gap-1 text-[10.5px] md:text-[11px] font-medium text-zinc-500 truncate">
                      <Icon className="h-3 w-3 md:h-3.5 md:w-3.5 text-gold-300 shrink-0" />
                      <span className="truncate">{tool.category}</span>
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.025] px-2 py-0.5 text-[10px] md:text-[10.5px] font-medium text-zinc-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
                      {tool.status}
                    </span>
                  </div>

                  <h3 className="text-[14px] md:text-base font-bold text-white leading-snug">
                    {tool.name}
                  </h3>
                  <p className="mt-1 md:mt-2 text-[12px] md:text-[13px] text-zinc-400 leading-5 md:leading-7 line-clamp-2 md:line-clamp-none">
                    {tool.desc}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          );
        })}
      </div>
    </section>
  );
}
