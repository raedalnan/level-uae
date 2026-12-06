import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="block shrink-0">
      <Image
        src="/logo.svg"
        alt="LEVEL Design Consultancy"
        width={187}
        height={64}
        className="h-auto w-36"
      />
    </Link>
  );
}
