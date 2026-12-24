"use client";

import { useEffect, useRef } from "react";
import { useTheme, type ThemeAccent } from "./ThemeContext";

interface Meteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  life: number;
  maxLife: number;
}

const ACCENT_RGB: Record<ThemeAccent, [number, number, number]> = {
  gold: [230, 193, 103],
  blue: [96, 165, 250],
  emerald: [52, 211, 153],
  red: [248, 113, 113],
};

export default function AmbientSpace() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { accent } = useTheme();
  const accentRef = useRef<ThemeAccent>(accent);
  accentRef.current = accent;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize, { passive: true });

    const stars = Array.from({ length: 48 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 0.95 + 0.38,
      baseAlpha: Math.random() * 0.34 + 0.1,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.008 + 0.003,
    }));

    let meteor: Meteor | null = null;
    let nextMeteorAt = performance.now() + 3000 + Math.random() * 2200;

    const spawnMeteor = () => {
      const fromRight = Math.random() > 0.35;
      const startX = fromRight
        ? width * (0.48 + Math.random() * 0.48)
        : width * (0.08 + Math.random() * 0.44);
      const startY = height * (0.04 + Math.random() * 0.3);
      const angle = fromRight
        ? (Math.PI * 3) / 4 + (Math.random() - 0.5) * 0.22
        : Math.PI / 4 + (Math.random() - 0.5) * 0.22;
      const speed = 9.5 + Math.random() * 4;

      meteor = {
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len: 120 + Math.random() * 70,
        life: 0,
        maxLife: 52 + Math.random() * 24,
      };
    };

    const draw = (now: number) => {
      if (document.hidden) {
        animId = requestAnimationFrame(draw);
        return;
      }

      const [ar, ag, ab] = ACCENT_RGB[accentRef.current] || ACCENT_RGB.gold;

      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        const twinkle = 0.65 + 0.35 * Math.sin(now * s.speed * 0.1 + s.phase);
        ctx.fillStyle = `rgba(248, 248, 252, ${s.baseAlpha * twinkle})`;
        ctx.beginPath();
        ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!meteor && now >= nextMeteorAt) {
        spawnMeteor();
      }

      if (meteor) {
        meteor.x += meteor.vx;
        meteor.y += meteor.vy;
        meteor.life += 1;

        const progress = meteor.life / meteor.maxLife;
        const alpha =
          progress < 0.18
            ? progress / 0.18
            : Math.max(0, 1 - (progress - 0.18) / 0.82);

        const norm = Math.hypot(meteor.vx, meteor.vy) || 1;
        const tailX = meteor.x - (meteor.vx / norm) * meteor.len;
        const tailY = meteor.y - (meteor.vy / norm) * meteor.len;

        const grad = ctx.createLinearGradient(meteor.x, meteor.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${alpha * 0.96})`);
        grad.addColorStop(0.28, `rgba(${ar}, ${ag}, ${ab}, ${alpha * 0.55})`);
        grad.addColorStop(1, `rgba(${ar}, ${ag}, ${ab}, 0)`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.75;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(meteor.x, meteor.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.95})`;
        ctx.beginPath();
        ctx.arc(meteor.x, meteor.y, 1.7, 0, Math.PI * 2);
        ctx.fill();

        if (meteor.life >= meteor.maxLife) {
          meteor = null;
          nextMeteorAt = now + 8000 + Math.random() * 6500;
        }
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1]"
    />
  );
}
