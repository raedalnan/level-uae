import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href={"/"} className="relative aspect-square block w-20 h-10">
      <div className="px-2 py-1 flex justify-center items-center">
      {/* <div className="flex flex-col items-center p-2  bg-gray-100 leading-[1.2]">
        <div className="text-[clamp(1.4rem,2.3vw,1.3rem)] font-[400] tracking-[0.3rem] bg-gradient-to-r from-[#e4c781] via-[#cdb05f] to-[#e4c781] bg-clip-text text-transparent font-['Playfair_Display'] mb-[0.1rem]">
          LEVEL
        </div>
        <div className="text-[#ccc] text-[clamp(0.4rem,0.8vw,0.5rem)] tracking-[0.2rem] font-[400] whitespace-nowrap text-center font-['Playfair_Display']">
          DESIGN&nbsp;CONSULTANC
        </div>
      </div> */}
      <Image src="/logo.jpg" alt="Logo" className=" object-cover" width={100} height={100} />
    </div>
    </Link>
  );
}
