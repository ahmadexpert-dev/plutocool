"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { ChevronsLeftRight } from "lucide-react";
import Reveal from "./Reveal";

type Props = {
  src: string;
  alt: string;
};

/**
 * Before/after comparison built from one photo: the "before" layer is the
 * same image with a dusty, dimmed filter and grain on top.
 */
export default function BeforeAfterSlider({ src, alt }: Props) {
  const [pos, setPos] = useState(50);
  const grainId = useId().replace(/:/g, "");

  return (
    <section className='relative w-full overflow-hidden bg-sky-700/10 dark:bg-zinc-950 py-20 text-zinc-900 dark:text-zinc-50'>
      <div className='mx-auto max-w-5xl px-4 sm:px-6 lg:px-8'>
        <Reveal className='mx-auto mb-12 max-w-3xl text-center'>
          <h2 className='text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl bg-gradient-to-r from-sky-800 to-cyan-500 bg-clip-text text-transparent dark:from-white dark:to-sky-200'>
            See the Difference
          </h2>
          <p className='mt-4 text-sm sm:text-base text-zinc-600 dark:text-white/70'>
            Drag the slider to compare a dusty AC unit with a clean one.
          </p>
        </Reveal>

        <Reveal>
          <div className='relative aspect-[3/2] w-full select-none overflow-hidden rounded-3xl shadow-2xl shadow-sky-900/20 ring-1 ring-white/40'>
            {/* After (original photo) */}
            <Image src={src} alt={`${alt}, clean`} fill sizes='(min-width: 1024px) 960px, 100vw' className='object-cover' />

            {/* Before (same photo, dusty filter) */}
            <div
              className='absolute inset-0'
              style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
              aria-hidden='true'
            >
              <Image
                src={src}
                alt=''
                fill
                sizes='(min-width: 1024px) 960px, 100vw'
                className='object-cover'
                style={{ filter: "sepia(0.7) saturate(0.8) brightness(0.9) contrast(0.85) blur(0.5px)" }}
              />
              <div className='absolute inset-0 bg-[#9a7a4a]/35 mix-blend-multiply' />
              <div className='absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(70,50,25,0.35)_100%)]' />
              <svg className='absolute inset-0 h-full w-full opacity-50 mix-blend-multiply' xmlns='http://www.w3.org/2000/svg'>
                <filter id={grainId}>
                  <feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch' />
                  <feColorMatrix values='0 0 0 0 0.35  0 0 0 0 0.27  0 0 0 0 0.17  0 0 0 1.1 0' />
                </filter>
                <rect width='100%' height='100%' filter={`url(#${grainId})`} />
              </svg>
            </div>

            {/* Labels */}
            <span className='pointer-events-none absolute left-4 top-4 rounded-full border border-white/20 bg-black/40 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white backdrop-blur'>
              Before
            </span>
            <span className='pointer-events-none absolute right-4 top-4 rounded-full bg-gradient-to-r from-[#0b7fd1] to-[#12a4e0] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg'>
              After
            </span>

            {/* Divider + handle */}
            <div className='pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.4)]' style={{ left: `${pos}%` }}>
              <span className='absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gradient-to-r from-[#0b7fd1] to-[#12a4e0] text-white shadow-xl ring-4 ring-white'>
                <ChevronsLeftRight className='h-5 w-5' />
              </span>
            </div>

            {/* Accessible control covering the whole image (drag, tap, keyboard) */}
            <input
              type='range'
              min={0}
              max={100}
              step={0.5}
              value={pos}
              onChange={(e) => setPos(Number(e.target.value))}
              aria-label='Compare before and after'
              className='absolute inset-0 h-full w-full cursor-ew-resize appearance-none bg-transparent opacity-0'
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
