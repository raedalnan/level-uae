import { FC } from "react";

const workflowSteps = [
  "Concept Design and Presentation – Initial design presentation and concept development.",
  "Arch 3D Model – Creation of the architectural 3D model.",
  "Structure 3D Model – Development of the structural 3D model.",
  "MEP Model – Integration of the MEP (Mechanical, Electrical, and Plumbing) model.",
  "Validation Reports – Reports to validate the design and models.",
  "Collision Detection and Updates – Identifying and resolving clashes.",
  "Construction Documentation – Preparing construction-ready documents.",
  "Clash-Free Model Drawing Release – Issuing final drawings for execution.",
  "Estimate Update on Clash-Free Model – Updating cost estimates based on coordinated model.",
  "Planning/Scheduling – Planning project phases and schedules.",
  "Project Budget & Cash Flow – Managing budget allocations and flow.",
  "Purchase Request for Procurement – Initiating material procurement requests.",
  "Final Report (BOQ, Estimation, Intend, Planning) – BOQ, planning, and cost estimation documentation.",
  "Project Monitoring and Control – Tracking progress and ensuring compliance.",
];

const BimWorkflow: FC = () => {
  return (
    <section className="px-4 sm:px-6 md:px-8 py-16 bg-white max-w-[1400px] mx-auto">
      {/* Header */}
      <div className="flex justify-center items-center gap-3 mb-8">
        <div className="w-[22px] h-[22px] bg-[#cdb05f] opacity-30" />
        <h2 className="text-xl sm:text-2xl font-playfair font-semibold text-[#19252e] text-center">
          BIM Workflow
        </h2>
      </div>

      {/* Content Layout */}
      <div className="flex flex-col lg:flex-row gap-12 justify-center items-start">
        {/* Left: Workflow List */}
        <div className="relative flex-1 min-w-[280px] max-w-full pl-10 ml-4">
          {/* Vertical line */}
          <div className="absolute top-2 left-2 w-[2px] h-[calc(100%-1rem)] bg-[#cdb05f]" />
          {/* Arrowhead */}
          <div className="absolute bottom-0 left-1 w-0 h-0 border-l-[6px] border-r-[6px] border-t-[8px] border-l-transparent border-r-transparent border-t-[#cdb05f]" />
          
          <ol className="list-decimal text-[0.95rem] leading-7 text-[#333] pl-4">
            {workflowSteps.map((step, i) => {
              const [bold, ...rest] = step.split(" – ");
              return (
                <li key={i} className="mb-5">
                  <strong className="text-[#19252e] font-semibold">{bold}</strong>
                  {rest.length > 0 && <br />}
                  {rest.join(" – ")}
                </li>
              );
            })}
          </ol>
        </div>

        {/* Right: Image */}
        <div className="flex-1 min-w-[280px] max-w-full">
          <img
            src="/workflow.jpg"
            alt="BIM Workflow Diagram"
            className="w-[90%] h-auto rounded-lg mx-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default BimWorkflow;
