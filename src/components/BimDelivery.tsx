import { FC } from "react";

const BimDelivery: FC = () => {
  return (
    <section className="px-8 py-16 bg-[#f9f9f9] max-w-[1200px] mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-10">
        <div className="w-6 h-6 bg-[#cdb05f] opacity-30" />
        <h2 className="text-2xl font-playfair font-semibold text-[#19252e]">
          BIM Powers Everything We Build{" "}
          <span className="font-normal text-[#8e794a] text-[1.2rem]">at LEVEL</span>
        </h2>
      </div>

      {/* Columns */}
      <div className="flex flex-wrap gap-10">
        {/* Left Column */}
        <div className="flex-1 min-w-[300px] max-w-full">
          <p className="text-[#333] text-[1rem] leading-7 mb-5">
            <strong className="text-[#19252e] font-semibold">At LEVEL</strong>, we redefine the way
            buildings are designed, constructed, and operated through the power of{" "}
            <strong className="text-[#19252e] font-semibold">Building Information Modeling (BIM)</strong>. BIM is more than just a 3D tool — it's a transformative process that
            integrates every piece of project data into a single, intelligent model. By harnessing
            the full potential of BIM, we ensure faster, more cost-effective project delivery, with
            enhanced accuracy and collaboration.
          </p>

          <div className="mb-5">
            <h3 className="text-[1.3rem] font-playfair text-[#19252e] mt-8 mb-2">
              From Concept to Completion: A Unified Approach
            </h3>
            <p className="text-[#333] text-[1rem] leading-7">
              We transform traditional 2D designs into fully immersive, collaborative 3D
              environments, providing a single source of truth for all project information. This
              process not only ensures that all project data is structured and accessible, but also
              facilitates better decision-making, improves design quality, and ensures compliance
              with industry standards.
            </p>
          </div>

          <div className="mb-5">
            <h3 className="text-[1.3rem] font-playfair text-[#19252e] mt-8 mb-2">
              Elevating Project Delivery Across the Lifecycle
            </h3>
            <p className="text-[#333] text-[1rem] leading-7">
              At LEVEL, we leverage BIM to manage data throughout the entire project lifecycle — from
              the initial design phase to procurement, construction, and beyond into facilities
              management. This holistic approach empowers all project stakeholders to collaborate
              seamlessly, manage change effectively, avoid costly errors, and drive innovation to
              achieve sustainable, high-performance buildings.
            </p>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex-1 min-w-[300px] max-w-full">
          <h3 className="text-[1.4rem] font-playfair text-[#19252e] font-semibold mb-4">
            Our BIM Expertise
          </h3>

          <p className="text-[#333] text-[1rem] leading-7 mb-5">
            As BIM experts, we offer a comprehensive range of services across multiple disciplines,
            ensuring a tailored approach to every project. Our services include:
          </p>

          <p className="text-[#333] text-[1rem] leading-7 mb-5">
            We offer comprehensive Building Information Modeling (BIM) services across all stages of
            development — from <strong className="text-[#19252e] font-semibold">LOD 100 to LOD 500</strong>. Our approach focuses on enhancing both the geometric precision and
            the data richness of the model throughout the project lifecycle.
          </p>

          <p className="text-[#333] text-[1rem] leading-7 mb-5">
            By integrating detailed information and evolving the model progressively, we ensure that
            each project phase — from concept to construction and facility management — is fully
            coordinated, efficient, and aligned with the highest industry standards.
          </p>

          <p className="text-[#333] text-[1rem] leading-7 mb-5">
            Our expertise in BIM empowers stakeholders with clear visualization, accurate
            documentation, and informed decision-making, ultimately driving project success.
          </p>

          <div className="mb-5">
            <h4 className="text-[1.1rem] font-playfair text-[#19252e] mt-6 mb-2">Consulting</h4>
            <p className="text-[#333] text-[1rem] leading-7">
              Offering strategic guidance and insights on BIM implementation, ensuring alignment with
              industry best practices and standards.
            </p>
          </div>

          <div className="mb-5">
            <h4 className="text-[1.1rem] font-playfair text-[#19252e] mt-6 mb-2">
              Transforming the Future of Construction
            </h4>
            <p className="text-[#333] text-[1rem] leading-7">
              At LEVEL, we are dedicated to pushing the boundaries of BIM. Our goal is to implement
              BIM up to Spatial Coordination and Clash Detection, ensuring maximum efficiency in every
              project. As we move toward full compliance with ISO 19650, we are committed to setting
              new standards in the industry for project delivery, sustainability, and innovation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BimDelivery;
