import Link from "next/link";

type NavbarProps = {
  locale: "en" | "pl";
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
    <header className="sticky top-0 z-50 border-b border-stone-800/90 bg-black/80 backdrop-blur">
      <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6 md:px-10">
        <Link href="/" className="text-sm uppercase tracking-[0.4em] text-stone-100">
          Noir Desire
        </Link>

        <ul className="flex items-center gap-6">
          {navItems[locale].map((item) => (
            <li key={item.href}>
              <Link
                href={`/${item.href}`}
                className="text-xs uppercase tracking-[0.2em] text-stone-400 transition hover:text-stone-100"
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