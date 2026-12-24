import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceBySlug } from "@/lib/services";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Construction Services",
  description:
    "Construction Services scope and project inquiries at Luminex Architects.",
  alternates: { canonical: "/services/construction" },
};

export default function ArchitectureServicePage() {
  const service = getServiceBySlug("construction");
  if (!service) notFound();
  return <ServiceDetailTemplate service={service} />;
}
