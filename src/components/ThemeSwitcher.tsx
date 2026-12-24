"use client";

import { useState } from "react";
import { Palette, X } from "lucide-react";
import { useTheme, type ThemeAccent } from "./ThemeContext";

const accents: { id: ThemeAccent; label: string; hex: string }[] = [
  { id: "gold", label: "زرد / طلایی", hex: "#D9A83E" },
  { id: "blue", label: "آبی", hex: "#2563EB" },
  { id: "emerald", label: "سبز", hex: "#10B981" },
  { id: "red", label: "قرمز", hex: "#EF4444" },
];

export default function ThemeSwitcher() {
  const { accent, setAccent } = useTheme();
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2">
      {expanded ? (
        <div className="flex items-center gap-2 rounded-full border border-white/15 bg-[#0B0D13]/92 px-3.5 py-2 shadow-[0_14px_38px_rgba(0,0,0,0.55)] backdrop-blur-xl">
          <div className="flex items-center gap-2">
            {accents.map((a) => {
              const active = accent === a.id;
              return (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => setAccent(a.id)}
                  title={a.label}
                  aria-label={a.label}
                  style={{ backgroundColor: a.hex }}
                  className={`h-5 w-5 rounded-full transition-transform ${
                    active
                      ? "scale-110 ring-2 ring-white ring-offset-2 ring-offset-[#0B0D13]"
                      : "opacity-75 hover:opacity-100 hover:scale-105"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setExpanded(false)}
            aria-label="بستن پنل رنگ"
            className="mr-1 rounded-full p-1 text-zinc-400 hover:text-white transition"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          aria-label="انتخاب رنگ تم"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-gold-400/40 bg-[#0B0D13]/92 text-gold-300 shadow-[0_12px_30px_rgba(0,0,0,0.5)] backdrop-blur-xl transition hover:scale-105"
        >
          <Palette className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
