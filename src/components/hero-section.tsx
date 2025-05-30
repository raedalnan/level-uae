import Image from 'next/image';
import Link from 'next/link';
import { Button } from './ui/button';
import Wrapper from './wrapper';

export default function HeroSection() {
  return (
    <section className="">
      <Wrapper>
        <div className="flex min-h-[84vh] flex-col items-center gap-6 md:flex-row">
          <div className="col basis-1/2 py-10">
            <h3 className="text-primary font-poppins text-xl font-bold uppercase">
              BIM-Centered Excellence
            </h3>
            <h1 className="font-volkhov text-navy mt-5 text-3xl leading-[1] font-bold md:text-4xl lg:text-7xl">
              LEVEL Engineering Consultancy
            </h1>
            <p className="mt-8 leading-[1.6]">
              LEVEL is a multidisciplinary engineering consultancy based in Dubai, specializing in
              design-driven and BIM-powered project delivery. We combine architecture, MEP,
              structural expertise, and cutting-edge digital workflows to bring your vision to life
              with precision and innovation.
            </p>
            <div className="mt-9 flex items-center gap-4">
              <Link href="/contact">
                <Button className="cursor-pointer">Find out more</Button>
              </Link>
            </div>
          </div>
          <div className="relative aspect-square h-full w-full basis-1/2">
            <Image fill src="/hero.png" alt={''} />
          </div>
        </div>
      </Wrapper>
    </section>
  );
}
