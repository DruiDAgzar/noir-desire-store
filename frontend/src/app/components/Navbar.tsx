import Link from "next/link";
import type { Locale } from "../data/products";

type NavbarProps = {
  locale: Locale;
};

const navItems = {
  en: [
    { href: "/?lang=en", label: "Home" },
    { href: "/products?lang=en", label: "Products" },
    { href: "/cart?lang=en", label: "Cart" },
    { href: "/checkout?lang=en", label: "Checkout" },
  ],
  pl: [
    { href: "/?lang=pl", label: "Główna" },
    { href: "/products?lang=pl", label: "Produkty" },
    { href: "/cart?lang=pl", label: "Koszyk" },
    { href: "/checkout?lang=pl", label: "Kasa" },
  ],
};

export function Navbar({ locale }: NavbarProps) {
  const otherLocale: Locale = locale === "en" ? "pl" : "en";

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/90 backdrop-blur">
      <nav className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-6 md:px-10">
        <Link
          href={`/?lang=${locale}`}
          className="text-xs uppercase tracking-[0.35em] text-stone-100"
        >
          Noir Desire
        </Link>

        <ul className="flex items-center gap-4 md:gap-7">
          {navItems[locale].map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-[10px] uppercase tracking-[0.18em] text-stone-400 transition hover:text-white md:text-[11px]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href={`/?lang=${otherLocale}`}
          className="text-[11px] uppercase tracking-[0.25em] text-stone-500 hover:text-white"
        >
          {otherLocale.toUpperCase()}
        </Link>
      </nav>
    </header>
  );
}