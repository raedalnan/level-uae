import type { ReactNode } from "react";

type BimStepLayoutProps = {
  number: number;
  label: string;
  title: string;
  icon: string;
  tinted?: boolean;
  detailsClassName?: string;
  details: ReactNode;
  children: ReactNode;
};

export default function BimStepLayout({
  number,
  label,
  title,
  icon,
  tinted = false,
  detailsClassName = "",
  details,
  children,
}: BimStepLayoutProps) {
  return (
    <section className={`${tinted ? "bg-[#cdb05f38]" : "bg-white"} px-4 sm:px-6 md:px-8 py-16 max-w-[1400px] mx-auto`}>
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="flex-1 min-w-[280px]">
          <div className="flex items-center gap-4 mb-6 relative">
            <div className="text-3xl font-bold text-[#19252e] bg-[#cdb05f] rounded-br-xl rounded-tl-xl px-3">
              {number}
            </div>
            <div className="text-left">
              <div className="text-sm font-semibold text-[#777]">{label}</div>
              <div className="text-[1.1rem] font-semibold text-[#555] leading-snug">
                {title}
              </div>
            </div>
            <div className="text-3xl text-[#cdb05f] ml-auto mr-12">
              <i className={`fa-solid ${icon}`} />
            </div>
          </div>
          {children}
        </div>
        <div className={`flex-1 min-w-[280px] text-sm text-[#333] ${detailsClassName}`}>
          {details}
        </div>
      </div>
    </section>
  );
}
