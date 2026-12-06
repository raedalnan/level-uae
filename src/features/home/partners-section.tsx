import type { Partner } from "./types";
import PartnerItem from "./partner-item";
import Wrapper from "@/components/wrapper";

const partners: Partner[] = [
  {
    id: 1,
    name: "Emaar",
    logo: "/partners/emaar.png",
  },
  {
    id: 2,
    name: "AECOM",
    logo: "/partners/aecom.png",
  },
  {
    id: 3,
    name: "Damac",
    logo: "/partners/damac.png",
  },

  {
    id: 5,
    name: "Hr",
    logo: "/hr.jpg", 
  },
  
];

export default function PartnersSection() {
  return (
    <section className="py-20">
      <h2 className="text-center text-4xl font-bold font-poppins mb-18">Major Clients</h2>
      <Wrapper>
        <div className="flex gap-6 justify-evenly items-center ">
          {partners.map((item) => (
            <PartnerItem key={item.id} partner={item} />
          ))}
        </div>
      </Wrapper>
    </section>
  );
}
