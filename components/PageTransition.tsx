"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { getService } from "@/lib/services";

type Phase = "idle" | "in" | "out";

const COVER_MS = 350; // must match the .pt-in animation length
const STUCK_MS = 6000; // uncover anyway if the new page never arrives

/** Display name for a path, shown on the transition screen. */
function pageName(path: string) {
  if (path === "/") return "Home";
  if (path === "/about") return "About Us";
  if (path === "/contact") return "Contact Us";
  if (path === "/services") return "Our Services";
  const slug = path.match(/^\/services\/([^/]+)/)?.[1];
  return (slug && getService(slug)?.title) || "Pluto Cool";
}

/**
 * Page transition: on an internal link click a navy panel slides up and shows
 * the destination page's name, the route changes behind it, then the panel
 * slides away. Browser back/forward just plays the slide-away.
 */
export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>("idle");
  const [label, setLabel] = useState("");
  const [prevPath, setPrevPath] = useState(pathname);
  const timers = useRef<number[]>([]);

  // Route changed: reveal the new page (state adjusted during render so the
  // cover is already there on the new page's first paint)
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    if (phase === "idle") setLabel(pageName(pathname));
    setPhase("out");
  }

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const onClick = useCallback(
    (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;

      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;

      e.preventDefault();
      clearTimers();
      router.prefetch(url.pathname); // start loading while the screen covers
      setLabel(pageName(url.pathname));
      setPhase("in");
      timers.current.push(
        window.setTimeout(() => router.push(url.pathname + url.search + url.hash), COVER_MS),
        window.setTimeout(() => setPhase("out"), STUCK_MS),
      );
    },
    [router],
  );

  useEffect(() => {
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      clearTimers();
    };
  }, [onClick]);

  // Every new page starts at the top (unless the link points to a #section)
  useLayoutEffect(() => {
    if (!location.hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  // New page arrived: cancel the safety timer
  useEffect(() => {
    if (phase === "out") clearTimers();
  }, [phase]);

  if (phase === "idle") return null;

  return (
    <div
      className={`pt ${phase === "in" ? "pt-in" : "pt-out"}`}
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget && phase === "out") setPhase("idle");
      }}
      role='status'
      aria-live='polite'
    >
      <div className='pt-glow' aria-hidden='true' />
      <div className='relative flex flex-col items-center px-6 text-center'>
        <Image src='/company_logo.png' alt='' width={64} height={64} className='pt-logo size-16 object-contain' />
        <div className='overflow-hidden pb-2'>
          <p className='pt-label mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl'>{label}</p>
        </div>
        <span className='pt-rule mt-5 block h-[3px] rounded-full bg-gradient-to-r from-[#0b7fd1] to-[#12a4e0]' />
        <p className='pt-sub mt-5 text-xs font-semibold uppercase tracking-[0.35em] text-sky-300/80'>
          Pluto Cool Technical Services
        </p>
      </div>
    </div>
  );
}
