import Image from "next/image";
import { Button } from "./ui/button";
import Wrapper from "./wrapper";

export default function HeroSection() {
  return (
    <section className="">
      <Wrapper>
        <div className="flex flex-col gap-6 md:flex-row items-center min-h-[84vh] ">
          <div className="col py-10 basis-1/2">
            <h3 className="font-bold uppercase text-primary font-poppins text-4xl">
            BIM
            </h3>
            <h1 className="font-bold font-volkhov text-3xl md:text-4xl lg:text-7xl text-navy leading-[1] mt-5">
            Building Information Modeling
            </h1>
            
          </div>
          <div className="basis-1/2 w-full h-full relative aspect-square">
            <Image fill src="/category-2.png" alt={""} />
          </div>
        </div>
      </Wrapper>
    </section>
  );
}
