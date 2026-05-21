"use client";

import Link from "next/link";
import { Navbar } from "../components/Navbar";
import { useCart } from "../context/CartContext";

function priceToNumber(price: string) {
  return Number(price.replace("€", ""));
}

export default function CheckoutPage() {
  const { items, clearCart } = useCart();

  const total = items.reduce((sum, item) => {
    return sum + priceToNumber(item.price) * item.quantity;
  }, 0);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    alert("Order placed successfully. This is a mock checkout.");
    clearCart();
  };

  return (
    <main className="min-h-screen bg-black text-stone-100">
      <Navbar locale="en" />

      <section className="mx-auto max-w-6xl px-6 pb-24 pt-32 md:px-10">
        <h1 className="mb-10 text-4xl font-light">Checkout</h1>

        {items.length === 0 ? (
          <div className="border border-stone-800 p-10">
            <p className="mb-6 text-stone-400">Your cart is empty.</p>

            <Link
              href="/products"
              className="text-xs uppercase tracking-[0.25em] text-stone-300 hover:text-white"
            >
              Back to products
            </Link>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="border border-stone-800 p-6">
                <h2 className="mb-6 text-2xl font-light">Contact details</h2>

                <div className="grid gap-5 md:grid-cols-2">
                  <input
                    required
                    type="text"
                    placeholder="First name"
                    className="border border-stone-800 bg-black px-4 py-3 text-sm outline-none placeholder:text-stone-600 focus:border-stone-500"
                  />

                  <input
                    required
                    type="text"
                    placeholder="Last name"
                    className="border border-stone-800 bg-black px-4 py-3 text-sm outline-none placeholder:text-stone-600 focus:border-stone-500"
                  />

                  <input
                    required
                    type="email"
                    placeholder="Email"
                    className="border border-stone-800 bg-black px-4 py-3 text-sm outline-none placeholder:text-stone-600 focus:border-stone-500 md:col-span-2"
                  />

                  <input
                    required
                    type="tel"
                    placeholder="Phone"
                    className="border border-stone-800 bg-black px-4 py-3 text-sm outline-none placeholder:text-stone-600 focus:border-stone-500 md:col-span-2"
                  />
                </div>
              </div>

              <div className="border border-stone-800 p-6">
                <h2 className="mb-6 text-2xl font-light">Shipping address</h2>

                <div className="grid gap-5">
                  <input
                    required
                    type="text"
                    placeholder="Street address"
                    className="border border-stone-800 bg-black px-4 py-3 text-sm outline-none placeholder:text-stone-600 focus:border-stone-500"
                  />

                  <div className="grid gap-5 md:grid-cols-2">
                    <input
                      required
                      type="text"
                      placeholder="City"
                      className="border border-stone-800 bg-black px-4 py-3 text-sm outline-none placeholder:text-stone-600 focus:border-stone-500"
                    />

                    <input
                      required
                      type="text"
                      placeholder="Postal code"
                      className="border border-stone-800 bg-black px-4 py-3 text-sm outline-none placeholder:text-stone-600 focus:border-stone-500"
                    />
                  </div>

                  <input
                    required
                    type="text"
                    placeholder="Country"
                    defaultValue="Poland"
                    className="border border-stone-800 bg-black px-4 py-3 text-sm outline-none placeholder:text-stone-600 focus:border-stone-500"
                  />
                </div>
              </div>

              <div className="border border-stone-800 p-6">
                <h2 className="mb-6 text-2xl font-light">Payment</h2>

                <div className="space-y-3 text-sm text-stone-400">
                  <label className="flex items-center gap-3">
                    <input type="radio" name="payment" defaultChecked />
                    Mock payment
                  </label>

                  <label className="flex items-center gap-3">
                    <input type="radio" name="payment" />
                    Cash on delivery
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="w-full border border-stone-500 px-8 py-4 text-xs uppercase tracking-[0.28em] text-stone-100 transition hover:bg-stone-100 hover:text-black"
              >
                Place order
              </button>
            </form>

            <aside className="h-fit border border-stone-800 p-6">
              <h2 className="mb-6 text-xl font-light">Order summary</h2>

              <div className="mb-6 space-y-4">
                {items.map((item) => (
                  <div key={item.slug} className="flex justify-between gap-4">
                    <div>
                      <p className="text-sm text-stone-200">{item.name}</p>
                      <p className="text-xs text-stone-500">
                        Qty: {item.quantity}
                      </p>
                    </div>

                    <p className="text-sm text-stone-300">
                      €{priceToNumber(item.price) * item.quantity}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex justify-between border-t border-stone-800 pt-5">
                <span className="text-stone-400">Total</span>
                <span className="text-xl">€{total}</span>
              </div>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}