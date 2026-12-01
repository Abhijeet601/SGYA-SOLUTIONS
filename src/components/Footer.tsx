import Link from "next/link";
import Logo from "./Logo";
import { company, nav, services } from "@/lib/site";

export default function Footer() {
  return <footer className="border-t border-slate-200 bg-[#F3F7FC]">
    <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-2 lg:grid-cols-4">
      <div className="space-y-4"><Logo height={48} /><p className="text-sm leading-7 text-slate-600">Bihar-based service provider for railway signalling and telecommunication, electrical earthing, pipeline works and plumbing.</p><p className="font-mono text-xs text-slate-500">CIN {company.cin}</p></div>
      <div><h2 className="mb-4 font-head text-lg font-bold text-slate-900">Navigate</h2><ul className="space-y-2 text-sm text-slate-600">{nav.map((item) => <li key={item.href}><Link className="hover:text-[#0069C7]" href={item.href}>{item.label}</Link></li>)}</ul></div>
      <div><h2 className="mb-4 font-head text-lg font-bold text-slate-900">Services</h2><ul className="space-y-2 text-sm text-slate-600">{services.map((service) => <li key={service.slug}><Link className="hover:text-[#0069C7]" href={`/services/${service.slug}`}>{service.title}</Link></li>)}</ul></div>
      <div className="space-y-3 text-sm text-slate-600"><h2 className="mb-4 font-head text-lg font-bold text-slate-900">Contact</h2><address className="not-italic leading-6">{company.address}</address><p><a className="hover:text-[#0069C7]" href={company.phoneHref}>{company.phone}</a></p><p><a className="break-all hover:text-[#0069C7]" href={`mailto:${company.email}`}>{company.email}</a></p></div>
    </div>
    <div className="border-t border-slate-200"><div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 px-6 py-5 text-xs text-slate-500"><p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p><p className="flex gap-5"><Link href="/privacy-policy" className="hover:text-[#0069C7]">Privacy Policy</Link><Link href="/terms-and-conditions" className="hover:text-[#0069C7]">Terms &amp; Conditions</Link></p></div></div>
    <div className="footer-managed"><div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-6 py-3 text-center text-sm text-white/90"><span className="footer-managed-dot" aria-hidden="true" />Managed by <a href="https://ards.in/" target="_blank" rel="noreferrer" className="font-head font-bold text-white underline decoration-[#FFBF00] decoration-2 underline-offset-4 transition hover:text-[#FFBF00]">Alpenrose Digital Solutions</a><span className="footer-managed-spark" aria-hidden="true">✦</span></div></div>
  </footer>;
}
