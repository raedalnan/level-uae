import BimStepLayout from "./bim-step-layout";

export default function BimStepTwo() {
  return (
    <BimStepLayout
      number={2}
      label="Setting Files"
      title="Organization & Model Structuring"
      icon="fa-gears"
      tinted
      details={
        <>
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
        </>
      }
    >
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
    </BimStepLayout>
  );
}
