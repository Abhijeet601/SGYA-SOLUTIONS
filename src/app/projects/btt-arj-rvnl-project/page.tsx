import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = { title: "BTT-ARJ/RVNL-PROJECT Reference", description: "Business reference details for BTT-ARJ/RVNL-PROJECT, presented without claims of award or completion." };

export default function ReferencePage() {
  return <><PageIntro eyebrow="Business reference" title="BTT-ARJ/RVNL-PROJECT" intro="A concise reference based on material-related authorization documentation supplied for the business profile." tint="blue" /><section className="bg-white py-20"><div className="mx-auto max-w-4xl px-6"><div className="rounded-3xl border border-slate-200 p-7 sm:p-10"><FileText size={34} className="text-[#0069C7]" /><h2 className="mt-6 font-head text-3xl font-bold text-slate-900">Reference details</h2><dl className="mt-8 grid gap-6 sm:grid-cols-3"><div><dt className="text-xs font-bold uppercase tracking-widest text-slate-500">Referenced organisation</dt><dd className="mt-2 font-semibold text-slate-900">L&amp;T ECC</dd></div><div><dt className="text-xs font-bold uppercase tracking-widest text-slate-500">Sector</dt><dd className="mt-2 font-semibold text-slate-900">Railway Infrastructure</dd></div><div><dt className="text-xs font-bold uppercase tracking-widest text-slate-500">Documentation</dt><dd className="mt-2 font-semibold text-slate-900">Material-related authorization</dd></div></dl><p className="mt-9 rounded-xl bg-[#FFF8DE] p-5 text-sm leading-7 text-slate-700">The reference is presented for transparency and context. No claim is made here that the project was completed, is ongoing or was awarded to SGYA. No L&amp;T or RVNL logo is used.</p></div><Link href="/projects" className="mt-8 inline-flex items-center gap-2 font-semibold text-[#0069C7]"><ArrowLeft size={16} />Back to projects</Link></div></section></>;
}
