"use client";
import { FormEvent, useState } from "react";
import { z } from "zod";
import { company } from "@/lib/site";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid email."),
  phone: z.string().trim().min(7, "Please enter a valid phone number.").regex(/^[+()\-\s\d]+$/, "Please use digits and standard phone punctuation only.").refine((value) => value.replace(/\D/g, "").length >= 7, "Please enter at least 7 digits for your phone number."),
  subject: z.string().trim().max(120, "Keep the subject under 120 characters.").optional(),
  message: z.string().trim().min(10, "Please add a little more detail."),
  website: z.string().max(0).optional(),
});

export default function EnquiryForm({ type = "enquiry" }: { type?: "enquiry" | "quote" }) {
  const [status, setStatus] = useState<{ kind: "error" | "info"; text: string } | null>(null);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    const result = schema.safeParse(data);
    if (!result.success) { setStatus({ kind: "error", text: result.error.issues[0]?.message ?? "Please check the form." }); return; }
    if (result.data.website) return;
    const reference = `SGYA-${Date.now().toString(36).toUpperCase()}`;
    setStatus({ kind: "info", text: `Draft reference ${reference} created locally. The enquiry service is not configured in this build, so nothing was sent or stored. A backend with database storage and email delivery must be connected before submissions can be enabled.` });
  }
  return <form onSubmit={submit} onChange={() => { if (status?.kind === "error") setStatus(null); }} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8" noValidate>
    <div className="grid gap-5 sm:grid-cols-2"><label className="block text-sm font-semibold text-slate-700">Name<input name="name" required autoComplete="name" className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 font-normal outline-none focus:border-[#0069C7]" /></label><label className="block text-sm font-semibold text-slate-700">Email<input name="email" type="email" required autoComplete="email" className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 font-normal outline-none focus:border-[#0069C7]" /></label><label className="block text-sm font-semibold text-slate-700">Phone<input name="phone" type="tel" required autoComplete="tel" className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 font-normal outline-none focus:border-[#0069C7]" /></label><label className="block text-sm font-semibold text-slate-700">{type === "quote" ? "Service or project" : "Subject"}<input name="subject" placeholder={type === "quote" ? "For example, railway signalling" : "What is your enquiry about?"} className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 font-normal outline-none focus:border-[#0069C7]" /></label></div>
    <label className="block text-sm font-semibold text-slate-700">{type === "quote" ? "Tell us about the project" : "How can we help?"}<textarea name="message" required rows={6} className="mt-2 w-full resize-y rounded-lg border border-slate-300 px-4 py-3 font-normal outline-none focus:border-[#0069C7]" /></label>
    <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
    <button type="submit" className="rounded-lg bg-[#0069C7] px-6 py-3.5 font-head font-bold text-white transition hover:bg-[#16832C]">{type === "quote" ? "Request a quote" : "Send enquiry"}</button>
    <p className="text-sm leading-6 text-slate-600">Prefer email? {company.emails.map((email, index) => <span key={email}>{index > 0 && " or "}<a className="font-semibold text-[#0069C7] hover:text-[#16832C]" href={`mailto:${email}`}>{email}</a></span>)}.</p>
    {status && <p role={status.kind === "error" ? "alert" : "status"} className={`rounded-lg px-4 py-3 text-sm ${status.kind === "error" ? "bg-red-50 text-red-700" : "bg-[#FFF8DE] text-slate-700"}`}>{status.text}</p>}
  </form>;
}
