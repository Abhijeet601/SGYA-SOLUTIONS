import type { Metadata } from "next";
import ClientShowcase from "@/components/ClientShowcase";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "Our Clients",
  description: "Meet the organisations associated with SGYA Solution.",
};

export default function ClientsPage() {
  return <>
    <PageIntro eyebrow="Our clients" title="Partnerships built on practical support." intro="We are proud to work with organisations across technology, trading, contracting and safety services." tint="yellow" />
    <ClientShowcase />
  </>;
}
