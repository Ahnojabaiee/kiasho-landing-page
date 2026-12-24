"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import {
  ArrowLeft,
  PlayCircle,
  Send,
  MessageSquare,
  Calendar,
  Settings,
  CheckSquare,
  Phone,
  FolderKanban,
  Video,
  Check,
  Search,
  Hash,
} from "lucide-react";
import { useContact } from "./ContactContext";
import { useTheme } from "./ThemeContext";

const tabs = [
  { id: "chat", label: "گفتگو", icon: MessageSquare },
  { id: "tasks", label: "تسک‌ها", icon: CheckSquare },
  { id: "calendar", label: "تقویم", icon: Calendar },
  { id: "calls", label: "تماس", icon: Video },
] as const;

const initialTasks = [
  { id: 1, title: "نهایی‌سازی طراحی صفحه فرود کیاشو", tag: "طراحی", assignee: "سارا", done: true },
  { id: 2, title: "بهینه‌سازی سرعت بارگذاری پنل تحت وب", tag: "فنی", assignee: "امیر", done: true },
  { id: 3, title: "اتصال تقویم جلسات به اعلان‌های تیمی", tag: "محصول", assignee: "نیما", done: false },
  { id: 4, title: "بازبینی سطح دسترسی مدیران پروژه", tag: "امنیت", assignee: "مهسا", done: false },
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { openContact } = useContact();
  const { accent } = useTheme();
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]["id"]>("chat");
  const [draft, setDraft] = useState("");
  const [tasks, setTasks] = useState(initialTasks);
  const [messages, setMessages] = useState([
    {
      id: 1,
      from: "other",
      sender: "سارا محمدی",
      time: "۱۰:۱۴",
      text: "سلام، نسخه نهایی پروژه روی سرور تست مستقر شد؟",
    },
    {
      id: 2,
      from: "me",
      sender: "شما",
      time: "۱۰:۱۵",
      text: "بله، همین الان لینک پیش‌نمایش و گزارش تست عملکرد رو در کانال پروژه گذاشتم.",
    },
    {
      id: 3,
      from: "other",
      sender: "امیر کریمی",
      time: "۱۰:۱۶",
      text: "عالی بود. جلسه مرور نهایی ساعت ۱۶ روی تقویم تیم ثبت شده.",
    },
  ]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const tabletY = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const saturnY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const jupiterY = useTransform(scrollYProgress, [0, 1], [0, 58]);
  const moonY = useTransform(scrollYProgress, [0, 1], [0, -44]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), from: "me", sender: "شما", time: "الان", text: draft.trim() },
    ]);
    setDraft("");
  };

  const toggleTask = (id: number) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  return (
    <section
      id="hero"
      ref={ref}
      className="relative overflow-x-clip pt-12 pb-20 lg:pt-20 lg:pb-28"
    >
      {/* Restrained atmospheric top glow & architectural dot matrix */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[480px] w-[960px] rounded-full bg-[radial-gradient(ellipse_at_center,rgb(var(--accent-400)/0.14)_0%,rgb(var(--accent-600)/0.04)_52%,transparent_75%)] blur-[56px]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 dot-matrix [mask-image:radial-gradient(ellipse_at_right,black_5%,transparent_72%)] opacity-35" />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 dot-matrix [mask-image:radial-gradient(ellipse_at_left,black_5%,transparent_72%)] opacity-35" />

      {/* Natural Photorealistic Planets with subtle orbital drift + scroll parallax */}
      <motion.div
        style={{ y: saturnY }}
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none select-none absolute -right-32 sm:-right-24 lg:-right-20 top-4 w-[310px] sm:w-[440px] lg:w-[530px]"
      >
        <img
          src={`/images/themes/${accent}/saturn.png`}
          alt=""
          className="w-full h-auto opacity-[0.86] [mask-image:radial-gradient(ellipse_at_center,black_62%,transparent_98%)]"
        />
      </motion.div>

      <motion.div
        style={{ y: jupiterY }}
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none select-none hidden sm:block absolute -left-28 lg:-left-24 top-48 w-[220px] lg:w-[290px]"
      >
        <img src={`/images/themes/${accent}/jupiter.png`} alt="" className="w-full h-auto opacity-[0.74]" />
      </motion.div>

      <motion.div
        style={{ y: moonY }}
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none select-none hidden lg:block absolute left-[13%] bottom-36 w-[62px]"
      >
        <img src={`/images/themes/${accent}/moon.png`} alt="" className="w-full h-auto opacity-[0.68]" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mx-auto mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/[0.09] bg-white/[0.03] px-4 py-1.5 text-xs font-medium text-zinc-300 backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-gold-300" />
          <span>پلتفرم یکپارچه مدیریت تیم و پروژه‌های سازمانی</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06 }}
          className="mx-auto max-w-4xl text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-[62px] leading-[1.18]"
        >
          دفتر کار تیم شما{" "}
          <span className="bg-gradient-to-l from-gold-100 via-gold-300 to-gold-500 bg-clip-text text-transparent">
            در یک پنجره
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14 }}
          className="mx-auto mt-5 max-w-2xl text-sm sm:text-[17px] font-normal text-zinc-400 leading-8"
        >
          گفتگو، مدیریت وظایف، تقویم جلسات و تماس‌های تیمی را در یک فضای آرام،
          سریع و ساختارمند متمرکز کنید تا تیم شما بدون پراکندگی پیش برود.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
        >
          <button
            onClick={() => openContact("رزرو دمو و مشاوره رایگان")}
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-l from-gold-400 to-gold-300 px-7 py-3.5 text-sm font-bold text-[#090A0D] shadow-gold transition hover:brightness-105 active:scale-[0.98]"
          >
            <span>رزرو دمو و مشاوره</span>
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          </button>
          <a
            href="#timeline"
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-zinc-200 backdrop-blur-md transition hover:border-white/25 hover:bg-white/[0.06]"
          >
            <PlayCircle className="h-4 w-4 text-gold-300" />
            <span>مشاهده جریان کار</span>
          </a>
        </motion.div>

        {/* Interactive Product Window */}
        <motion.div
          style={{ y: tabletY }}
          initial={{ opacity: 0, y: 34, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-14 max-w-[840px]"
        >
          <div className="pointer-events-none absolute -inset-x-6 -top-6 h-24 rounded-full bg-gold-400/[0.08] blur-3xl" />

          <div className="relative z-20 rounded-[24px] p-[1px] bg-gradient-to-b from-white/[0.18] via-white/[0.06] to-white/[0.02] shadow-[0_32px_90px_rgba(0,0,0,0.85)]">
            <div className="rounded-[23px] bg-[#0A0C11] p-2 sm:p-2.5">
              <div className="relative flex h-[380px] sm:h-[430px] overflow-hidden rounded-[17px] border border-white/[0.06] bg-[#0D1017]">
                {/* Right App Rail (RTL) */}
                <div className="flex w-12 sm:w-14 flex-col items-center justify-between border-l border-white/[0.06] bg-[#080A0F] py-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold-400/15 text-gold-300 border border-gold-400/25">
                    <FolderKanban className="h-4 w-4" />
                  </div>
                  <div className="flex flex-col gap-2.5 text-zinc-500">
                    {tabs.map((t) => {
                      const Icon = t.icon;
                      const active = activeTab === t.id;
                      return (
                        <button
                          key={t.id}
                          onClick={() => setActiveTab(t.id)}
                          title={t.label}
                          className={`flex h-8 w-8 items-center justify-center rounded-lg transition ${
                            active
                              ? "bg-gold-400/15 text-gold-300 border border-gold-400/30"
                              : "hover:bg-white/[0.04] hover:text-zinc-300"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </button>
                      );
                    })}
                  </div>
                  <Settings className="h-4 w-4 text-zinc-600" />
                </div>

                {/* Channels mini-sidebar on desktop */}
                <div className="hidden md:flex w-44 flex-col border-l border-white/[0.06] bg-[#0A0D13] p-3 text-right">
                  <div className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-1.5 text-[11px] text-zinc-500">
                    <span className="flex items-center gap-1.5">
                      <Search className="h-3 w-3" />
                      جستجو...
                    </span>
                    <span className="font-mono text-[10px] text-zinc-600">⌘K</span>
                  </div>
                  <p className="mt-4 mb-2 px-1.5 text-[10px] font-semibold text-zinc-500">
                    کانال‌های فعال
                  </p>
                  <div className="space-y-1 text-xs">
                    {[
                      { name: "تیم-محصول", active: true, unread: 0 },
                      { name: "طراحی-رابط", active: false, unread: 2 },
                      { name: "انتشار-نسخه-جدید", active: false, unread: 0 },
                      { name: "عمومی-سازمان", active: false, unread: 0 },
                    ].map((ch) => (
                      <div
                        key={ch.name}
                        className={`flex items-center justify-between rounded-lg px-2 py-1.5 ${
                          ch.active
                            ? "bg-white/[0.06] text-white font-medium"
                            : "text-zinc-500 hover:text-zinc-300"
                        }`}
                      >
                        <span className="flex items-center gap-1.5 truncate">
                          <Hash className="h-3 w-3 text-zinc-500 shrink-0" />
                          {ch.name}
                        </span>
                        {ch.unread > 0 && (
                          <span className="rounded-full bg-gold-400/20 px-1.5 py-0.5 text-[10px] font-bold text-gold-300">
                            {ch.unread}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Main Workspace Area */}
                <div className="flex flex-1 flex-col min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] bg-[#0B0E14] px-4 py-2.5 text-right">
                    <div className="flex items-center gap-2.5">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-50" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                      </span>
                      <div>
                        <p className="text-xs sm:text-[13px] font-bold text-white">تیم محصول کیاشو</p>
                        <p className="text-[11px] text-zinc-500">۴ عضو آنلاین</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 rounded-lg bg-white/[0.03] p-1 border border-white/[0.06]">
                      {tabs.map((t) => {
                        const active = activeTab === t.id;
                        return (
                          <button
                            key={t.id}
                            onClick={() => setActiveTab(t.id)}
                            className={`relative rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                              active ? "text-[#090A0D]" : "text-zinc-400 hover:text-white"
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="heroTabPill"
                                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                                className="absolute inset-0 rounded-md bg-gold-400"
                              />
                            )}
                            <span className="relative z-10">{t.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    {activeTab === "chat" && (
                      <motion.div
                        key="chat"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="flex flex-1 flex-col min-h-0"
                      >
                        <div className="flex-1 space-y-3 p-4 sm:p-5 text-right overflow-y-auto">
                          {messages.map((m) => (
                            <motion.div
                              key={m.id}
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.22 }}
                              className={`flex flex-col ${
                                m.from === "me" ? "items-end" : "items-start"
                              }`}
                            >
                              <div className="mb-1 flex items-center gap-2 px-1 text-[10px] text-zinc-500">
                                <span className="font-medium text-zinc-400">{m.sender}</span>
                                <span>{m.time}</span>
                              </div>
                              <div
                                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-6 ${
                                  m.from === "me"
                                    ? "rounded-tl-sm border border-gold-400/25 bg-gold-400/[0.11] text-gold-100"
                                    : "rounded-tr-sm border border-white/[0.07] bg-white/[0.04] text-zinc-200"
                                }`}
                              >
                                {m.text}
                              </div>
                            </motion.div>
                          ))}
                        </div>
                        <form onSubmit={handleSend} className="border-t border-white/[0.06] bg-[#0A0C12] p-3">
                          <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#06070A] px-3 py-1.5 focus-within:border-gold-400/40 transition">
                            <input
                              type="text"
                              value={draft}
                              onChange={(e) => setDraft(e.target.value)}
                              placeholder="پیام خود را اینجا بنویسید و ارسال کنید..."
                              className="flex-1 bg-transparent text-xs sm:text-[13px] text-white placeholder:text-zinc-500 focus:outline-none"
                            />
                            <button
                              type="submit"
                              aria-label="ارسال"
                              className="flex h-7 w-7 items-center justify-center rounded-lg bg-gold-400 text-[#090A0D] hover:brightness-105 active:scale-95 transition"
                            >
                              <Send className="h-3.5 w-3.5 -rotate-90" />
                            </button>
                          </div>
                        </form>
                      </motion.div>
                    )}

                    {activeTab === "tasks" && (
                      <motion.div
                        key="tasks"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="flex-1 p-4 sm:p-5 space-y-2.5 text-right overflow-y-auto"
                      >
                        {tasks.map((task) => (
                          <button
                            key={task.id}
                            onClick={() => toggleTask(task.id)}
                            className="flex w-full items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.025] px-3.5 py-3 text-right transition hover:border-white/[0.14]"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span
                                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition ${
                                  task.done
                                    ? "border-gold-400 bg-gold-400 text-black"
                                    : "border-zinc-600 bg-transparent"
                                }`}
                              >
                                {task.done && <Check className="h-3 w-3 stroke-[3]" />}
                              </span>
                              <span
                                className={`text-xs sm:text-[13px] font-medium truncate transition-colors ${
                                  task.done ? "line-through text-zinc-500" : "text-zinc-100"
                                }`}
                              >
                                {task.title}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 shrink-0 mr-2">
                              <span className="hidden sm:inline text-[11px] text-zinc-500">
                                {task.assignee}
                              </span>
                              <span className="rounded-md border border-gold-400/20 bg-gold-400/10 px-2 py-0.5 text-[10px] font-semibold text-gold-300">
                                {task.tag}
                              </span>
                            </div>
                          </button>
                        ))}
                      </motion.div>
                    )}

                    {activeTab === "calendar" && (
                      <motion.div
                        key="calendar"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="flex-1 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-right overflow-y-auto"
                      >
                        {[
                          { time: "۱۰:۳۰", title: "جلسه روزانه استندآپ", room: "اتاق محصول", active: true },
                          { time: "۱۴:۰۰", title: "بازبینی رابط کاربری کیاشو", room: "تیم طراحی", active: false },
                          { time: "۱۶:۰۰", title: "مرور اسپرینت و دمو", room: "سالن اصلی", active: false },
                          { time: "۱۷:۳۰", title: "هماهنگی تیم فنی و محصول", room: "مدیریت", active: false },
                        ].map((ev) => (
                          <div
                            key={ev.title}
                            className={`rounded-xl border p-3.5 transition ${
                              ev.active
                                ? "border-gold-400/35 bg-gold-400/[0.07]"
                                : "border-white/[0.07] bg-white/[0.025]"
                            }`}
                          >
                            <p className="text-xs font-bold tabular-nums text-gold-300">{ev.time}</p>
                            <p className="mt-1 text-[13px] font-semibold text-white">{ev.title}</p>
                            <p className="mt-0.5 text-[11px] text-zinc-500">{ev.room}</p>
                          </div>
                        ))}
                      </motion.div>
                    )}

                    {activeTab === "calls" && (
                      <motion.div
                        key="calls"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="flex-1 flex flex-col items-center justify-center gap-4 p-6 text-center"
                      >
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-gold-400/30 bg-gold-400/15 text-gold-300">
                          <Phone className="h-6 w-6" />
                        </div>
                        <div>
                          <p className="text-sm sm:text-base font-bold text-white">
                            اتاق تماس صوتی و تصویری آماده است
                          </p>
                          <p className="mt-1 text-xs text-zinc-400">
                            کیفیت صوت HD • اشتراک‌گذاری صفحه بدون تاخیر برای تا ۵۰ نفر
                          </p>
                        </div>
                        <button
                          onClick={() => setActiveTab("chat")}
                          className="rounded-full bg-gold-400 px-5 py-2 text-xs font-bold text-[#090A0D] hover:brightness-105 transition"
                        >
                          بازگشت به گفتگو
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-3 h-px w-[78%] bg-gradient-to-l from-transparent via-gold-400/30 to-transparent" />
          <div className="mx-auto h-10 w-[62%] rounded-full bg-gold-500/[0.07] blur-2xl" />
        </motion.div>
      </div>
    </section>
  );
}
