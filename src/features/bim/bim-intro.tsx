import { FC } from "react";

const steps = [
  {
    title: "BEP",
    desc: "BIM Execution Plan\nScope\nCirculate",
  },
  {
    title: "CDE",
    desc: "Common Data\nEnvironment\nNetwork/Cloud",
  },
  {
    title: "TEAM",
    desc: "Expert BIM Team",
  },
  {
    title: "AWARE",
    desc: "BIM Awareness",
  },
  {
    title: "IDP",
    desc: "Information Delivery\nPlan\nTIDP & MIDP",
  },
];

const BimIntro: FC = () => {
  return (
    <section className="px-4 sm:px-6 md:px-8 py-16 bg-white max-w-[1400px] mx-auto">
      <div className="flex flex-col lg:flex-row gap-12 items-center justify-center">
        {/* Left: Image */}
        <div className="flex-1 min-w-[100px] max-w-[400px] mx-auto">
          <img
            src="/bim-building.jpg"
            alt="BIM Tower Model"
            className="w-full h-auto rounded-lg shadow-lg"
          />
        </div>

        {/* Right: Text + Steps */}
        <div className="flex-1 min-w-[280px] max-w-60% text-center">
          <h2 className="text-[2rem] sm:text-[2.5rem] font-bold text-[#5b5041]">BIM FLOW</h2>
          <h4 className="text-sm sm:text-base text-[#8e8e8e] mb-8 tracking-wide">
            STEP BY STEP
          </h4>

          {/* Timeline */}
          <div className="flex flex-wrap justify-center gap-8 mb-8">
            {steps.map((step, i) => (
              <div
                key={i}
                className="flex flex-col items-center max-w-[140px] text-center"
              >
                <div className="w-2.5 h-2.5 bg-[#222] rounded-full mb-2" />
                <div className="text-[0.9rem] font-semibold text-[#333]">{step.title}</div>
                <div className="text-[0.8rem] text-[#666] leading-snug whitespace-pre-line mt-1">
                  {step.desc}
                </div>
              </div>
            ))}
          </div>

          {/* Subtext */}
          <p className="text-[0.9rem] text-[#777] max-w-[500px] mx-auto">
            Streamlining every stage of the project lifecycle with a precise and collaborative BIM
            workflow—from concept to completion. Delivering accuracy, efficiency, and smarter
            decision-making.
          </p>
        </div>
      </div>
    </section>
  );
};

export default BimIntro;
