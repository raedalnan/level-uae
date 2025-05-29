import { Partner } from "@/lib/types";
import PartnerItem from "./partner-item";
import Wrapper from "./wrapper";

const partners: Partner[] = [
  {
    id: 1,
    name: "Emaar",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Emaar_logo.svg/1200px-Emaar_logo.svg.png",
  },
  {
    id: 2,
    name: "AECOM",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/AECOM_logo.svg/302px-AECOM_logo.svg.png",
  },
  {
    id: 3,
    name: "Damac",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Damac_logo.svg/1920px-Damac_logo.svg.png",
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
