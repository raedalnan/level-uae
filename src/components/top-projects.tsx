import DestinationGrid from "@/components/projects-grid";
import SectionHeader from "./section-header";
import Wrapper from "./wrapper";
import Link from "next/link";

export default function TopProjects() {
  return (
    <section>
      <Wrapper>
        <SectionHeader
          className="capitalize"
          subtitle="Our Work"
          title="Recent Projects"
        />
        <Link href="/projects">
          <DestinationGrid />
        </Link>
      </Wrapper>
    </section>
  );
}
