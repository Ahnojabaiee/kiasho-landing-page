"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { CalendarDays, MessageCircle, CheckSquare, Phone } from "lucide-react";
import { useTheme, type ThemeAccent } from "./ThemeContext";

const steps = [
  {
    id: 1,
    number: "۰۱",
    tag: "شروع شفاف",
    title: "برنامه‌ریزی پروژه",
    description:
      "نقشه راه، اسپرینت‌ها و زمان‌بندی تحویل را در یک نمای منظم بچینید تا هر عضو تیم دقیقاً بداند اولویت امروز چیست.",
    icon: CalendarDays,
    threshold: 0.14,
  },
  {
    id: 2,
    number: "۰۲",
    tag: "هماهنگی لحظه‌ای",
    title: "گفتگوی ساختارمند",
    description:
      "کانال‌های موضوعی و پاسخ‌های رشته‌ای جایگزین شلوغی پیام‌رسان‌های عمومی می‌شوند و هیچ تصمیمی در گفتگوها گم نمی‌شود.",
    icon: MessageCircle,
    threshold: 0.42,
  },
  {
    id: 3,
    number: "۰۳",
    tag: "اجرای دقیق",
    title: "مدیریت و پیگیری تسک‌ها",
    description:
      "هر پیام می‌تواند با یک کلیک به تسک تبدیل شود؛ با مسئول مشخص، ددلاین شفاف و گزارش خودکار پیشرفت.",
    icon: CheckSquare,
    threshold: 0.69,
  },
  {
    id: 4,
    number: "۰۴",
    tag: "ارتباط مستقیم",
    title: "تماس صوتی و تصویری",
    description:
      "بدون نیاز به لینک و ابزار جانبی، مستقیماً از دل پروژه وارد جلسه باکیفیت شوید و صفحه خود را به اشتراک بگذارید.",
    icon: Phone,
    threshold: 0.92,
  },
];

const SILK_PATH =
  "M 340 30 C 340 215, 115 265, 115 470 C 115 675, 345 725, 345 930 C 345 1135, 115 1185, 115 1390 C 115 1510, 230 1565, 230 1630";

const SILK_ECHO =
  "M 354 30 C 354 222, 129 272, 129 470 C 129 668, 359 718, 359 930 C 359 1142, 129 1192, 129 1390 C 129 1502, 244 1558, 244 1630";

const ACCENT_HEX: Record<ThemeAccent, { c1: string; c2: string; c3: string; c4: string; rgba: string }> = {
  gold: { c1: "#FBF3DC", c2: "#E6C167", c3: "#D9A83E", c4: "#B88622", rgba: "217,168,62" },
  blue: { c1: "#DBEAFE", c2: "#60A5FA", c3: "#2563EB", c4: "#1D4ED8", rgba: "37,99,235" },
  emerald: { c1: "#D1FAE5", c2: "#34D399", c3: "#10B981", c4: "#059669", rgba: "16,185,129" },
  red: { c1: "#FEE2E2", c2: "#F87171", c3: "#EF4444", c4: "#DC2626", rgba: "239,68,68" },
};

