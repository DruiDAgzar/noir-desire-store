import Image from 'next/image';
import Link from 'next/link';
import { Product } from '../data/products';

type ProductCardProps = {
  product: Product;
  locale: 'en' | 'pl';
};

export function ProductCard({ product, locale }: ProductCardProps) {
  const cta = locale === 'pl' ? 'Poznaj' : 'Discover';

  return (
    <article className="group overflow-hidden rounded-2xl border border-stone-800 bg-stone-950/70 transition hover:border-stone-600">
      <Link href={`/product/${product.slug}`}>
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
        <div className="space-y-2 p-5">
          <p className="text-xs uppercase tracking-[0.2em] text-stone-400">{product.collection}</p>
          <h3 className="text-lg text-stone-100">{product.name}</h3>
          <p className="text-sm text-stone-400">{product.description}</p>
          <div className="flex items-center justify-between pt-2">
            <span className="text-base text-stone-200">{product.price}</span>
            <span className="text-xs uppercase tracking-[0.2em] text-stone-300">{cta}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}