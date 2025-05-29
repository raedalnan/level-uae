import { IconItem } from "@/lib/types";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import IconGroup from "./icon-group";

const socialMediaLinks: IconItem[] = [
  { id: 1, icon: FaFacebookF, href: "https://facebook.com/yourprofile" },
  { id: 2, icon: FaWhatsapp, href: "https://wa.me/yourphonenumber" },
  { id: 3, icon: FaInstagram, href: "https://instagram.com/yourprofile" },
];

export default function SocialIcons() {
  return <IconGroup items={socialMediaLinks} />;
}
