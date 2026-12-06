import Image from "next/image";

const BimBenefits = () => {
  return (
    <section className="bim-benefits font-['Segoe_UI']">
      <div className="bim-hero relative w-full overflow-hidden">
        <Image
          src="/bim-benefits-bg.jpg"
          alt="Efficiency and Innovation Background"
          width={1920}
          height={1080}
          className="w-full h-auto block"
        />
        <div className="bim-overlay-text absolute bottom-1 left-1/2 transform -translate-x-1/2 bg-[rgba(9,32,52,0.85)] px-8 py-12 rounded-xl text-white text-center">
          <h2 className="m-0 text-2xl font-bold leading-snug">
            EFFICIENCY AND INNOVATION:<br />BIM'S BENEFITS IN CONSTRUCTION
          </h2>
        </div>
      </div>

      <div className="bim-content max-w-[1200px] mx-auto my-16 px-4">
        <h3 className="text-left text-2xl font-bold mb-8 text-black">
          TECHNOLOGY & INNOVATION
        </h3>

        <div className="timeline flex justify-between items-start relative max-w-[900px] mx-auto pt-8 mb-24 h-[60px]">
          <div className="dot-label relative text-center flex-1 text-sm mt-[35px]">
            CUTTING-EDGE TECHNOLOGY EMPHASIS
            <div className="w-[18px] h-[18px] bg-black rounded-full absolute -top-[35px] left-1/2 transform -translate-x-1/2 z-[1]" />
          </div>
          <div className="dot-label relative text-center flex-1 text-sm mt-[35px]">
            BIM SOFTWARE EXPERTISE
            <div className="w-[18px] h-[18px] bg-black rounded-full absolute -top-[35px] left-1/2 transform -translate-x-1/2 z-[1]" />
          </div>
          <div className="dot-label relative text-center flex-1 text-sm mt-[35px]">
            IOT, AI, VR, AR INTEGRATION
            <div className="w-[18px] h-[18px] bg-black rounded-full absolute -top-[35px] left-1/2 transform -translate-x-1/2 z-[1]" />
          </div>
          <div className="dot-label relative text-center flex-1 text-sm mt-[35px]">
            STREAMLINED WORKFLOWS
            <div className="w-[18px] h-[18px] bg-black rounded-full absolute -top-[35px] left-1/2 transform -translate-x-1/2 z-[1]" />
          </div>
          <div className="absolute top-10 left-0 right-0 h-[2px] bg-black z-0" />
        </div>

        <div className="columns flex justify-between gap-8 flex-wrap mt-8">
          {[...Array(4)].map((_, colIdx) => (
            <ul key={colIdx} className="flex-1 min-w-[200px] list-disc list-inside text-[0.95rem] leading-[1.8]">
              {[
                [
                  "Innovation Integration",
                  "Research & Development",
                  "Adaptive Approach",
                  "Industry Collaboration",
                  "Training & Skill Development",
                  "Client-Centric Innovation",
                  "Tested Solution",
                  "Future-Ready Vision",
                ],
                [
                  "Mastery in Multiple Platforms",
                  "Comprehensive Modeling",
                  "Interoperability Mastery",
                  "Clash Detection",
                  "Collaborative Environment",
                  "Customization",
                  "Stay Abreast of Updates",
                  "Certifications & Training",
                ],
                [
                  "IoT Implementation",
                  "AI for Predictive Analysis",
                  "VR/AR Visualization",
                  "Data-Driven Decision Making",
                  "Efficiency Improvement",
                  "Enhanced Collaboration",
                  "Innovation in Problem-Solving",
                  "Client Engagement & Satisfaction",
                ],
                [
                  "Precision through Integration",
                  "Error Minimization",
                  "Collaborating",
                  "Efficiency Boost",
                  "Cross-Departmental Coordination",
                  "Automated Processes",
                  "Real-Time Data Access",
                  "Continuous Improvement Culture",
                ],
              ][colIdx].map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BimBenefits;
