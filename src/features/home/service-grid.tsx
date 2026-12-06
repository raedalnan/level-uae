import type { Service } from "./types";
import ServiceCard from "./service-card";

const services: Service[] = [
  {
    id: 1,
    icon: "/category-1.webp",
    title: "Architectural Design Projects",
    description: "Explore LEVEL’s design-led portfolio including residential, commercial, and mixed-use developments. Creativity meets context in every concept.",
  },
  {
    id: 2,
    icon: "/category-2.webp",
    title: "BIM & Engineering Projects",
    description: "Discover projects executed using BIM technologies, clash-free modeling, 4D/5D simulation, and digital twin handover for operational readiness.",
  }
];

export default function ServiceGrid() {
  return (
    <div className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-6">
      {services.map((item) => (
        <ServiceCard key={item.id} service={item} />
      ))}
    </div>
  );
}
