import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Cable, Droplets, Radio, Wrench, Zap } from "lucide-react";
import { PageIntro, SectionHeading } from "@/components/PageIntro";
import { services } from "@/lib/site";

export const metadata: Metadata = { title: "Our Services", description: "Explore railway signalling, electrical earthing, pipeline, plumbing and technical infrastructure services from SGYA Solution." };

const icons = [Radio, Zap, Wrench, Droplets, Cable, Zap, Wrench, Cable, Radio, Cable];

export default function ServicesPage() {
  return <><PageIntro eyebrow="Our services" title="Infrastructure services with a clear technical focus." intro="Explore the four main service areas and six technical solutions that make up the SGYA service offering." tint="yellow" /><section className="bg-white py-20"><div className="mx-auto max-w-7xl px-6"><SectionHeading eyebrow="All services" title="Find the right starting point." text="Each page explains what the service is, where it is used and why it matters. Scope, specifications and delivery arrangements are confirmed for each enquiry." /><div className="mt-12 grid gap-5 md:grid-cols-2">{services.map((service, index) => { const Icon = icons[index] ?? Cable; return <Link href={`/services/${service.slug}`} key={service.slug} className="group flex gap-5 rounded-2xl border border-slate-200 p-6 transition hover:-translate-y-1 hover:border-[#0069C7] hover:shadow-xl"><span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${service.kind === "main" ? "bg-[#FFF8DE] text-[#F97316]" : "bg-[#E3F1FF] text-[#0069C7]"}`}><Icon size={25} /></span><span><span className="font-mono text-[11px] uppercase tracking-[.15em] text-slate-400">{service.kind === "main" ? "Main service" : "Technical solution"}</span><strong className="mt-1 block font-head text-xl font-bold text-slate-900">{service.title}</strong><span className="mt-2 block text-sm leading-7 text-slate-600">{service.blurb}</span><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#0069C7]">View details <ArrowUpRight size={16} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" /></span></span></Link>; })}</div></div></section></>;
}
