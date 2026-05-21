import { Navbar } from "../components/Navbar";
import { ProductCard } from "../components/ProductCard";
import { Section } from "../components/Section";
import type { Locale } from "../data/products";
import { products } from "../data/products";

type ProductsPageProps = {
  searchParams?: Promise<{ lang?: string }>;
};

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const params = searchParams ? await searchParams : undefined;
  const locale: Locale = params?.lang === "pl" ? "pl" : "en";

  const title = locale === "pl" ? "Wszystkie modele" : "All pieces";
  const subtitle =
    locale === "pl"
      ? "Butikowa selekcja produktów Noir Desire."
      : "A boutique selection of Noir Desire pieces.";

  return (
    <main className="min-h-screen bg-black text-stone-100">
      <Navbar locale={locale} />

      <div className="pt-28">
        <Section title={title} subtitle={subtitle}>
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
      </div>
    </main>
  );
}