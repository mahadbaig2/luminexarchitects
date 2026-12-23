import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceBySlug } from "@/lib/services";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Architecture",
  description:
    "Residential architecture, plot planning, circulation, and exterior massing by Luminex Architects.",
  alternates: { canonical: "/services/architecture" },
};

export default function ArchitectureServicePage() {
  const service = getServiceBySlug("architecture");
  if (!service) notFound();
  return <ServiceDetailTemplate service={service} />;
}
