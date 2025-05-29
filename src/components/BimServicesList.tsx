import { FC } from "react";

const serviceColumns = [
  {
    title: "Architecture and Interior Design",
    items: [
      "BIM for Concept to Construction",
      "BIM for LOD 300–400 Modeling",
      "BIM for Multi-Disciplinary Coordination",
      "BIM for Clash-Free Documentation",
      "BIM for Interior Fit-Outs and FF&E",
      "BIM for Material Schedules & Visualization",
      "BIM for Dubai Municipality Compliance",
      "BIM for 5D Quantity Take-Offs",
    ],
  },
  {
    title: "Design and Visualization",
    items: [
      "BIM for Architecture/ID",
      "BIM for Clash Detection",
      "BIM for Design Optimization",
      "BIM for Virtual Design and Construction (VDC)",
      "BIM for Simulation and Testing",
      "BIM for Design Validation",
      "BIM for Quality Assurance",
    ],
  },
  {
    title: "Construction and Project Management",
    items: [
      "BIM for Construction Scheduling",
      "BIM for Construction Sequencing (4D)",
      "BIM for Construction Cost Control",
      "BIM for Cost Estimation",
      "BIM for Construction Simulation (5D)",
      "BIM for Project Management",
      "BIM for Lean Construction",
      "BIM for Safety Planning",
    ],
  },
  {
    title: "Data Management and Analysis",
    items: [
      "BIM for Data Management",
      "BIM for Information Modeling",
      "BIM for Monitoring Performance",
      "BIM for Decision-Making",
      "BIM for Material Selection",
    ],
  },
  {
    title: "Coordination and Collaboration",
    items: [
      "BIM for Coordination",
      "BIM for Collaborative Design",
      "BIM for Stakeholder Engagement",
      "BIM for Procurement Coordination",
      "BIM for Cloud Collaboration",
      "BIM for Site Coordination",
    ],
  },
  {
    title: "Structural and MEP Systems",
    items: [
      "BIM for Structural Design",
      "BIM for Infrastructure",
      "BIM for MEP Design",
      "BIM for Fire Safety Design",
      "BIM for HVAC Systems",
      "BIM for Electrical & Plumbing",
      "BIM for System Integrity Testing",
    ],
  },
  {
    title: "Specialized BIM Services",
    items: [
      "BIM for Urban Planning",
      "BIM for Site Selection",
      "BIM for Asset Lifecycle",
      "BIM for Health, Safety & Environment",
      "BIM for Green Certification",
      "BIM for Walkthroughs",
      "BIM for Client Reporting",
    ],
  },
  {
    title: "Facility Management",
    items: [
      "BIM for FM Integration",
      "BIM for Maintenance Scheduling",
      "BIM for Asset Management",
      "BIM for Post-Occupancy Evaluation",
      "BIM for Real-Time Data",
      "BIM for Building System Integration",
      "BIM for Smart Buildings",
    ],
  },
  {
    title: "Construction Tech & Digital Tools",
    items: [
      "BIM for Digital Twin",
      "BIM for AR / VR",
      "BIM for Laser Scanning",
      "BIM for Digital Fabrication",
      "BIM for Site Design",
    ],
  },
  {
    title: "Training and Implementation",
    items: [
      "BIM Training for Design Teams",
      "BIM Training for Managers",
      "BIM Software Support",
      "BIM Execution Plan (BEP)",
      "BIM Standards Training",
      "BIM for ISO 19650 Implementation",
      "Workflow Integration",
      "Ongoing BIM Support",
    ],
  },
];

const BimServicesList: FC = () => {
  return (
    <section className="px-4 sm:px-6 md:px-8 py-16 bg-[#f9f9f9] max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-center gap-3 mb-8">
        <div className="w-[22px] h-[22px] bg-[#cdb05f] opacity-30" />
        <h2 className="text-xl sm:text-2xl font-playfair font-semibold text-[#19252e]">
          BIM Services
        </h2>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {serviceColumns.map((col, i) => (
          <div key={i} className="service-column text-left">
            <h3 className="text-[1.1rem] font-semibold text-[#19252e] mb-2">
              {col.title}
            </h3>
            <ul className="list-none p-0 mb-8">
              {col.items.map((item, j) => (
                <li key={j} className="text-[0.95rem] text-[#444] mb-2">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BimServicesList;

