import { FC } from "react";

const BimReferenceBlocks: FC = () => {
  return (
    <>
      {/* Federated Model */}
      <section className="bg-white px-4 py-16 text-center">
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-[22px] h-[22px] bg-[#5b93aa] opacity-30" />
          <h2 className="text-2xl font-playfair font-semibold text-[#19252e]">
            Federated Model
          </h2>
        </div>
        <div className="mx-auto max-w-[1000px]">
          <img src="/federated.jpg" alt="Federated Model Diagram" className="w-full h-auto" />
        </div>
      </section>

      {/* Reference Workflow */}
      <section className="bg-white px-4 py-16 text-center">
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-[22px] h-[22px] bg-[#5b93aa] opacity-30" />
          <h2 className="text-2xl font-playfair font-semibold text-[#19252e]">
            Reference Workflow Project
          </h2>
        </div>
        <div className="mx-auto max-w-[1100px]">
          <img src="/reference-workflow.jpg" alt="Reference Workflow Project" className="w-full h-auto" />
        </div>
      </section>

      {/* Reference ID */}
      <section className="bg-white px-4 py-16 text-center">
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-[22px] h-[22px] bg-[#5b93aa] opacity-30" />
          <h2 className="text-2xl font-playfair font-semibold text-[#19252e]">
            Reference ID Project
          </h2>
        </div>
        <div className="mx-auto max-w-[1100px]">
          <img src="/reference-id.jpg" alt="Reference ID Project" className="w-full h-auto" />
        </div>
      </section>

      {/* Reference MEP */}
      <section className="bg-white px-4 sm:px-6 md:px-8 py-16">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-[22px] h-[22px] bg-[#5b93aa] opacity-30" />
          <h2 className="text-2xl font-playfair font-semibold text-[#19252e]">
            Reference MEP Project
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-10 items-start">
          {/* Left: Text */}
          <div className="flex-1 text-sm text-[#333] leading-7">
            <p>
              <strong>In the BIM workflow,</strong> each discipline (Architecture, Structure, MEP,
              etc.) develops its model separately and links it into a federated model. These Revit
              links are managed within the PIM (Project Information Model), which serves as a central
              data environment during design and construction phases. Here's how each link contributes
              to the PIM:
            </p>

            <ol className="list-decimal pl-5 my-4 space-y-3">
              <li>
                <strong>AR (Architecture):</strong> Forms the spatial and aesthetic foundation,
                including walls, openings, finishes, and general layouts.
              </li>
              <li>
                <strong>ST (Structure):</strong> Provides all load-bearing systems, including columns,
                beams, slabs, and foundations.
              </li>
              <li>
                <strong>FF (Fire Fighting):</strong> Integrates fire suppression layouts (sprinklers,
                piping) coordinated with ceilings and structure.
              </li>
              <li>
                <strong>LG (Lighting):</strong> Contains lighting fixtures and their control systems,
                coordinated with ceilings and electrical loads.
              </li>
              <li>
                <strong>WS (Water Supply):</strong> Covers domestic cold/hot water systems, risers,
                fixtures, and plumbing layouts.
              </li>
              <li>
                <strong>AC (Air Conditioning):</strong> Provides HVAC layouts, including ductwork,
                diffusers, and mechanical equipment.
              </li>
              <li>
                <strong>DR (Drainage):</strong> Manages all wastewater and storm drainage systems,
                including slopes and pipe sizing.
              </li>
              <li>
                <strong>EL (Electrical):</strong> Includes power distribution, panel boards, conduits,
                and switchgear connections.
              </li>
              <li>
                <strong>SM (Smoke Management):</strong> Coordinates systems for smoke extraction and
                pressure zones per local fire codes.
              </li>
              <li>
                <strong>VE (Ventilation):</strong> Handles air flow systems, ducts, grills, and
                exhausts separate from air conditioning.
              </li>
            </ol>

            <p>
              Each of these links is managed in a structured directory (e.g., BIM 360 or CDE) with
              clear naming conventions and version control. The federated model is used for clash
              detection, coordination, documentation, and compliance with Dubai Municipality BIM
              submission standards.
            </p>
          </div>

          {/* Right: Image */}
          <div className="flex-1 text-center">
            <img
              src="/reference-mep.jpg"
              alt="MEP Model Thumbnails"
              className="w-full max-w-[500px] h-auto mx-auto"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default BimReferenceBlocks;
