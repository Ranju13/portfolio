"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    return pathname === href;
  };

  const links = [
    { href: "/", label: "Home" },
    { href: "/personal-details", label: "Personal Details" },
    { href: "/professional-details", label: "Professional Details" },
    { href: "/social-details", label: "Social Details" },
    { href: "/personal-projects", label: "Personal Projects" },
    { href: "/about", label: "About" },
  ];

  return (
    <nav className="grid grid-cols-[repeat(6,0.5fr)] text-center mb-8 mx-4 gap-2">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={`p-2 rounded transition-all ${
            isActive(link.href)
              ? "bg-blue-500 text-white font-bold"
              : " hover:bg-gray-200 hover:font-bold"
          }`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
