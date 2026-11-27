"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState, type FocusEvent } from "react";
import Logo from "./Logo";
import { nav, services } from "@/lib/site";

export default function Navbar() {
  const path = usePathname();
  const router = useRouter();
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => { setOpen(false); setMega(false); }, [path]);
  useEffect(() => {
    if (!open) return;
    for (const item of nav) router.prefetch(item.href);
    router.prefetch("/request-quote");
  }, [open, router]);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const active = (href: string) => href === "/" ? path === "/" : path.startsWith(href);
  const closeMenusOnBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setMega(false);
  };

  return <>
    <header
    className={`sticky top-0 z-50 border-b transition-all duration-500 ${scrolled ? "border-slate-200 bg-white/95 shadow-lg shadow-slate-900/5 backdrop-blur" : "border-white/40 bg-white/80 backdrop-blur-sm"}`}
    onMouseLeave={() => setMega(false)}
    onBlurCapture={closeMenusOnBlur}
    onKeyDown={(event) => { if (event.key === "Escape") { setOpen(false); setMega(false); } }}
  >
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:bg-[#FFBF00] focus:px-3 focus:py-1">Skip to content</a>
    <nav className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 lg:px-6" aria-label="Primary">
      <Link href="/" aria-label="SGYA Solution home"><Logo height={41} priority /></Link>
      <ul className="hidden items-center gap-1 xl:flex">
        {nav.map((item) => <li key={item.href} className="relative" onMouseEnter={() => { if (item.mega) setMega(true); else setMega(false); router.prefetch(item.href); }}>
          <Link
            href={item.href}
            aria-expanded={item.mega ? mega : undefined}
            aria-haspopup={item.mega ? "true" : undefined}
            aria-controls={item.mega ? "services-menu" : undefined}
            onFocus={() => { router.prefetch(item.href); if (item.mega) setMega(true); }}
            className={`relative flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${active(item.href) ? "text-[#0069C7]" : "text-slate-600 hover:text-[#0069C7]"}`}
          >
            {item.label}{item.mega && <ChevronDown size={14} className={`transition-transform ${mega ? "rotate-180" : ""}`} />}
            {active(item.href) && <motion.span layoutId="nav-active" className="absolute inset-x-3 -bottom-1 h-0.5 rounded-full bg-[#FFBF00]" transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 32 }} />}
          </Link>
        </li>)}
      </ul>
      <div className="flex items-center gap-3">
        <Link href="/request-quote" className="hidden rounded-lg bg-[#FFBF00] px-5 py-2.5 font-head text-sm font-bold text-slate-900 transition hover:bg-[#F97316] hover:text-white sm:inline-block">Request a Quote</Link>
        <button className="relative grid h-10 w-10 place-items-center rounded-lg text-[#0069C7] xl:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((value) => !value)}>
          <AnimatePresence initial={false} mode="wait"><motion.span key={open ? "close" : "open"} initial={reduced ? undefined : { opacity: 0, rotate: -45, scale: .8 }} animate={reduced ? undefined : { opacity: 1, rotate: 0, scale: 1 }} exit={reduced ? undefined : { opacity: 0, rotate: 45, scale: .8 }} transition={{ duration: .16 }} className="absolute">{open ? <X /> : <Menu />}</motion.span></AnimatePresence>
        </button>
      </div>
    </nav>
    <AnimatePresence>
      {mega && <motion.div id="services-menu" initial={reduced ? undefined : { opacity: 0, y: -8 }} animate={reduced ? undefined : { opacity: 1, y: 0 }} exit={reduced ? undefined : { opacity: 0, y: -5 }} transition={{ duration: .18 }} className="absolute inset-x-0 top-full hidden border-t border-slate-200 bg-white shadow-xl xl:block">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-12 px-6 py-7">
          {(["main", "technical"] as const).map((kind) => <div key={kind}>
            <p className="mb-3 font-mono text-xs uppercase tracking-[.16em] text-[#F97316]">{kind === "main" ? "Main services" : "Technical solutions"}</p>
            <ul className="grid gap-2">{services.filter((service) => service.kind === kind).map((service) => <li key={service.slug}><Link className="block rounded-md px-2 py-1.5 text-sm text-slate-700 transition hover:bg-[#F3F7FC] hover:text-[#0069C7]" href={`/services/${service.slug}`}>{service.title}</Link></li>)}</ul>
          </div>)}
        </div>
      </motion.div>}
    </AnimatePresence>
    </header>
    <AnimatePresence>
      {open && <motion.div id="mobile-menu" initial={reduced ? undefined : { opacity: 0, y: -10 }} animate={reduced ? undefined : { opacity: 1, y: 0 }} exit={reduced ? undefined : { opacity: 0, y: -10 }} transition={{ duration: .2 }} className="fixed inset-x-0 bottom-0 top-[4.5rem] z-[60] overflow-y-auto overscroll-contain border-t border-slate-200 bg-white px-5 py-6 shadow-xl xl:hidden">
        <nav aria-label="Mobile navigation"><ul className="grid gap-1">{nav.map((item) => <li key={item.href}><Link className={`block border-b border-slate-200 py-3.5 font-head text-lg font-bold ${active(item.href) ? "text-[#0069C7]" : "text-slate-800"}`} href={item.href}>{item.label}</Link></li>)}</ul></nav>
        <Link href="/request-quote" className="mt-6 block rounded-lg bg-[#FFBF00] px-5 py-4 text-center font-head font-bold text-slate-900">Request a Quote</Link>
      </motion.div>}
    </AnimatePresence>
  </>;
}
