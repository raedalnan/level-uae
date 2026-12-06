import { navLinks } from "./navigation-links";
import Link from "next/link";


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
