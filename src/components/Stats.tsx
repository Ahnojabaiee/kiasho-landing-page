"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Zap, Headphones, Server } from "lucide-react";

const trustPillars = [
  {
    icon: Zap,
    title: "راه‌اندازی سریع",
    desc: "استقرار فضای کاری اختصاصی تیم در کمتر از یک روز کاری",
  },
  {
    icon: ShieldCheck,
    title: "امنیت و رمزنگاری",
    desc: "حفاظت از مکالمات و فایل‌ها با بکاپ خودکار روزانه",
  },
  {
    icon: Headphones,
    title: "پشتیبانی واقعی و متعهد",
    desc: "همراهی مستقیم تیم فنی از آنبوردینگ تا استفاده روزمره",
  },
  {
    icon: Server,
    title: "معماری بومی و پایدار",
    desc: "دسترسی پایدار و امکان استقرار روی سرور اختصاصی سازمان",
  },
];

export default function Stats() {
  return (
    <section className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="rounded-2xl border border-white/[0.08] bg-[#0B0D12]/90"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x sm:divide-x-reverse divide-white/[0.06]">
          {trustPillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3.5 px-5 py-6 text-right transition-colors hover:bg-white/[0.015]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold-400/20 bg-gold-400/[0.08] text-gold-300">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">{item.title}</h3>
                  <p className="mt-1 text-xs text-zinc-400 leading-6">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
