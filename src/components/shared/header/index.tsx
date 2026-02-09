"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "./navbar";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  const handleScrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isHomePage) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100 shadow-sm">
      <div className="container flex h-20 items-center justify-between">
        {/* Logo */}
        <Link href="/" onClick={handleScrollToTop} className="flex items-center gap-2">
          <Image
            src="/assets/images/logos/main-logo.svg"
            alt="Palm Hills Developments Logo"
            width={250}
            height={200}
            priority
          />
        </Link>

        {/* Desktop Navbar & Mobile Menu */}
        <Navbar />
      </div>
    </header>
  );
}
