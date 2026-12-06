import BimStepLayout from "./bim-step-layout";

export default function BimStepFour() {
  return (
    <BimStepLayout
      number={4}
      label="Clash Detection"
      title="Issue Tracking (Using ACC/BIM 360)"
      icon="fa-bug-slash"
      tinted
      details={
        <>
          <ul className="list-none space-y-4 leading-[1.8]">
            <li>
              <strong>Generate and Assign Clash Reports</strong> through BIM 360 Issue Tracker for
              resolution.
            </li>
            <li>
              <strong>Coordinate Clash Resolution Meetings</strong> with all disciplines and update
              models accordingly.
            </li>
            <li>
              <strong>Verify Resolved Clashes</strong> and update issue logs in ACC/BIM 360.
            </li>
            <li>
              <strong>Approve and Publish Coordinated Models</strong> after resolving major clashes.
            </li>
          </ul>
        </>
      }
    >
      <div className="step-description text-sm text-[#333] space-y-4">
        <h3 className="text-[1.3rem] font-playfair mb-2">
          Clash Detection & Issue Tracking (Using ACC/BIM 360)
        </h3>

        <p>
          <strong>Objective:</strong> Identify, track, and resolve clashes efficiently through
          Autodesk Construction Cloud (ACC/BIM 360).
        </p>

        <p>
          <strong>Integrate Models</strong> into ACC/BIM 360 Model Coordination Module for clash
          detection.
        </p>

        <p>
          <strong>Run Clash Detection Analysis</strong> using Navisworks & ACC/BIM 360 Model
          Coordination.
        </p>
      </div>
    </BimStepLayout>
  );
}
