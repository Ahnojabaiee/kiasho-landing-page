"use client";

import { motion } from "framer-motion";
import { PhoneCall } from "lucide-react";
import { useContact } from "./ContactContext";

export default function CtaBanner() {
  const { openContact } = useContact();

  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.55 }}
        className="relative overflow-hidden rounded-3xl border border-gold-400/20 bg-gradient-to-l from-[#0F1219] via-[#0B0E14] to-gold-600/20 px-6 py-10 sm:px-12 sm:py-12"
      >
        <div className="pointer-events-none absolute -left-24 top-1/2 -translate-y-1/2 h-64 w-64 rounded-full bg-gold-400/12 blur-[80px]" />

        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between text-right">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              آماده‌اید نظم تازه‌ای به کار تیمی بدهید؟
            </h2>
            <p className="mt-2.5 text-sm sm:text-[15px] text-zinc-400">
              همین امروز برای دریافت مشاوره رایگان و رزرو جلسه دمو اختصاصی کیاشو با ما تماس بگیرید.
            </p>
          </div>

          <button
            onClick={() => openContact("رزرو جلسه دمو اختصاصی")}
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-l from-gold-400 to-gold-300 px-7 py-3.5 text-sm font-bold text-[#090A0D] shadow-gold transition hover:brightness-105 active:scale-[0.98]"
          >
            <PhoneCall className="h-4 w-4" />
            <span>تماس و رزرو دمو</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
