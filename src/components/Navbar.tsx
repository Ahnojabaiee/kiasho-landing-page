"use client";

import Link from "next/link";
import { ArrowLeft, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import KiashoLogo from "./KiashoLogo";
import { useContact } from "./ContactContext";

const navLinks = [
  { label: "خانه", href: "#hero" },
  { label: "جریان کار", href: "#timeline" },
  { label: "امکانات", href: "#features" },
  { label: "یکپارچگی‌ها", href: "#integrations" },
  { label: "پلن‌ها", href: "#pricing" },
  { label: "سوالات متداول", href: "#faq" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openContact } = useContact();
  const { scrollYProgress } = useScroll();
  const topProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled || open
          ? "border-b border-white/[0.08] bg-[#07090E]/95 md:bg-[#06070A]/84 md:backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="#hero" className="flex items-center gap-2.5 group">
          <KiashoLogo className="h-8 w-8 transition-transform duration-300 group-hover:scale-105" />
          <span className="text-lg font-extrabold tracking-tight text-white">کیاشو</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 lg:gap-7 text-[13.5px] font-medium text-zinc-400">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="py-1 transition-colors duration-200 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => openContact("تماس و مشاوره")}
            className="px-3 py-2 text-[13px] font-medium text-zinc-400 transition hover:text-white"
          >
            تماس با ما
          </button>
          <button
            onClick={() => openContact("رزرو دمو و شروع همکاری")}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-l from-gold-400 to-gold-300 px-5 py-2 text-[13px] font-bold text-[#090A0D] shadow-gold-sm transition hover:brightness-105 active:scale-[0.98]"
          >
            <span>درخواست دمو</span>
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
        </div>

        <button
          onClick={() => setOpen((prev) => !prev)}
          className="md:hidden rounded-xl border border-white/10 bg-white/[0.04] p-2 text-zinc-200 active:scale-95 transition-transform"
          aria-label="منو"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Ultra-fine bottom scroll progress line */}
      <div className="relative h-[1.5px] w-full bg-white/[0.03]">
        <motion.div
          style={{ scaleX: topProgress, transformOrigin: "100% 50%" }}
          className="h-full w-full bg-gradient-to-l from-gold-200 via-gold-400 to-gold-500/80"
        />
      </div>

      {/* Lightweight, instant GPU-composited mobile dropdown (zero layout thrashing) */}
      <div
        className={`md:hidden fixed inset-x-0 top-[73.5px] z-40 transition-all duration-150 ease-out origin-top ${
          open
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <div className="border-b border-white/[0.08] bg-[#080A10] px-4 pb-5 pt-3 shadow-[0_24px_50px_rgba(0,0,0,0.85)]">
          <div className="flex flex-col gap-1 text-sm text-zinc-300">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 transition-colors active:bg-white/[0.08] hover:bg-white/[0.05] hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <button
              onClick={() => {
                setOpen(false);
                openContact("درخواست دمو و مشاوره");
              }}
              className="mt-2.5 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-l from-gold-400 to-gold-300 px-5 py-3 text-sm font-bold text-[#090A0D]"
            >
              <span>درخواست دمو</span>
              <ArrowLeft className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
