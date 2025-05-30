import { NavLink } from "@/lib/types";
import Link from "next/link";

const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "BIM-solutions", href: "/bim" },
  { label: "Architectural Design", href: "/architecture" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
  { label: "About", href: "/about" },
];

export default function Navigation() {
  return (
    <nav className="hidden md:block my-5">
      <ul className="flex gap-8 items-center">
        {navLinks.map((link) => (
          <li key={link.href}>
            <Link
              className="cursor-pointer hover:text-primary "
              href={link.href}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
