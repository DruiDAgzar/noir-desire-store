import Image from "next/image";
import { products } from "./data/products";

const collections = [
  {
    name: "Noir Desire",
    description: "Bold, sensual, provocative.",
  },
  {
    name: "Midnight Muse",
    description: "Soft, romantic, intimate.",
  },
  {
    name: "Velours de Nuit",
    description: "Luxury, elegance, deep night atmosphere.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-black/70 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="text-xl tracking-[0.3em]">NOIR DESIRE</div>

          <nav className="hidden gap-8 text-sm text-white/70 md:flex">
            <a href="#">Collections</a>
            <a href="#">Story</a>
            <a href="#">Products</a>
            <a href="#">Contact</a>
          </nav>
        </div>
      </header>

      <section className="flex min-h-screen items-center justify-center px-6 pt-24">
        <div className="max-w-3xl text-center">
          <p className="mb-6 text-sm uppercase tracking-[0.4em] text-white/50">
            Luxury Intimatewear
          </p>

          <h1 className="text-5xl font-light tracking-wide md:text-8xl">
            Noir Desire
          </h1>

          <p className="mx-auto mt-8 max-w-xl text-lg leading-8 text-white/60">
            A sensual expression of elegance and desire. Discover intimate
            pieces crafted for unforgettable nights.
          </p>

          <button className="mt-10 border border-white px-8 py-3 text-sm uppercase tracking-[0.25em] transition hover:bg-white hover:text-black">
            Discover Collection
          </button>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-12">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-white/40">
            Collections
          </p>
          <h2 className="text-4xl font-light">Curated by mood</h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {collections.map((collection) => (
            <div
              key={collection.name}
              className="border border-white/10 bg-white/[0.03] p-8 transition hover:border-white/40"
            >
              <h3 className="mb-4 text-2xl font-light">{collection.name}</h3>
              <p className="text-white/50">{collection.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-12">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-white/40">
            Featured pieces
          </p>
          <h2 className="text-4xl font-light">Stories to wear</h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.id}
              className="group overflow-hidden border border-white/10 bg-white/[0.03]"
            >
              <div className="relative h-[460px] overflow-hidden bg-white/5">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover opacity-85 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
                />
              </div>

              <div className="p-8">
                <p className="mb-4 text-sm uppercase tracking-[0.25em] text-white/40">
                  {product.collection}
                </p>

                <h3 className="mb-4 text-2xl font-light">{product.name}</h3>

                <p className="mb-6 text-white/50">{product.description}</p>

                <div className="flex items-center justify-between">
                  <p className="text-xl">{product.price}</p>

                  <button className="text-sm uppercase tracking-[0.2em] text-white/60 transition hover:text-white">
                    View
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}