import { FC } from "react";

const BimStepSix: FC = () => {
  return (
    <section className="bg-[#cdb05f38] px-4 sm:px-6 md:px-8 py-16 max-w-[1400px] mx-auto">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* LEFT SIDE */}
        <div className="flex-1 min-w-[280px]">
          {/* Badge */}
          <div className="flex items-center gap-4 mb-6 relative">
            <div className="text-3xl font-bold text-[#19252e] bg-[#cdb05f] rounded-br-xl rounded-tl-xl px-3">
              6
            </div>
            <div className="text-left">
              <div className="text-sm font-semibold text-[#777]">Model</div>
              <div className="text-[1.1rem] font-semibold text-[#555] leading-snug">
                Handover & Future Use
              </div>
            </div>
            <div className="text-3xl text-[#cdb05f] ml-auto mr-12">
              <i className="fa-solid fa-file-export" />
            </div>
          </div>

          {/* Description */}
          <div className="step-description text-sm text-[#333] space-y-4">
            <h3 className="text-[1.3rem] font-playfair mb-2">Model Handover & Future Use</h3>

            <p>
              <strong>Objective:</strong> Deliver the final BIM model for construction, facility
              management, or asset operation.
            </p>
            <p>
              <strong>Finalize and Validate the As-Built Model</strong> with contractor updates.
            </p>
            <p>
              <strong>Ensure the Model is FM-Ready</strong> (if required) by integrating COBie and
              asset data.
            </p>
            <p>
              <strong>Submit Final Model & Documentation</strong> through ACC/BIM 360 for client
              approval.
            </p>
            <p>
              <strong>Archive the Project</strong> in ACC/BIM 360 for future reference and
              operational use.
            </p>

            <h4 className="text-base font-semibold mt-6">BIM Handover Phase</h4>
            <ul className="list-disc pl-6 space-y-2 text-sm">
              <li>
                <strong>As-Built Model:</strong> Reflecting the constructed state with all changes.
              </li>
              <li>
                <strong>O&M Handover:</strong> For facility management (equipment manuals,
                schedules).
              </li>
              <li>
                <strong>Construction Handover:</strong> Model and data handed over at completion.
              </li>
            </ul>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex-1 min-w-[280px] text-sm text-[#333] space-y-6">
          <div>
            <h4 className="font-semibold mb-1">Project Closeout</h4>
            <p>
              Full model, drawings, and documents at project completion, often per ISO 19650 or
              client standards.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-1">Performance Handover</h4>
            <p>Includes performance data (energy, systems) and building efficiency reports.</p>
          </div>

          <div>
            <h4 className="font-semibold mb-1">Digital Twin</h4>
            <p>A continuously updated model for building management and monitoring.</p>
          </div>

          <div>
            <h4 className="font-semibold mb-1">Final Record Set</h4>
            <p>Set of accurate drawings, models, and documents for long-term reference.</p>
          </div>

          <div>
            <h4 className="font-semibold mb-3">The main submitted files typically include:</h4>
            <ul className="list-none space-y-2 leading-[1.6] text-sm text-[#333]">
              <li>
                <strong>BIM Model Files:</strong> RVT, IFC, NWD files stored in ACC/BIM 360
              </li>
              <li>
                <strong>As-Built Drawings:</strong> Final versions in PDF/DWG on the cloud
              </li>
              <li>
                <strong>Asset Data:</strong> Manuals, warranty, schedules linked to BIM
              </li>
              <li>
                <strong>Clash Detection Reports:</strong> Coordination logs from Navisworks
              </li>
              <li>
                <strong>O&M Manuals:</strong> PDF or integrated into the BIM for FM
              </li>
              <li>
                <strong>Project Documentation:</strong> Inspection records, contract docs, and
                revisions
              </li>
              <li>
                <strong>Performance Data:</strong> Reports on energy, usage, sustainability
              </li>
              <li>
                <strong>Digital Twin Data:</strong> For real-time monitoring (if applicable)
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BimStepSix;
