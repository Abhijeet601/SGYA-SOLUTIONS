import { Mail, MapPin, Phone } from "lucide-react";
import { company } from "@/lib/site";

export default function TopBar() {
  return <div className="hidden bg-[#0069C7] text-white md:block">
    <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-6 text-xs">
      <span className="flex items-center gap-2"><MapPin size={14} className="text-[#FFBF00]" />Khagaria, Bihar, India</span>
      <span className="flex items-center gap-6">
        <a className="flex items-center gap-2 hover:text-[#FFBF00]" href={company.phoneHref}><Phone size={14} />{company.phone}</a>
        <a className="flex items-center gap-2 hover:text-[#FFBF00]" href={`mailto:${company.email}`}><Mail size={14} />{company.email}</a>
      </span>
    </div>
  </div>;
}
