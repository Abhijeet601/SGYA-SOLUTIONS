import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, Globe2, HardHat, UsersRound } from "lucide-react";

const workforceGroups = [
  { title: "Skilled manpower", text: "Welders, fitters, riggers, electricians, technicians and trade specialists." },
  { title: "Site leadership", text: "Supervisors and experienced personnel to support coordination and reporting." },
  { title: "Project support", text: "Helpers, general manpower and other industrial workers for site requirements." },
];

export default function ManpowerOutsourcing() {
  return <section className="relative overflow-hidden bg-[#071525] py-20 text-white sm:py-24">
    <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px)] [background-size:48px_48px]" />
    <div className="relative mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[.92fr_1.08fr] lg:items-center">
      <div className="relative min-h-[25rem] overflow-hidden rounded-[2rem] border border-white/15"><Image src="/hero/industrial-electrician.jpg" alt="Industrial technician working on an electrical control panel" fill sizes="(max-width: 1024px) 100vw, 44vw" className="object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-[#071525] via-[#071525]/10 to-transparent" /><div className="absolute bottom-6 left-6 rounded-xl border border-white/20 bg-[#071525]/75 px-4 py-3 backdrop-blur"><p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[.16em] text-[#FFBF00]"><Globe2 size={15} /> India &amp; international deployment</p></div></div>
      <div><p className="font-mono text-xs font-bold uppercase tracking-[.2em] text-[#FFBF00]">Manpower outsourcing</p><h2 className="mt-4 font-head text-4xl font-bold leading-tight sm:text-5xl">A workforce ready for industrial projects.</h2><p className="mt-5 max-w-2xl text-lg leading-8 text-white/75">SGYA Solution supports project workforce requirements in India and internationally, helping teams access skilled, semi-skilled and general manpower for industrial and infrastructure assignments.</p><div className="mt-9 grid gap-4 sm:grid-cols-3">{workforceGroups.map((group, index) => { const Icon = [HardHat, BriefcaseBusiness, UsersRound][index]; return <article key={group.title} className="rounded-2xl border border-white/15 bg-white/5 p-5"><Icon size={21} className="text-[#FFBF00]" /><h3 className="mt-5 font-head text-lg font-bold">{group.title}</h3><p className="mt-2 text-sm leading-6 text-white/65">{group.text}</p></article>; })}</div><Link href="/services/manpower-outsourcing" className="mt-9 inline-flex items-center gap-2 rounded-lg bg-[#FFBF00] px-5 py-3.5 font-head font-bold text-slate-950 transition hover:bg-white">Discuss manpower requirements <ArrowUpRight size={17} /></Link></div>
    </div>
  </section>;
}
