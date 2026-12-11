"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";

const RING_R = 22;
const RING_C = 2 * Math.PI * RING_R;

/**
 * Site-wide visual effects, mounted once in the root layout:
 * - sets --py on <html> for hero parallax
 * - "back to top" button whose ring fills as you scroll
 */
export default function SiteEffects() {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const max = root.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(y / max, 1) : 0);
      root.style.setProperty("--py", reduce.matches ? "0px" : `${(Math.min(y, 1200) * 0.16).toFixed(1)}px`);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const visible = progress > 0.04;

  return (
    <>
      <button
        type='button'
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label='Back to top'
        tabIndex={visible ? 0 : -1}
        className={`fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#0B1626]/85 text-white shadow-xl shadow-black/30 backdrop-blur-md transition-all duration-300 hover:bg-[#0B1626] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
          visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <svg className='absolute inset-0 -rotate-90' viewBox='0 0 56 56' aria-hidden='true'>
          <circle cx='28' cy='28' r={RING_R} fill='none' stroke='rgba(255,255,255,0.15)' strokeWidth='2.5' />
          <circle
            cx='28'
            cy='28'
            r={RING_R}
            fill='none'
            stroke='url(#toTopGrad)'
            strokeWidth='2.5'
            strokeLinecap='round'
            strokeDasharray={RING_C}
            strokeDashoffset={RING_C * (1 - progress)}
          />
          <defs>
            <linearGradient id='toTopGrad' x1='0' x2='1'>
              <stop offset='0%' stopColor='#0b7fd1' />
              <stop offset='100%' stopColor='#12a4e0' />
            </linearGradient>
          </defs>
        </svg>
        <ArrowUp className='relative size-5' />
      </button>
    </>
  );
}
