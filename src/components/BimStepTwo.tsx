import { FC } from "react";

const BimStepTwo: FC = () => {
  return (
    <section className="bg-[#cdb05f38] px-4 sm:px-6 md:px-8 py-16 max-w-[1400px] mx-auto">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* LEFT SIDE */}
        <div className="flex-1 min-w-[280px]">
          <div className="flex items-center gap-4 mb-6 relative">
            <div className="text-3xl font-bold text-[#19252e] bg-[#cdb05f] rounded-br-xl rounded-tl-xl px-3">
              2
            </div>

            <div className="text-left">
              <div className="text-sm font-semibold text-[#777]">Setting Files</div>
              <div className="text-[1.1rem] font-semibold text-[#555] leading-snug">
                Organization & Model Structuring
              </div>
            </div>

            <div className="text-3xl text-[#cdb05f] ml-auto mr-12">
              <i className="fa-solid fa-gears" />
            </div>
          </div>

          <div className="step-description text-sm text-[#333] space-y-4">
            <h3 className="text-[1.3rem] font-playfair mb-2">
              Setting Files: BIM File Organization & Model Structuring
            </h3>

            <p>
              <strong>Objective:</strong> Prepare the necessary project files, models, and
              references for accurate BIM coordination.
            </p>

            <p>
              <strong>Implement URS</strong> (Unique Reference System) for standardizing project
              file referencing.
            </p>

            <p>
              <strong>Set Up Revit Models</strong> with precise coordinates aligned with site
              conditions.
            </p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex-1 min-w-[280px] text-sm text-[#333]">
          <ul className="list-none space-y-4 leading-[1.8]">
            <li>
              <strong>Upload and Manage Linked</strong> Models in ACC/BIM 360, ensuring proper
              referencing within the main model.
            </li>
            <li>
              <strong>Validate External References</strong> & Linked Models for consistency with
              project coordination requirements.
            </li>
            <li>
              <strong>Perform Quality Control Checks</strong> on initial models to confirm
              compliance with project standards.
            </li>
            <li>
              <strong>Model Segregation</strong> by discipline (Architectural, Structural, MEP,
              etc.) to maintain clarity.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default BimStepTwo;
