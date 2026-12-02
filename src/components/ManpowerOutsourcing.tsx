import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, Globe2, HardHat, UsersRound } from "lucide-react";

const workforceGroups = [
  { title: "Skilled manpower", text: "Welders, fitters, riggers, electricians, technicians and trade specialists." },
  { title: "Site leadership", text: "Supervisors and experienced personnel to support coordination and reporting." },
  { title: "Project support", text: "Helpers, general manpower and other industrial workers for site requirements." },
];

const groupIcons = [HardHat, BriefcaseBusiness, UsersRound];

export default function ManpowerOutsourcing() {
  return <section className="relative overflow-hidden bg-[#F3F7FC] py-20 sm:py-24">
    <div className="absolute inset-0 opacity-60 [background-image:linear-gradient(rgba(0,105,199,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(0,105,199,.07)_1px,transparent_1px)] [background-size:48px_48px]" />
    <div className="relative mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[.92fr_1.08fr] lg:items-center">
      <div className="relative min-h-[22rem] overflow-hidden rounded-[2rem] border border-blue-100 bg-white p-4 shadow-[0_18px_45px_rgba(19,65,105,.08)] sm:min-h-[26rem]"><Image src="/images/manpower-outsourcing-solution.jpg" alt="Industrial manpower team at work" fill sizes="(max-width: 1024px) 100vw, 44vw" className="object-contain p-4" /><div className="absolute bottom-6 left-6 rounded-xl border border-blue-100 bg-white px-4 py-3 shadow-sm"><p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[.14em] text-[#0069C7]"><Globe2 size={15} /> India &amp; international deployment</p></div></div>
      <div><p className="font-mono text-xs font-bold uppercase tracking-[.2em] text-[#0069C7]">Manpower outsourcing</p><h2 className="mt-4 font-head text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">A workforce ready for industrial projects.</h2><p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">SGYA Solution supports project workforce requirements in India and internationally, helping teams access skilled, semi-skilled and general manpower for industrial and infrastructure assignments.</p><div className="mt-9 grid gap-4 sm:grid-cols-3">{workforceGroups.map((group, index) => { const Icon = groupIcons[index]; return <article key={group.title} className="rounded-2xl border border-blue-100 bg-white p-5 shadow-sm"><Icon size={21} className="text-[#0069C7]" /><h3 className="mt-5 font-head text-lg font-bold text-slate-900">{group.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{group.text}</p></article>; })}</div><Link href="/services/manpower-outsourcing" className="mt-9 inline-flex items-center gap-2 rounded-lg bg-[#0069C7] px-5 py-3.5 font-head font-bold text-white transition hover:bg-[#16832C]">Discuss manpower requirements <ArrowUpRight size={17} /></Link></div>
    </div>
  </section>;
}
