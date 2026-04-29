import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, products } from "../../data/products";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-black px-6 py-12 text-stone-100 md:px-10">
      <div className="mx-auto grid w-full max-w-6xl gap-10 md:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-stone-800">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        <div className="flex flex-col justify-center space-y-5">
          <p className="text-xs uppercase tracking-[0.2em] text-stone-400">
            {product.collection}
          </p>

          <h1 className="text-3xl font-light md:text-5xl">
            {product.name}
          </h1>

          <p className="max-w-xl text-stone-300">
            {product.description}
          </p>

          <p className="text-2xl text-stone-100">
            {product.price}
          </p>

          <Link
            href="/"
            className="pt-6 text-xs uppercase tracking-[0.2em] text-stone-400 transition hover:text-stone-200"
          >
            ← Back to boutique
          </Link>
        </div>
      </div>
    </main>
  );
}