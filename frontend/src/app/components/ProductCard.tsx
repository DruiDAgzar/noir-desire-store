import Image from "next/image";
import Link from "next/link";
import type { Locale, Product } from "../data/products";

type ProductCardProps = {
  product: Product;
  locale: Locale;
};

export function ProductCard({ product, locale }: ProductCardProps) {
  const cta = locale === "pl" ? "Poznaj" : "Discover";

  return (
    <article className="group overflow-hidden border border-stone-800/80 bg-stone-950/40 transition duration-500 hover:border-stone-500/80">
      <Link href={`/product/${product.slug}?lang=${locale}`}>
        {/* EN: Product image area. */}
        {/* PL: Sekcja zdjęcia produktu. */}
        <div className="relative aspect-[4/5] overflow-hidden bg-stone-900">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover opacity-85 transition duration-700 group-hover:scale-[1.04] group-hover:opacity-100"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>

        {/* EN: Product text content. */}
        {/* PL: Treść tekstowa produktu. */}
        <div className="space-y-3 p-6">
          <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500">
            {product.collection}
          </p>

          <h3 className="text-xl font-light leading-tight text-stone-100">
            {product.name}
          </h3>

          <p className="line-clamp-2 text-sm leading-relaxed text-stone-400">
            {product.description[locale]}
          </p>

          <div className="flex items-center justify-between pt-2">
            <span className="text-base text-stone-200">{product.price}</span>

            <span className="text-[11px] uppercase tracking-[0.25em] text-stone-300">
              {cta}
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}