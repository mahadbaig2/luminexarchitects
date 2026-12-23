import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceBySlug } from "@/lib/services";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Interior Design",
  description:
    "Spatial interior design, custom joinery, material curation, and lighting direction by Luminex Architects.",
  alternates: { canonical: "/services/interior-design" },
};

export default function InteriorDesignServicePage() {
  const service = getServiceBySlug("interior-design");
  if (!service) notFound();
  return <ServiceDetailTemplate service={service} />;
}
