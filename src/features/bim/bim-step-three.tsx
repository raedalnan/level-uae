import BimStepLayout from "./bim-step-layout";

export default function BimStepThree() {
  return (
    <BimStepLayout
      number={3}
      label="Modeling"
      title="BIM Model Development & Coordination"
      icon="fa-cubes"
      details={
        <>
          <ul className="list-none space-y-4 leading-[1.8]">
            <li>
              <strong>Regularly Sync and Upload Models</strong> to ACC/BIM 360 for version control
              and collaboration.
            </li>
            <li>
              <strong>Ensure Proper Model Linking</strong> and referencing within Revit and ACC/BIM
              360.
            </li>
            <li>
              <strong>Conduct Internal Model Reviews</strong> to check geometry, classification, and
              metadata accuracy.
            </li>
            <li>
              <strong>Perform Initial Clash Avoidance</strong> through internal coordination before
              official clash detection.
            </li>
          </ul>
        </>
      }
    >
      <div className="step-description text-sm text-[#333] space-y-4">
        <h3 className="text-[1.3rem] font-playfair mb-2">
          Modeling: BIM Model Development & Coordination
        </h3>

        <p>
          <strong>Objective:</strong> Develop the BIM model following project specifications,
          ensuring accuracy and interdisciplinary coordination.
        </p>

        <p>
          <strong>Continue Using URS</strong> to maintain file consistency across project teams.
        </p>

        <p>
          Develop Architectural, Structural, and MEP Models based on LOD requirements.
        </p>
      </div>
    </BimStepLayout>
  );
}
