import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Wrapper from '@/components/wrapper';

export default function SubscribeSection() {
  return (
    <section className="pb-10">
      <Wrapper className="">
        <div className="bg-primary rounded-t-2xl rounded-br-2xl px-6 py-20">
          <h3 className="text-navy mx-auto text-center text-2xl leading-[1.4] font-semibold md:w-[75%] md:text-3xl">
            Newsletter preview
          </h3>
          <p className="text-navy mt-3 text-center text-sm">Demo only. No email addresses are collected.</p>
          <div className="mx-auto mt-8 flex flex-col gap-4 sm:flex-row md:w-[50%]">
            <Input type="email" disabled aria-label="Email (demo only)" placeholder="Email" />
            <Button type="button" disabled className="bg-navy text-primary h-12 px-4">Subscribe</Button>
          </div>
        </div>
      </Wrapper>
    </section>
  );
}
