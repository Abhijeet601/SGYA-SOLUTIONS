import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/site";

export default function ServiceImageGallery() {
  const imageServices = services.filter((service) => service.image);

  return <section className="bg-white py-20 sm:py-24">
    <div className="mx-auto max-w-7xl px-6">
      <div className="max-w-2xl">
        <p className="font-mono text-xs font-bold uppercase tracking-[.2em] text-[#F97316]">Our services</p>
        <h2 className="mt-4 font-head text-4xl font-bold leading-tight text-slate-900 sm:text-5xl">Specialist work for essential systems.</h2>
      </div>
      <div className="mt-11 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {imageServices.map((service) => <Link key={service.slug} href={`/services/${service.slug}`} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:border-[#0069C7] hover:shadow-xl">
          <div className={`relative h-52 overflow-hidden ${service.slug === "manpower-outsourcing" ? "bg-white" : ""}`}><Image src={service.image!} alt={service.imageAlt ?? service.title} fill sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw" className={`${service.slug === "manpower-outsourcing" ? "object-contain" : "object-cover group-hover:scale-110"} transition duration-700`} /></div>
          <div className="p-6"><h3 className="font-head text-xl font-bold text-slate-900">{service.title}</h3><span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#0069C7]">Explore service <ArrowUpRight size={16} /></span></div>
        </Link>)}
      </div>
    </div>
  </section>;
}
