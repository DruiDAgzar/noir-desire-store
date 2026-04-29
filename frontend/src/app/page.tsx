import Link from 'next/link';
import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { Section } from './components/Section';
import { products } from './data/products';

const content = {
  en: {
    heroTitle: 'Luxury Intimatewear for Midnight Stories',
    heroText:
      'Noir Desire curates sensual silhouettes where craftsmanship meets emotion. Every piece is designed as a private ritual of confidence.',
    collectionsTitle: 'Collections',
    collections: [
      'Noir Desire — signature dark essentials.',
      'Midnight Muse — romantic softness and lace.',
      'Velours de Nuit — velvet drama with couture detail.',
    ],
    productsTitle: 'Selected Pieces',
    productsSubtitle: 'A boutique selection, never more than what deserves attention.',
    storyTitle: 'Story',
    storyText:
      'Designed for evenings that linger in memory — each Noir Desire piece is crafted to feel intimate, powerful, and unmistakably personal.',
    switchLang: 'PL',
  },
  pl: {
    heroTitle: 'Luksusowa bielizna na nocne historie',
    heroText:
      'Noir Desire tworzy kameralną kolekcję zmysłowych sylwetek, gdzie rzemiosło spotyka emocje. Każdy model to rytuał pewności siebie.',
    collectionsTitle: 'Kolekcje',
    collections: [
      'Noir Desire — esencja ciemnej elegancji.',
      'Midnight Muse — romantyczna miękkość i koronka.',
      'Velours de Nuit — aksamitny dramat i detal couture.',
    ],
    productsTitle: 'Wybrane modele',
    productsSubtitle: 'Butikowa selekcja — tylko to, co naprawdę warte uwagi.',
    storyTitle: 'Historia',
    storyText:
      'Projektowana na wieczory, które zostają w pamięci — każda rzecz Noir Desire daje poczucie intymności, siły i osobistego charakteru.',
    switchLang: 'EN',
  },
};

type HomeProps = {
  searchParams?: Promise<{ lang?: string }>;
};

export default async function Home({ searchParams }: HomeProps) {
  const params = searchParams ? await searchParams : undefined;
  const locale: 'en' | 'pl' = params?.lang === 'pl' ? 'pl' : 'en';
  const t = content[locale];
  const otherLocale = locale === 'en' ? 'pl' : 'en';

  return (
    <main className="min-h-screen bg-black text-stone-100">
      <Navbar locale={locale} />
      <section className="mx-auto w-full max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <div className="mb-6 flex items-center justify-between gap-6">
          <p className="text-xs uppercase tracking-[0.3em] text-stone-400">Noir Desire · Paris to Warsaw</p>
          <Link href={`/?lang=${otherLocale}`} className="text-xs uppercase tracking-[0.2em] text-stone-400 transition hover:text-stone-100">
            {t.switchLang}
          </Link>
        </div>
        <h1 className="max-w-3xl text-4xl font-light leading-tight md:text-6xl">{t.heroTitle}</h1>
        <p className="mt-8 max-w-2xl text-base text-stone-300 md:text-lg">{t.heroText}</p>
      </section>

      <Section id="collections" title={t.collectionsTitle}>
        <ul className="grid gap-4 text-stone-300 md:grid-cols-3">
          {t.collections.map((item) => (
            <li key={item} className="rounded-xl border border-stone-800 bg-stone-950/60 p-5 text-sm">
              {item}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="products" title={t.productsTitle} subtitle={t.productsSubtitle}>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} locale={locale} />
          ))}
        </div>
      </Section>

      <Section id="story" title={t.storyTitle}>
        <p className="max-w-3xl text-base leading-relaxed text-stone-300 md:text-lg">{t.storyText}</p>
      </Section>
    </main>
  );
}