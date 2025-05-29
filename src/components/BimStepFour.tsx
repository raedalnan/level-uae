import { FC } from "react";

const BimStepFour: FC = () => {
  return (
    <section className="bg-[#cdb05f38] px-4 sm:px-6 md:px-8 py-16 max-w-[1400px] mx-auto">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* LEFT SIDE */}
        <div className="flex-1 min-w-[280px]">
          <div className="flex items-center gap-4 mb-6 relative">
            <div className="text-3xl font-bold text-[#19252e] bg-[#cdb05f] rounded-br-xl rounded-tl-xl px-3">
              4
            </div>

            <div className="text-left">
              <div className="text-sm font-semibold text-[#777]">Clash Detection</div>
              <div className="text-[1.1rem] font-semibold text-[#555] leading-snug">
                Issue Tracking (Using ACC/BIM 360)
              </div>
            </div>

            <div className="text-3xl text-[#cdb05f] ml-auto mr-12">
              <i className="fa-solid fa-bug-slash" />
            </div>
          </div>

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
        </div>

        {/* RIGHT SIDE */}
        <div className="flex-1 min-w-[280px] text-sm text-[#333]">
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
        </div>
      </div>
    </section>
  );
};

export default BimStepFour;
