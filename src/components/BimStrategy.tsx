import { FC } from "react";

const BimStrategy: FC = () => {
  return (
    <section className="flex flex-col px-8 py-16 max-w-6xl mx-auto bg-white">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-10 h-10 text-4xl text-[#19252e]">
          <i className="fa-solid fa-chess-rook" />
        </div>
        <h2 className="text-2xl font-semibold font-playfair text-[#19252e]">
          BIM STRATEGY
        </h2>
      </div>

      <div className="space-y-6 text-[1.05rem] leading-7 text-[#333]">
        <p>
          <strong className="text-[#19252e] font-semibold">At LEVEL</strong>, we are redefining the
          role of <strong className="text-[#19252e] font-semibold">Building Information Modeling (BIM)</strong> in the construction industry by delivering advanced,
          data-driven solutions that enhance efficiency, accuracy, and project outcomes. As a
          forward-thinking engineering consultancy based in Dubai, we specialize in implementing BIM
          beyond just 3D modeling, integrating it into the entire project lifecycle to drive
          intelligent decision-making and seamless coordination.
        </p>
        <p>
          Our team of seasoned professionals brings deep expertise in architectural, structural, and
          MEP disciplines, ensuring a holistic approach to <strong className="text-[#19252e] font-semibold">BIM implementation</strong>. With a profound understanding of the
          unique challenges and regulatory requirements of the Dubai and MENA market, we provide
          tailored solutions that align with local standards while incorporating global best
          practices.
        </p>
        <p>
          At LEVEL, our BIM capabilities extend far beyond visualization. We excel in spatial
          coordination, clash detection, <strong className="text-[#19252e] font-semibold">4D construction</strong> sequencing, <strong className="text-[#19252e] font-semibold">5D cost estimation</strong>, and digital project
          management. Leveraging cutting-edge technology and industry-leading software, we empower
          clients with accurate, data-rich models that streamline workflows, reduce risks, and
          optimize resource allocation.
        </p>
        <p>
          Our commitment to excellence is driven by a fusion of local expertise and a vast network
          of international resources. By staying at the forefront of technological advancements and
          adhering to ISO 19650 standards, we ensure that every project benefits from the most
          sophisticated BIM methodologies available.
        </p>
        <p>
          With LEVEL as your <strong className="text-[#19252e] font-semibold">BIM partner</strong>, you gain a competitive edge in delivering high-quality, future-ready
          projects. Whether you’re an architect, engineer, contractor, or developer, our goal is to
          transform your vision into reality through precision-driven BIM strategies that redefine
          efficiency and innovation.
        </p>
      </div>
    </section>
  );
};

export default BimStrategy;
