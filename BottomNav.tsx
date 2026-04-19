"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/", label: "Home" },
  { href: "/upload", label: "Upload" },
  { href: "/profile/ika", label: "Profile" },
];

export default function BottomNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-black/60 backdrop-blur border-t border-white/10">
      <ul className="max-w-md mx-auto grid grid-cols-3 text-center text-sm">
        {tabs.map(t => (
          <li key={t.href}>
            <Link
              href={t.href}
              className={"block py-3 " + (pathname === t.href ? "font-semibold" : "opacity-80")}
            >
              {t.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
