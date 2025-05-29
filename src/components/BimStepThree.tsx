import { FC } from "react";

const BimStepThree: FC = () => {
  return (
    <section className="bg-white px-4 sm:px-6 md:px-8 py-16 max-w-[1400px] mx-auto">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* LEFT SIDE */}
        <div className="flex-1 min-w-[280px]">
          <div className="flex items-center gap-4 mb-6 relative">
            <div className="text-3xl font-bold text-[#19252e] bg-[#cdb05f] rounded-br-xl rounded-tl-xl px-3">
              3
            </div>

            <div className="text-left">
              <div className="text-sm font-semibold text-[#777]">Modeling</div>
              <div className="text-[1.1rem] font-semibold text-[#555] leading-snug">
                BIM Model Development & Coordination
              </div>
            </div>

            <div className="text-3xl text-[#cdb05f] ml-auto mr-12">
              <i className="fa-solid fa-cubes" />
            </div>
          </div>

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
        </div>

        {/* RIGHT SIDE */}
        <div className="flex-1 min-w-[280px] text-sm text-[#333]">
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
        </div>
      </div>
    </section>
  );
};

export default BimStepThree;
