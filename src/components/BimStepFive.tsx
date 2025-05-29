import { FC } from "react";

const BimStepFive: FC = () => {
  return (
    <section className="bg-white px-4 sm:px-6 md:px-8 py-16 max-w-[1400px] mx-auto">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* LEFT SIDE */}
        <div className="flex-1 min-w-[280px]">
          {/* Badge */}
          <div className="flex items-center gap-4 mb-6 relative">
            <div className="text-3xl font-bold text-[#19252e] bg-[#cdb05f] rounded-br-xl rounded-tl-xl px-3">
              5
            </div>
            <div className="text-left">
              <div className="text-sm font-semibold text-[#777]">Documentation</div>
              <div className="text-[1.1rem] font-semibold text-[#555] leading-snug">
                Model Deliverables
              </div>
            </div>
            <div className="text-3xl text-[#cdb05f] ml-auto mr-12">
              <i className="fa-solid fa-pen-ruler" />
            </div>
          </div>

          {/* Description */}
          <div className="step-description text-sm text-[#333] space-y-4">
            <h3 className="text-[1.3rem] font-playfair mb-2">Documentation & Model Deliverables</h3>

            <p>
              <strong>Objective:</strong> Extract and prepare all necessary drawings and schedules
              for project documentation.
            </p>

            <p>
              <strong>Extract 2D Drawings</strong> from Revit Models, including plans, sections, and
              elevations.
            </p>

            <p>
              <strong>Generate Schedules & BOQs</strong> (Bill of Quantities) from the model.
            </p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex-1 min-w-[280px] text-sm text-[#333]">
          <ul className="list-none space-y-4 leading-[1.8] mb-6">
            <li>
              <strong>Ensure Compliance with BIM Standards</strong> for drawing production and data
              consistency.
            </li>
            <li>
              <strong>Upload Documentation to ACC/BIM 360</strong> Docs for approval and
              distribution.
            </li>
            <li>
              <strong>Issue Revision-Controlled</strong> Drawings and Reports as per project
              requirements.
            </li>
          </ul>

          <h4 className="text-base font-semibold mb-3">File Formats</h4>
          <ul className="list-none space-y-2 leading-[1.6] text-sm text-[#333]">
            <li>
              <strong>PDF</strong> – Official submission format for all drawings and documentation
            </li>
            <li>
              <strong>DWG/CAD</strong> – Extracted views (some authorities still require DWG)
            </li>
            <li>
              <strong>RVT</strong> – Native Revit model files (e.g., AR, ST, MEP)
            </li>
            <li>
              <strong>NWD/NWC</strong> – Navisworks formats for clash detection & review
            </li>
            <li>
              <strong>IFC</strong> – Optional open-format for interoperability (upon request)
            </li>
            <li>
              <strong>Excel</strong> – For schedules, quantity take-offs, and attribute matrices
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default BimStepFive;
