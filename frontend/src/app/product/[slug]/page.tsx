import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/app/components/AddToCartButton";
import { Navbar } from "@/app/components/Navbar";
import { getProductBySlug, products, type Locale } from "@/app/data/products";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ lang?: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductPage({
  params,
  searchParams,
}: ProductPageProps) {
  const { slug } = await params;
  const query = searchParams ? await searchParams : undefined;

  const locale: Locale = query?.lang === "pl" ? "pl" : "en";
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const backLabel =
    locale === "pl" ? "← Powrót do butiku" : "← Back to boutique";

  const materialsLabel = locale === "pl" ? "Materiały" : "Materials";
  const sizesLabel = locale === "pl" ? "Rozmiary" : "Sizes";
  const cartLabel = locale === "pl" ? "Dodaj do koszyka" : "Add to cart";

  return (
    <main className="min-h-screen bg-black px-6 py-12 pt-32 text-stone-100 md:px-10">
      <Navbar locale={locale} />

      <div className="mx-auto grid w-full max-w-6xl gap-12 md:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden border border-stone-800 bg-stone-950">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover opacity-90"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        <div className="flex flex-col justify-center space-y-7">
          <p className="text-xs uppercase tracking-[0.25em] text-stone-500">
            {product.collection}
          </p>

          <div className="space-y-5">
            <h1 className="text-3xl font-light leading-tight md:text-5xl">
              {product.name}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-stone-400">
              {product.description[locale]}
            </p>
          </div>

          <p className="text-2xl text-stone-100">{product.price}</p>

          <div className="grid gap-6 border-y border-stone-800 py-6 md:grid-cols-2">
            <div>
              <h2 className="mb-3 text-xs uppercase tracking-[0.25em] text-stone-500">
                {materialsLabel}
              </h2>

              <ul className="space-y-2 text-sm text-stone-300">
                {product.materials[locale].map((material) => (
                  <li key={material}>{material}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-3 text-xs uppercase tracking-[0.25em] text-stone-500">
                {sizesLabel}
              </h2>

              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <span
                    key={size}
                    className="border border-stone-700 px-3 py-2 text-xs text-stone-300"
                  >
                    {size}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <AddToCartButton product={product} label={cartLabel} />

          <Link
            href={`/?lang=${locale}`}
            className="pt-4 text-xs uppercase tracking-[0.2em] text-stone-500 transition hover:text-stone-200"
          >
            {backLabel}
          </Link>
        </div>
      </div>
    </main>
  );
}