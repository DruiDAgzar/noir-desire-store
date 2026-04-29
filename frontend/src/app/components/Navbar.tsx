import Link from "next/link";
import type { Locale } from "../data/products";

type NavbarProps = {
  locale: Locale;
};

const navItems = {
  en: [
    { href: "#collections", label: "Collections" },
    { href: "#products", label: "Pieces" },
    { href: "#story", label: "Story" },
  ],
  pl: [
    { href: "#collections", label: "Kolekcje" },
    { href: "#products", label: "Modele" },
    { href: "#story", label: "Historia" },
  ],
};

export function Navbar({ locale }: NavbarProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-black/50 backdrop-blur">
      <nav className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-6 md:px-10">
        {/* EN: Brand logo link. */}
        {/* PL: Link z nazwą marki. */}
        <Link
          href={`/?lang=${locale}`}
          className="text-xs uppercase tracking-[0.45em] text-stone-100 transition hover:text-white"
        >
          Noir Desire
        </Link>

        {/* EN: Main navigation links. */}
        {/* PL: Główne linki nawigacyjne. */}
        <ul className="hidden items-center gap-7 md:flex">
          {navItems[locale].map((item) => (
            <li key={item.href}>
              <Link
                href={`/?lang=${locale}${item.href}`}
                className="text-[11px] uppercase tracking-[0.25em] text-stone-400 transition hover:text-stone-100"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}