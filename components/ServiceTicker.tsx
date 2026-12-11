import Link from "next/link";
import { SERVICES, serviceHref } from "@/lib/services";

/** Endless sideways strip of the service names; pauses on hover. */
export default function ServiceTicker() {
  const items = (copy: number) =>
    SERVICES.map(({ slug, title, icon: Icon }) => (
      <Link
        key={`${copy}-${slug}`}
        href={serviceHref(slug)}
        tabIndex={copy ? -1 : undefined}
        className='group flex shrink-0 items-center gap-3 px-8 text-sm font-semibold uppercase tracking-[0.18em] text-white/75 transition-colors hover:text-white sm:text-base'
      >
        <span className='flex size-9 items-center justify-center rounded-full bg-gradient-to-br from-[#0b7fd1] to-[#12a4e0] text-white shadow-md shadow-cyan-500/20 transition-transform group-hover:scale-110'>
          <Icon className='size-4' strokeWidth={1.75} />
        </span>
        {title}
        <span aria-hidden className='ml-8 size-1.5 rounded-full bg-[#12a4e0]' />
      </Link>
    ));

  return (
    <div className='marquee relative w-full overflow-hidden border-y border-white/10 bg-[#0B1626] py-5'>
      <div className='pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0B1626] to-transparent sm:w-32' />
      <div className='pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0B1626] to-transparent sm:w-32' />
      <div className='marquee-track'>
        <div className='flex'>{items(0)}</div>
        <div className='flex' aria-hidden='true'>
          {items(1)}
        </div>
      </div>
    </div>
  );
}
