import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Wrapper from '@/components/wrapper';

export default function SubscribeSection() {
  return (
    <section className="pb-10">
      <Wrapper className="">
        <div className="bg-primary rounded-t-2xl rounded-br-2xl px-6 py-20">
          <h3 className="text-navy mx-auto text-center text-2xl leading-[1.4] font-semibold md:w-[75%] md:text-3xl">
            Subscribe to get information, latest news and other interesting offers about Level
            Design Consultancy
          </h3>
          <form
            action="https://formspree.io/f/xgvywknp"
            method="POST"
            className="mx-auto mt-18 flex flex-col gap-4 sm:flex-row md:w-[50%]"
          >
            <Input type="email" className="" name="email" placeholder="Email" required />
            <Button className="bg-navy text-primary h-12 px-4 hover:bg-gray-100">Subscribe</Button>
          </form>
        </div>
      </Wrapper>
    </section>
  );
}
