import { FC } from "react";

const AssetManagement: FC = () => {
  return (
    <section className="bg-white px-4 py-16 text-center">
      {/* Heading */}
      <div className="flex items-center justify-center gap-3 mb-8">
        <div className="w-[22px] h-[22px] bg-[#5b93aa] opacity-30" />
        <h2 className="text-2xl font-semibold text-[#19252e]">Asset Management</h2>
      </div>

      {/* Row 1 */}
      <div className="mb-12">
        <h3 className="text-base font-semibold text-[#333] mb-6">
          Python scripts, dynamo graphs, Revit model developed
        </h3>
        <div className="flex flex-wrap justify-center gap-6">
          <img src="/python.jpg" alt="Python Script" className="w-40 rounded-md shadow-md" />
          <img src="/dynamo-1.jpg" alt="Dynamo Graph" className="w-40 rounded-md shadow-md" />
          <img src="/revit-visual.jpg" alt="Revit Model" className="w-40 rounded-md shadow-md" />
        </div>
      </div>

      {/* Row 2 */}
      <div className="mb-12">
        <h3 className="text-base font-semibold text-[#333] mb-6">Clash Reduction Matrix</h3>
        <div className="flex flex-wrap justify-center gap-6">
          <div className="flex flex-col items-center max-w-[180px]">
            <img src="/clash-venn.jpg" alt="Interdisciplinary Clash Detection" className="w-40 rounded-md shadow-md" />
            <p className="text-xs text-[#2f4f4f] mt-2">Interdisciplinary clash detection</p>
          </div>
          <div className="flex flex-col items-center max-w-[180px]">
            <img src="/clash-matrix.jpg" alt="Clash Detection Matrix" className="w-40 rounded-md shadow-md" />
            <p className="text-xs text-[#2f4f4f] mt-2">Clash Detection Matrix</p>
          </div>
          <div className="flex flex-col items-center max-w-[180px]">
            <img src="/navisworks.jpg" alt="Navisworks Clash Results" className="w-40 rounded-md shadow-md" />
            <p className="text-xs text-[#2f4f4f] mt-2">Navisworks Clash Tests</p>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="relative max-w-4xl mx-auto mb-24 pt-10 h-[60px]">
        <div className="absolute top-[40px] left-0 right-0 h-[2px] bg-black z-0" />
        <div className="flex justify-between items-start text-[0.85rem] mt-[35px]">
          {['Element Classification', 'COBie data', 'IFC Parameters', 'AWARE', 'IDP'].map((label, i) => (
            <div key={i} className="relative text-center flex-1">
              <div className="absolute top-[-43px] left-1/2 transform -translate-x-1/2 w-[18px] h-[18px] bg-black rounded-full z-10" />
              {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AssetManagement;
