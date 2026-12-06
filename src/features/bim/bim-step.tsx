import { FC } from "react";

const BimStep: FC = () => {
  return (
    <section className="px-4 sm:px-6 md:px-8 py-16 bg-[#fdfdfd] max-w-[1400px] mx-auto">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* LEFT SIDE */}
        <div className="flex-1 min-w-[280px]">
          {/* Step Badge */}
          <div className="flex items-center gap-4 mb-6 relative">
            <div className="text-3xl font-bold text-[#19252e] bg-[#cdb05f] rounded-br-xl rounded-tl-xl px-3">
              1
            </div>
            <div className="text-[1.1rem] font-semibold text-[#555]">
              <span className="block text-sm text-[#777]">Pre-Start:</span>
              Planning and Project Management
            </div>
            <div className="text-3xl text-[#cdb05f] ml-auto mr-12">
              <i className="fa-solid fa-clipboard-check" />
            </div>
          </div>

          {/* Step Description */}
          <div>
            <h3 className="text-[1.3rem] font-playfair mb-4">
              Pre-Start: Planning and Project Management
            </h3>
            <p className="text-sm text-[#333] mb-4">
              <em>Objective:</em> Define project BIM goals, client requirements & compliance with
              ISO 19650 & Dubai Municipality BIM Mandates. Implement a standardized file management
              system in Autodesk ACC/BIM 360 for collaboration and compliance.
            </p>

            <ul className="list-disc pl-6 space-y-2 text-sm text-[#444] mb-6">
              <li>
                Define project <strong>BIM goals</strong> and client requirements.
              </li>
              <li>
                Align with <strong>ISO 19650</strong> and <strong>Dubai Municipality</strong> regulations.
              </li>
              <li>
                Develop the <strong>BIM Execution Plan (BEP)</strong>.
              </li>
              <li>
                Set <strong>Level of Development (LOD)</strong> per discipline.
              </li>
              <li>
                Conduct <strong>BIM training</strong> and awareness sessions.
              </li>
            </ul>

            <h4 className="font-semibold text-base mb-2">Deliverables:</h4>
            <ul className="list-square pl-5 space-y-2 text-sm text-[#444]">
              <li>BIM Execution Plan (BEP)</li>
              <li>Exchange Information Requirements (EIR)</li>
              <li>Folder Structure & Access Plan</li>
              <li>File Naming Standard</li>
              <li>Initial Model Templates</li>
              <li>Training Records</li>
            </ul>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex-1 min-w-[280px] text-sm text-[#333]">
          <h4 className="font-semibold text-base mb-2">
            Set Up Common Data Environment (CDE)
          </h4>
          <p className="mb-4">
            Set up Autodesk BIM 360 / ACC for centralized project files. Configure roles, access
            rights, and version control. Link CDE with project workflows.
          </p>

          <h5 className="font-semibold mb-1">Create a Standard Folder Structure</h5>
          <pre className="bg-[#f4f4f4] p-6 sm:p-8 font-mono text-[1rem] rounded-lg my-6 overflow-auto whitespace-pre">
{`Project Root Folder
├── 00_Management
│   ├── BEP & EIR
│   └── Meeting Minutes
├── 01_Design
│   ├── Architectural
│   ├── Structural
│   └── MEP
├── 02_Models
│   └── Arch / Struct / MEP
├── 03_Drawings
│   ├── For Review (IR)
│   ├── For Approval (IA)
│   └── For Construction (IFC)
├── 04_Submissions
├── 05_Coordination
├── 06_Construction
└── 07_Handover`}
</pre>


          <h5 className="font-semibold mb-1">Define File Naming Convention</h5>
          <p className="mb-4">
            Follow ISO 19650 and BEP-approved standards.
          </p>

          <h5 className="font-semibold mb-1">File Submission and Approval Workflow</h5>
          <p>
            Use Autodesk’s built-in tools to manage submissions, reviews, and automated notifications.
          </p>
        </div>
      </div>
    </section>
  );
};

export default BimStep;
