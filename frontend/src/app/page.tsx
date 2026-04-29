import Link from "next/link";
import { Navbar } from "./components/Navbar";
import { ProductCard } from "./components/ProductCard";
import { Section } from "./components/Section";
import type { Locale } from "./data/products";
import { products } from "./data/products";

const content = {
  en: {
    heroLabel: "Noir Desire · Paris to Warsaw",
    heroTitle: "Luxury Intimatewear for Midnight Stories",
    heroText:
      "Noir Desire curates sensual silhouettes where craftsmanship meets emotion. Every piece is designed as a private ritual of confidence.",
    heroCta: "Discover the collection",
    collectionsTitle: "Collections",
    collectionsSubtitle: "Three moods. One boutique identity.",
    collections: [
      {
        name: "Noir Desire",
        text: "Signature dark essentials with bold, sculpted lines.",
      },
      {
        name: "Midnight Muse",
        text: "Romantic softness, delicate lace and quiet intimacy.",
      },
      {
        name: "Velours de Nuit",
        text: "Velvet drama, rich textures and couture detail.",
      },
    ],
    productsTitle: "Selected Pieces",
    productsSubtitle:
      "A boutique selection — never more than what deserves attention.",
    storyTitle: "Story",
    storyText:
      "Designed for evenings that linger in memory — each Noir Desire piece is crafted to feel intimate, powerful, and unmistakably personal.",
    switchLang: "PL",
  },

  pl: {
    heroLabel: "Noir Desire · Paryż do Warszawy",
    heroTitle: "Luksusowa bielizna na nocne historie",
    heroText:
      "Noir Desire tworzy kameralną kolekcję zmysłowych sylwetek, gdzie rzemiosło spotyka emocje. Każdy model to prywatny rytuał pewności siebie.",
    heroCta: "Odkryj kolekcję",
    collectionsTitle: "Kolekcje",
    collectionsSubtitle: "Trzy nastroje. Jedna butikowa tożsamość.",
    collections: [
      {
        name: "Noir Desire",
        text: "Ciemna elegancja, odważne linie i zmysłowa forma.",
      },
      {
        name: "Midnight Muse",
        text: "Romantyczna miękkość, delikatna koronka i intymny spokój.",
      },
      {
        name: "Velours de Nuit",
        text: "Aksamitny dramat, głębokie tekstury i detal couture.",
      },
    ],
    productsTitle: "Wybrane modele",
    productsSubtitle:
      "Butikowa selekcja — tylko to, co naprawdę warte uwagi.",
    storyTitle: "Historia",
    storyText:
      "Projektowana na wieczory, które zostają w pamięci — każda rzecz Noir Desire daje poczucie intymności, siły i osobistego charakteru.",
    switchLang: "EN",
  },
};

type HomeProps = {
  searchParams?: Promise<{ lang?: string }>;
};

export default async function Home({ searchParams }: HomeProps) {
  const params = searchParams ? await searchParams : undefined;
  const locale: Locale = params?.lang === "pl" ? "pl" : "en";
  const t = content[locale];
  const otherLocale: Locale = locale === "en" ? "pl" : "en";

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#050505] via-black to-[#0a0808] text-stone-100">
      <Navbar locale={locale} />

      {/* EN: Hero section with brand statement. */}
      {/* PL: Sekcja hero z głównym przekazem marki. */}
      <section className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col items-center justify-center px-6 pb-24 pt-40 text-center md:px-10">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(120,20,35,0.20),transparent_45%)]" />

        <p className="mb-8 text-[11px] uppercase tracking-[0.35em] text-stone-500">
          {t.heroLabel}
        </p>

        <h1 className="max-w-4xl text-4xl font-light leading-[1.12] tracking-wide md:text-7xl">
          {t.heroTitle}
        </h1>

        <p className="mt-10 max-w-2xl text-base leading-relaxed text-stone-400 md:text-lg">
          {t.heroText}
        </p>

        <div className="mt-12 flex flex-col items-center gap-6 sm:flex-row">
          <Link
            href={`/?lang=${locale}#products`}
            className="border border-stone-500 px-8 py-3 text-[11px] uppercase tracking-[0.28em] text-stone-100 transition hover:bg-stone-100 hover:text-black"
          >
            {t.heroCta}
          </Link>

          <Link
            href={`/?lang=${otherLocale}`}
            className="text-[11px] uppercase tracking-[0.25em] text-stone-500 transition hover:text-stone-100"
          >
            {t.switchLang}
          </Link>
        </div>
      </section>

      {/* EN: Collection mood cards. */}
      {/* PL: Karty nastrojów kolekcji. */}
      <Section
        id="collections"
        title={t.collectionsTitle}
        subtitle={t.collectionsSubtitle}
      >
        <div className="grid gap-5 md:grid-cols-3">
          {t.collections.map((collection) => (
            <article
              key={collection.name}
              className="border border-stone-800/90 bg-stone-950/30 p-7 transition duration-500 hover:border-stone-600"
            >
              <h3 className="mb-4 text-2xl font-light text-stone-100">
                {collection.name}
              </h3>

              <p className="text-sm leading-relaxed text-stone-400">
                {collection.text}
              </p>
            </article>
          ))}
        </div>
      </Section>

      {/* EN: Featured products. */}
      {/* PL: Wyróżnione produkty. */}
      <Section
        id="products"
        title={t.productsTitle}
        subtitle={t.productsSubtitle}
      >
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
              locale={locale}
            />
          ))}
        </div>
      </Section>

      {/* EN: Brand story section. */}
      {/* PL: Sekcja historii marki. */}
      <Section id="story" title={t.storyTitle}>
        <p className="mx-auto max-w-3xl text-center text-base leading-relaxed text-stone-300 md:text-lg">
          {t.storyText}
        </p>
      </Section>
    </main>
  );
}