"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Phone, Copy, Check, Mail, Clock, Send } from "lucide-react";

const OFFICE_PHONE_DISPLAY = "021-12345678";
const OFFICE_PHONE_TEL = "02112345678";

export default function ContactModal({
  isOpen,
  onClose,
  subject,
}: {
  isOpen: boolean;
  onClose: () => void;
  subject?: string;
}) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(OFFICE_PHONE_DISPLAY);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
    setName("");
    setPhone("");
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl border border-gold-400/25 bg-[#0B0D13] p-6 sm:p-7 text-right shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
          >
            {/* Subtle top gold glow */}
            <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-40 w-72 rounded-full bg-gold-400/15 blur-3xl" />

            <div className="relative flex items-start justify-between gap-4 mb-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/25 bg-gold-400/10 px-3 py-0.5 text-[11px] font-semibold text-gold-300 mb-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-300" />
                  واحد فروش و مشاوره کیاشو
                </span>
                <h3 className="text-xl font-black text-white">تماس و هماهنگی جلسه</h3>
                {subject && (
                  <p className="mt-1 text-xs text-zinc-400">
                    موضوع انتخابی: <span className="text-gold-200 font-semibold">{subject}</span>
                  </p>
                )}
              </div>

              <button
                onClick={handleClose}
                aria-label="بستن"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-400 transition hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Direct Office Phone Box */}
            <div className="relative rounded-2xl border border-gold-400/25 bg-gradient-to-l from-gold-400/[0.09] to-transparent p-4 mb-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gold-400 text-[#090A0D] shadow-gold-sm">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] text-zinc-400">شماره تماس مستقیم دفتر مرکزی</p>
                    <p
                      dir="ltr"
                      className="text-lg sm:text-xl font-black tracking-wide tabular-nums text-white"
                    >
                      {OFFICE_PHONE_DISPLAY}
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleCopy}
                  title="کپی شماره"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-zinc-300 transition hover:border-gold-400/40 hover:text-gold-200"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <a
                  href={`tel:${OFFICE_PHONE_TEL}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-gold-400 to-gold-300 py-2.5 text-xs sm:text-sm font-bold text-[#090A0D] shadow-gold-sm transition hover:brightness-105"
                >
                  <Phone className="h-4 w-4" />
                  <span>برقراری تماس مستقیم</span>
                </a>
              </div>
            </div>

            {/* Working Hours & Email */}
            <div className="grid grid-cols-2 gap-2.5 mb-5 text-[11.5px] text-zinc-400">
              <div className="flex items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5">
                <Clock className="h-3.5 w-3.5 text-gold-400/80 shrink-0" />
                <span>شنبه تا چهارشنبه ۹ تا ۱۸</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5">
                <Mail className="h-3.5 w-3.5 text-gold-400/80 shrink-0" />
                <span dir="ltr" className="truncate">
                  info@kiasho.ir
                </span>
              </div>
            </div>

            {/* Quick Callback Form */}
            <div className="border-t border-white/[0.07] pt-4">
              <p className="text-xs font-semibold text-zinc-300 mb-3">
                یا شماره خود را بگذارید تا کارشناسان کیاشو با شما تماس بگیرند:
              </p>

              {submitted ? (
                <div className="flex items-center gap-2.5 rounded-xl border border-emerald-400/25 bg-emerald-400/[0.08] p-3.5 text-xs text-emerald-300">
                  <Check className="h-4 w-4 shrink-0" />
                  <span>درخواست شما ثبت شد. در کمتر از ۳۰ دقیقه کاری با شما تماس می‌گیریم.</span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-2.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="نام و نام خانوادگی"
                      className="rounded-xl border border-white/[0.09] bg-[#06070A] px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:border-gold-400/45 focus:outline-none"
                    />
                    <input
                      type="tel"
                      required
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0912..."
                      className="rounded-xl border border-white/[0.09] bg-[#06070A] px-3.5 py-2.5 text-xs text-white text-left placeholder:text-zinc-500 focus:border-gold-400/45 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.04] py-2.5 text-xs font-semibold text-white transition hover:border-gold-400/45 hover:text-gold-200"
                  >
                    <Send className="h-3.5 w-3.5 -rotate-90" />
                    <span>ثبت درخواست تماس</span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
