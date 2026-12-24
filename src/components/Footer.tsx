"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Phone, Send, Github, Linkedin, Instagram, Check } from "lucide-react";
import KiashoLogo from "./KiashoLogo";
import { useContact } from "./ContactContext";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const { openContact } = useContact();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer id="footer" className="border-t border-white/[0.06] bg-[#050609] pt-16 pb-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 text-right">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <KiashoLogo className="h-8 w-8" />
              <span className="text-lg font-extrabold text-white">کیاشو</span>
            </div>
            <p className="text-[13.5px] text-zinc-400 leading-7">
              دفتر کار یکپارچه برای تیم‌های مدرن؛ سریع، امن و همیشه در دسترس.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-4">دسترسی سریع</h4>
            <ul className="space-y-2.5 text-[13.5px] text-zinc-400">
              <li><Link href="#timeline" className="hover:text-white transition">جریان کار</Link></li>
              <li><Link href="#features" className="hover:text-white transition">امکانات</Link></li>
              <li><Link href="#integrations" className="hover:text-white transition">یکپارچگی‌ها</Link></li>
              <li><Link href="#pricing" className="hover:text-white transition">پلن‌ها</Link></li>
              <li><Link href="#faq" className="hover:text-white transition">سوالات متداول</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-4">ارتباط با ما</h4>
            <ul className="space-y-3 text-[13.5px] text-zinc-400">
              <li>
                <button
                  onClick={() => openContact("تماس مستقیم با دفتر")}
                  className="flex items-center gap-2.5 hover:text-gold-300 transition"
                >
                  <Phone className="h-4 w-4 text-gold-400/80" />
                  <span dir="ltr" className="tabular-nums">021-12345678</span>
                </button>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-gold-400/80" />
                <span dir="ltr">info@kiasho.ir</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-white mb-3">خبرنامه محصول</h4>
            <p className="text-xs text-zinc-400 leading-6 mb-3">
              از انتشار نسخه‌ها و قابلیت‌های جدید کیاشو مطلع شوید.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-400/[0.07] px-3 py-2.5 text-xs text-emerald-300">
                <Check className="h-4 w-4 shrink-0" />
                <span>ایمیل شما با موفقیت ثبت شد.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#0B0D13] p-1.5 focus-within:border-gold-400/40 transition"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ایمیل شما"
                  className="flex-1 bg-transparent px-2 text-xs text-white placeholder:text-zinc-500 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="عضویت"
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-gold-400 text-[#090A0D] hover:brightness-105 transition"
                >
                  <Send className="h-3.5 w-3.5 -rotate-90" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-6 sm:flex-row">
          <p className="text-xs text-zinc-500">
            کلیه حقوق محفوظ است © ۱۴۰۵ - کیاشو
          </p>
          <div className="flex items-center gap-4 text-zinc-500">
            <a href="#" aria-label="Instagram" className="hover:text-gold-300 transition">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="#" aria-label="LinkedIn" className="hover:text-gold-300 transition">
              <Linkedin className="h-4 w-4" />
            </a>
            <a href="#" aria-label="GitHub" className="hover:text-gold-300 transition">
              <Github className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
