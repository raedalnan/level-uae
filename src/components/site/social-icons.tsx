import type { IconItem } from "./types";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import IconGroup from "./icon-group";

const socialMediaLinks: IconItem[] = [
  { id: 2, icon: FaWhatsapp, href: "https://wa.me/971585005061" },
  { id: 3, icon: FaInstagram, href: "https://www.instagram.com/archlouay_lvl?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" },
];

export default function SocialIcons() {
  return <IconGroup items={socialMediaLinks} />;
}
