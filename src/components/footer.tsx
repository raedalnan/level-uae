import { FooterLink } from "@/lib/types";
import { FaApple } from "react-icons/fa";
import { IoLogoGooglePlaystore } from "react-icons/io5";
import FooterLinksGroup from "./footer-link-group";
import Logo from "./logo";
import SocialIcons from "./social-icons";
import { Button } from "./ui/button";
import Wrapper from "./wrapper";

const companyLinks: FooterLink[] = [
  { id: 1, title: "About", href: "/about" },
  { id: 2, title: "Contact", href: "/contact" },
];

const moreLinks: FooterLink[] = [
  { id: 1, title: "Projects", href: "/projects" },
  { id: 2, title: "BIM-solutions", href: "/bim" },
  { id: 3, title: "Architectural Design", href: "/architectural" },
];

export default function Footer() {
  return (
    <footer className="pt-20">
      <Wrapper>
        <div className="grid sm:grid-cols-3 gap-4 md:grid-cols-5 place-items-center text-center">
          <div className="flex gap-6 flex-col items-center">
            <Logo />
            <p className="text-dark text-sm mt-5">
            Every project tells a story — see how LEVEL redefines design across the UAE and beyond.
            </p>
          </div>
          <div className="flex flex-col items-center">
            <FooterLinksGroup title="company" links={companyLinks} />
          </div>
          <div className="flex flex-col items-center">
            <FooterLinksGroup title="More" links={moreLinks} />
          </div>
          <div className="sm:col-span-2 flex flex-col items-center justify-center">
            <SocialIcons />
            <h4 className="text-primary text-base my-6 tracking-wider">Get in Touch</h4>
            <p className="text-sm text-[#bbb] my-[0.3rem]">Email: info@leveluae.com</p>
            <p className="text-sm text-[#bbb] my-[0.3rem]">Phone: +971 58 500 5061</p>
          </div>
        </div>

        <div className="py-10 mt-5 text-center">
          <small className="capitalize tracking-wider text-dark">
            &copy; copyright 2025, all right reserved.
          </small>
        </div>
      </Wrapper>
    </footer>
  );
}
