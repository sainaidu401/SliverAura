"use client";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function Wishlist() {
  const { wish } = useCart();
  const list = products.filter((p) => wish.includes(p.id));
  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <h1 className="font-serif text-4xl">Your Wishlist</h1>
      {list.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-silver-500">Tap the heart on any product to save it here.</p>
          <Link href="/collections" className="mt-6 inline-block rounded bg-ink px-6 py-3 text-white">Browse jewellery</Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      )}
    </main>
  );
}
