import BimStepLayout from "./bim-step-layout";

export default function BimStepSix() {
  return (
    <BimStepLayout
      number={6}
      label="Model"
      title="Handover & Future Use"
      icon="fa-file-export"
      tinted
      detailsClassName="space-y-6"
      details={
        <>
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
        </>
      }
    >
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
    </BimStepLayout>
  );
}
