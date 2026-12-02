import { Mail, MapPin, Phone } from "lucide-react";
import { company } from "@/lib/site";

export default function TopBar() {
  return <div className="hidden border-b border-blue-100 bg-[#F3F7FC] text-slate-600 xl:block">
    <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-6 text-xs">
      <span className="flex items-center gap-2"><MapPin size={14} className="text-[#0069C7]" />Khagaria, Bihar, India</span>
      <span className="flex items-center gap-6">
        <a className="flex items-center gap-2 transition hover:text-[#0069C7]" href={company.phoneHref}><Phone size={14} className="text-[#0069C7]" />{company.phone}</a>
        {company.emails.map((email) => <a key={email} className="flex items-center gap-2 transition hover:text-[#0069C7]" href={`mailto:${email}`}><Mail size={14} className="text-[#0069C7]" />{email}</a>)}
      </span>
    </div>
  </div>;
}
