import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getServiceBySlug } from "@/lib/services";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "3D Visualization",
  description:
    "Photorealistic 3D architectural renders and walkthroughs by Luminex Architects.",
  alternates: { canonical: "/services/3d-visualization" },
};

export default function VisualizationServicePage() {
  const service = getServiceBySlug("3d-visualization");
  if (!service) notFound();
  return <ServiceDetailTemplate service={service} />;
}