export default function ScrollTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { accent } = useTheme();
  const pal = ACCENT_HEX[accent];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 70%", "end 62%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 125,
    damping: 26,
    restDelta: 0.0005,
  });

  const jupiterParallax = useTransform(scrollYProgress, [0, 1], [-40, 80]);
  const saturnParallax = useTransform(scrollYProgress, [0, 1], [50, -70]);

  return (
    <section
      id="timeline"
      ref={containerRef}
      className="relative py-28 lg:py-40 overflow-x-clip"
    >
      <motion.img
        src={`/images/themes/${accent}/jupiter.png`}
        alt=""
        style={{ y: jupiterParallax }}
        className="pointer-events-none select-none hidden lg:block absolute -left-36 top-1/4 w-[280px] opacity-[0.42]"
      />
      <motion.img
        src={`/images/themes/${accent}/saturn.png`}
        alt=""
        style={{ y: saturnParallax }}
        className="pointer-events-none select-none hidden lg:block absolute -right-40 bottom-12 w-[400px] opacity-[0.55] [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_98%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-40 text-right lg:pb-16">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/20 bg-gold-400/[0.07] px-3.5 py-1 text-xs font-semibold text-gold-300 mb-5">
                <span className="h-1.5 w-1.5 rounded-full bg-gold-300" />
                جریان کار یکپارچه
              </span>

              <h2 className="text-3xl sm:text-[38px] font-black text-white leading-[1.32]">
                یک روز کاری{" "}
                <span className="bg-gradient-to-l from-gold-100 via-gold-300 to-gold-500 bg-clip-text text-transparent">
                  روی یک مسیر روشن
                </span>
              </h2>

              <p className="mt-5 text-sm sm:text-[15.5px] text-zinc-400 leading-8">
                با کیاشو، تمام مراحل کار تیمی از برنامه‌ریزی اولیه تا گفتگو،
                اجرا و تماس‌های هماهنگی در یک مسیر منظم و بدون اصطکاک کنار هم
                قرار می‌گیرند.
              </p>
            </motion.div>
          </div>

          <div className="relative lg:col-span-8">
            <div className="pointer-events-none hidden md:block absolute inset-0">
              <svg
                viewBox="0 0 460 1660"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="mx-auto h-full w-full max-w-[460px] overflow-visible"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="silkGoldGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={pal.c1} />
                    <stop offset="32%" stopColor={pal.c2} />
                    <stop offset="72%" stopColor={pal.c3} />
                    <stop offset="100%" stopColor={pal.c4} />
                  </linearGradient>

                  <linearGradient id="silkFadeMaskGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="white" stopOpacity="0.08" />
                    <stop offset="5%" stopColor="white" stopOpacity="1" />
                    <stop offset="92%" stopColor="white" stopOpacity="1" />
                    <stop offset="100%" stopColor="white" stopOpacity="0" />
                  </linearGradient>

                  <mask id="silkFadeMask">
                    <rect x="-40" y="0" width="540" height="1660" fill="url(#silkFadeMaskGrad)" />
                  </mask>

                  <filter id="softSilkGlow" x="-30%" y="-10%" width="160%" height="120%">
                    <feGaussianBlur stdDeviation="8" result="blur" />
                  </filter>
                </defs>

                <g mask="url(#silkFadeMask)">
                  <path
                    d={SILK_ECHO}
                    stroke={`rgba(${pal.rgba}, 0.08)`}
                    strokeWidth="1"
                    strokeLinecap="round"
                  />
                  <motion.path
                    d={SILK_ECHO}
                    stroke={`rgba(${pal.rgba}, 0.28)`}
                    strokeWidth="1"
                    strokeLinecap="round"
                    style={{ pathLength: smoothProgress }}
                  />

                  <path
                    d={SILK_PATH}
                    stroke={`rgba(${pal.rgba}, 0.14)`}
                    strokeWidth="3"
                    strokeLinecap="round"
                  />

                  <motion.path
                    d={SILK_PATH}
                    stroke="url(#silkGoldGrad)"
                    strokeWidth="14"
                    strokeLinecap="round"
                    filter="url(#softSilkGlow)"
                    style={{ pathLength: smoothProgress, opacity: 0.36 }}
                  />

                  <motion.path
                    d={SILK_PATH}
                    stroke="url(#silkGoldGrad)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    style={{ pathLength: smoothProgress }}
                  />

                  <motion.path
                    d={SILK_PATH}
                    stroke={pal.c1}
                    strokeWidth="1"
                    strokeLinecap="round"
                    style={{ pathLength: smoothProgress, opacity: 0.85 }}
                  />
                </g>
              </svg>
            </div>

            <div className="pointer-events-none md:hidden absolute top-8 bottom-8 right-4 w-[2px] rounded-full bg-gold-400/15">
              <motion.div
                style={{ scaleY: smoothProgress, transformOrigin: "50% 0%" }}
                className="h-full w-full rounded-full bg-gradient-to-b from-gold-200 via-gold-400 to-gold-500"
              />
            </div>

            <div className="relative z-10 flex flex-col gap-24 sm:gap-32 md:gap-48 py-10 md:py-20">
              {steps.map((step, index) => (
                <TimelineCard
                  key={step.id}
                  step={step}
                  index={index}
                  progress={smoothProgress}
                  accentRgba={pal.rgba}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineCard({
  step,
  index,
  progress,
  accentRgba,
}: {
  step: (typeof steps)[number];
  index: number;
  progress: MotionValue<number>;
  accentRgba: string;
}) {
  const Icon = step.icon;
  const isEven = index % 2 === 1;

  const borderColor = useTransform(
    progress,
    [step.threshold - 0.14, step.threshold],
    ["rgba(255,255,255,0.075)", `rgba(${accentRgba},0.52)`]
  );

  const cardOpacity = useTransform(
    progress,
    [step.threshold - 0.18, step.threshold],
    [0.54, 1]
  );

  const cardY = useTransform(
    progress,
    [step.threshold - 0.18, step.threshold],
    [16, 0]
  );

  const nodeBg = useTransform(
    progress,
    [step.threshold - 0.12, step.threshold],
    ["rgba(18, 21, 30, 1)", `rgba(${accentRgba}, 1)`]
  );

  const nodeGlow = useTransform(
    progress,
    [step.threshold - 0.12, step.threshold],
    [`0 0 0px rgba(${accentRgba},0)`, `0 0 20px rgba(${accentRgba},0.65)`]
  );

  return (
    <div
      className={`relative flex items-center pr-10 md:pr-0 ${
        isEven ? "md:justify-end" : "md:justify-start"
      }`}
    >
      <motion.span
        style={{ backgroundColor: nodeBg, boxShadow: nodeGlow }}
        className="md:hidden absolute right-[10px] top-7 h-3.5 w-3.5 rounded-full border-2 border-[#06070A]"
      />

      <motion.div
        style={{ borderColor, opacity: cardOpacity, y: cardY }}
        className="spotlight-card relative w-full md:max-w-[400px] rounded-2xl border p-6 sm:p-7"
      >
        <div className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-l from-transparent via-gold-300/35 to-transparent" />

        <motion.span
          style={{ backgroundColor: nodeBg, boxShadow: nodeGlow }}
          className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full border-2 border-[#06070A] ${
            isEven ? "-right-[7px]" : "-left-[7px]"
          }`}
        />

        <div className="flex items-start gap-4 text-right">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold-400/25 bg-gold-400/[0.09] text-gold-300">
            <Icon className="h-5 w-5" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-medium text-gold-300/80">{step.tag}</span>
              <span className="text-xs font-bold tabular-nums text-zinc-500">{step.number}</span>
            </div>
            <h3 className="mt-1.5 text-base sm:text-[18px] font-bold text-white">{step.title}</h3>
            <p className="mt-2.5 text-xs sm:text-[14px] text-zinc-400 leading-7">
              {step.description}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
