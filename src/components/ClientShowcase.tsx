import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { clients } from "@/lib/site";

export default function ClientShowcase({ compact = false }: { compact?: boolean }) {
  const displayedClients = clients;

  return <section className="relative overflow-hidden bg-[#F3F7FC] py-20 sm:py-24">
    <div className="absolute -left-28 top-10 h-72 w-72 rounded-full bg-[#FFBF00]/15 blur-3xl" />
    <div className="relative mx-auto max-w-7xl px-6">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-bold uppercase tracking-[.2em] text-[#F97316]">Our clients</p>
          <h2 className="mt-4 font-head text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">Trusted by businesses across sectors.</h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">We value the organisations that choose SGYA Solution for their technical and infrastructure requirements.</p>
        </div>
        {compact && <Link href="/clients" className="inline-flex items-center gap-2 font-head font-bold text-[#0069C7] transition hover:text-[#16832C]">Meet our clients <ArrowUpRight size={17} /></Link>}
      </div>
      {compact ? <div className="client-marquee mt-11" aria-label="Our clients">
        <div className="client-marquee-track">
          {[...displayedClients, ...displayedClients].map((client, index) => <article key={`${client.name}-${index}`} aria-hidden={index >= displayedClients.length} className="client-marquee-card group">
            <Image src={client.logo} alt={index < displayedClients.length ? `${client.name} logo` : ""} width={360} height={180} sizes="280px" className="max-h-24 w-auto max-w-full object-contain transition duration-300 group-hover:scale-105" />
            <p className="mt-4 text-center text-sm font-bold leading-5 text-slate-700">{client.name}</p>
          </article>)}
        </div>
      </div> : <div className="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {displayedClients.map((client) => <article key={client.name} className="group flex min-h-52 flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#0069C7]/40 hover:shadow-xl">
          <Image src={client.logo} alt={`${client.name} logo`} width={360} height={180} sizes="(max-width: 640px) 80vw, (max-width: 1024px) 40vw, 24vw" className="max-h-28 w-auto max-w-full object-contain transition duration-300 group-hover:scale-105" />
          <h2 className="mt-5 text-center font-head text-base font-bold leading-6 text-slate-800">{client.name}</h2>
        </article>)}
      </div>}
      {compact && <div className="mt-8 text-center"><Link href="/clients" className="inline-flex items-center gap-2 rounded-lg border border-[#0069C7] px-5 py-3 font-head font-bold text-[#0069C7] transition hover:bg-[#0069C7] hover:text-white">View all clients <ArrowUpRight size={17} /></Link></div>}
    </div>
  </section>;
}
