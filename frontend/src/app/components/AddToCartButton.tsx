"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import type { Product } from "../data/products";

type AddToCartButtonProps = {
  product: Product;
  label: string;
};

export function AddToCartButton({ product, label }: AddToCartButtonProps) {
  const { addToCart } = useCart();
  const [showMessage, setShowMessage] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setShowMessage(true);

    setTimeout(() => {
      setShowMessage(false);
    }, 2600);
  };

  return (
    <>
      <button
        onClick={handleAddToCart}
        className="w-full border border-stone-500 px-8 py-4 text-xs uppercase tracking-[0.28em] text-stone-100 transition hover:bg-stone-100 hover:text-black md:w-fit"
      >
        {label}
      </button>

      {showMessage ? (
        <div className="fixed bottom-6 right-6 z-[80] w-[320px] border border-stone-700 bg-[#080808]/95 p-5 shadow-2xl backdrop-blur">
          <p className="mb-2 text-xs uppercase tracking-[0.25em] text-stone-500">
            Cart updated
          </p>

          <p className="mb-4 text-sm text-stone-100">
            {product.name} added to cart.
          </p>

          <Link
            href="/cart"
            className="text-xs uppercase tracking-[0.25em] text-stone-400 transition hover:text-white"
          >
            View cart →
          </Link>
        </div>
      ) : null}
    </>
  );
}