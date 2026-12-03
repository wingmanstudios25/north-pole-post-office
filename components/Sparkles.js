"use client";
import { useEffect } from "react";

// A short trail of fading sparkles behind the mouse. Desktop pointers only, and never with reduced motion.
export default function Sparkles() {
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let last = 0, lx = 0, ly = 0;
    const move = (e) => {
      const now = performance.now();
      if (now - last < 45 || Math.hypot(e.clientX - lx, e.clientY - ly) < 14) return;
      last = now; lx = e.clientX; ly = e.clientY;
      const s = document.createElement("i");
      s.className = "sparkle";
      s.style.left = e.clientX + (Math.random() * 16 - 8) + "px";
      s.style.top = e.clientY + (Math.random() * 16 - 8) + "px";
      s.style.setProperty("--s", (0.5 + Math.random() * 0.8).toFixed(2));
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 700);
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);
  return null;
}
