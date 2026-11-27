import Link from "next/link";

export function PageIntro({ eyebrow, title, intro, tint = "blue" }: { eyebrow: string; title: string; intro: string; tint?: "blue" | "yellow" | "green" }) {
  const bg = tint === "yellow" ? "bg-[#FFF8DE]" : tint === "green" ? "bg-[#E9F7ED]" : "bg-[#F3F7FC]";
  return <section className={`${bg} border-b border-slate-200`}><div className="mx-auto max-w-7xl px-6 py-16 sm:py-20"><p className="font-mono text-xs font-bold uppercase tracking-[.2em] text-[#F97316]">{eyebrow}</p><h1 className="mt-4 max-w-4xl break-words font-head text-4xl font-bold leading-tight text-slate-900 sm:text-6xl">{title}</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{intro}</p><div className="mt-7 flex flex-wrap gap-3 text-sm"><Link href="/" className="font-semibold text-[#0069C7]">Home</Link><span className="text-slate-400">/</span><span className="break-words text-slate-500">{title}</span></div></div></section>;
}

export function SectionHeading({ eyebrow, title, text }: { eyebrow?: string; title: string; text?: string }) {
  return <div className="max-w-2xl">{eyebrow && <p className="font-mono text-xs font-bold uppercase tracking-[.2em] text-[#F97316]">{eyebrow}</p>}<h2 className="mt-3 font-head text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">{title}</h2>{text && <p className="mt-4 text-lg leading-8 text-slate-600">{text}</p>}</div>;
}
