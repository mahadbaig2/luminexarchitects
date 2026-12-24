import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceBySlug } from "@/lib/services";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Site Supervision",
  description:
    "Site Supervision scope and project inquiries at Luminex Architects.",
  alternates: { canonical: "/services/site-supervision" },
};

export default function ArchitectureServicePage() {
  const service = getServiceBySlug("site-supervision");
  if (!service) notFound();
  return <ServiceDetailTemplate service={service} />;
}
