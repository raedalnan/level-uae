import { FC } from "react";

const BimExpertise: FC = () => {
  return (
    <section className="px-4 sm:px-6 md:px-8 py-16 bg-white max-w-[1300px] mx-auto text-center">
      {/* Header */}
      <div className="flex justify-center items-center gap-3 mb-6">
        <div className="w-[22px] h-[22px] bg-[#cdb05f] opacity-30" />
        <h2 className="text-xl sm:text-2xl font-playfair font-semibold text-[#19252e]">
          Expertise and BIM Services
        </h2>
      </div>

      {/* Description */}
      <p className="max-w-[700px] mx-auto mb-12 text-[#444] text-sm sm:text-base leading-relaxed">
        Our expertise in BIM ensures seamless project coordination, accurate 3D modeling, efficient
        clash detection, and optimized construction workflows for superior project outcomes.
        <br />
        Expertise in BIM for precise modeling, seamless coordination, and smarter project execution.
      </p>

      {/* Layout */}
      <div className="flex flex-col lg:flex-row justify-center gap-12">
        {/* Left: Image */}
        <div className="flex-1 min-w-[280px] max-w-full">
          <img
            src="/bim-lifecycle.jpg"
            alt="BIM Services Flow Diagram"
            className="w-full h-auto rounded-lg mx-auto"
          />
        </div>

        {/* Right: Icon Grid */}
        <div className="flex-1 min-w-[280px] bg-[#f9f9f9] grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8 items-center rounded-3xl lg:rounded-r-[3rem] p-6 sm:p-8 mt-8 lg:mt-0">
          {[
            { icon: "fa-lightbulb", label: "Multidisciplinary Solutions" },
            { icon: "fa-graduation-cap", label: "Conceptual Design Mastery" },
            { icon: "fa-bus", label: "Transportation Infrastructure" },
            { icon: "fa-location-dot", label: "Port & Airport Expertise" },
            { icon: "fa-cubes", label: "BIM Proficiency" },
            { icon: "fa-gears", label: "Infrastructure Excellence" },
            { icon: "fa-wifi", label: "Telecom Infrastructure Solutions" },
            { icon: "fa-diagram-project", label: "Project Management" },
            { icon: "fa-ship", label: "Marine Engineering Prowess" },
            { icon: "fa-building", label: "Facility Management Excellence" },
          ].map(({ icon, label }, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-2 text-xs sm:text-sm text-[#444]"
            >
              <i className={`fa-solid ${icon} text-[1.5rem] sm:text-[1.8rem] text-[#cdb05f]`} />
              <span className="text-center">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BimExpertise;
