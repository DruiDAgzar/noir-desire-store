"use client";

import Image from "next/image";
import Link from "next/link";
import { Navbar } from "../components/Navbar";
import { useCart } from "../context/CartContext";

function priceToNumber(price: string) {
  return Number(price.replace("€", ""));
}

export default function CartPage() {
  const { items, increaseQuantity, decreaseQuantity, removeFromCart } =
    useCart();

  const total = items.reduce((sum, item) => {
    return sum + priceToNumber(item.price) * item.quantity;
  }, 0);

  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-[#060505] to-black text-stone-100">
      <Navbar locale="en" />

      <section className="mx-auto max-w-6xl px-6 pb-24 pt-32 md:px-10">
        <div className="mb-10">
          <p className="mb-4 text-[11px] uppercase tracking-[0.35em] text-stone-500">
            Noir Desire
          </p>

          <h1 className="text-4xl font-light md:text-5xl">Shopping Cart</h1>
        </div>

        {items.length === 0 ? (
          <div className="border border-stone-800 bg-stone-950/30 p-10">
            <p className="mb-6 text-stone-400">Your cart is empty.</p>

            <Link
              href="/products?lang=en"
              className="text-xs uppercase tracking-[0.25em] text-stone-300 transition hover:text-white"
            >
              Discover pieces
            </Link>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
            <div className="space-y-6">
              {items.map((item) => {
                const itemTotal = priceToNumber(item.price) * item.quantity;

                return (
                  <article
                    key={item.slug}
                    className="grid gap-6 border border-stone-800 bg-stone-950/30 p-4 transition hover:border-stone-600 md:grid-cols-[140px_1fr]"
                  >
                    <Link
                      href={`/product/${item.slug}?lang=en`}
                      className="relative aspect-[4/5] overflow-hidden bg-stone-900"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover opacity-90 transition duration-700 hover:scale-105 hover:opacity-100"
                        sizes="140px"
                      />
                    </Link>

                    <div className="flex flex-col justify-center">
                      <p className="mb-2 text-xs uppercase tracking-[0.2em] text-stone-500">
                        {item.collection}
                      </p>

                      <Link href={`/product/${item.slug}?lang=en`}>
                        <h2 className="mb-3 text-2xl font-light transition hover:text-stone-300">
                          {item.name}
                        </h2>
                      </Link>

                      <p className="mb-4 text-stone-300">
                        {item.price} / item
                      </p>

                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          onClick={() => decreaseQuantity(item.slug)}
                          className="h-9 w-9 border border-stone-700 text-stone-300 transition hover:bg-stone-100 hover:text-black"
                          aria-label="Decrease quantity"
                        >
                          -
                        </button>

                        <span className="min-w-8 text-center text-sm">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() => increaseQuantity(item.slug)}
                          className="h-9 w-9 border border-stone-700 text-stone-300 transition hover:bg-stone-100 hover:text-black"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>

                        <button
                          onClick={() => removeFromCart(item.slug)}
                          className="ml-2 text-xs uppercase tracking-[0.2em] text-stone-500 transition hover:text-red-300"
                        >
                          Remove
                        </button>

                        <span className="ml-auto text-sm text-stone-300">
                          €{itemTotal}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <aside className="h-fit border border-stone-800 bg-stone-950/40 p-6">
              <h2 className="mb-6 text-xl font-light">Order summary</h2>

              <div className="space-y-4 border-b border-stone-800 pb-6">
                {items.map((item) => (
                  <div
                    key={item.slug}
                    className="flex justify-between gap-4 text-sm"
                  >
                    <span className="text-stone-400">
                      {item.name} × {item.quantity}
                    </span>

                    <span className="text-stone-200">
                      €{priceToNumber(item.price) * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              <div className="my-6 flex justify-between">
                <span className="text-stone-400">Total</span>
                <span className="text-xl">€{total}</span>
              </div>

              <Link
                href="/checkout?lang=en"
                className="block w-full border border-stone-500 px-6 py-4 text-center text-xs uppercase tracking-[0.25em] transition hover:bg-stone-100 hover:text-black"
              >
                Checkout
              </Link>

              <Link
                href="/products?lang=en"
                className="mt-5 block text-center text-xs uppercase tracking-[0.22em] text-stone-500 transition hover:text-stone-200"
              >
                Continue shopping
              </Link>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}