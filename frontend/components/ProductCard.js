"use client";
import Link from "next/link";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { inr } from "@/data/products";
import ProductImage from "./ProductImage";

export default function ProductCard({ product }) {
  const { add, wish, toggleWish } = useCart();
  const liked = wish.includes(product.id);
  const off = Math.round((1 - product.price / product.mrp) * 100);
  return (
    <article className="overflow-hidden rounded-lg border border-silver-100 bg-white">
      <div className="relative aspect-square">
        <Link href={`/products/${product.slug}`}>
          <ProductImage src={product.image} alt={product.name} className="h-full w-full" />
        </Link>
        <button onClick={() => toggleWish(product.id)} aria-label="Toggle wishlist" className="absolute right-3 top-3 rounded-full bg-white/90 p-2">
          <Heart size={16} fill={liked ? "#23263a" : "none"} />
        </button>
      </div>
      <div className="space-y-2 p-4">
        <Link href={`/products/${product.slug}`} className="block font-serif text-lg hover:underline">{product.name}</Link>
        <p className="flex items-center gap-1 text-sm text-silver-500">
          <Star size={14} fill="currentColor" /> {product.rating} ({product.reviews})
        </p>
        <p className="flex items-baseline gap-2">
          <span className="text-lg font-semibold">{inr(product.price)}</span>
          <span className="text-sm text-silver-500 line-through">{inr(product.mrp)}</span>
          <span className="text-xs text-green-700">{off}% off</span>
        </p>
        {product.sizes ? (
          <Link href={`/products/${product.slug}`} className="block rounded border border-ink py-2 text-center text-sm hover:bg-ink hover:text-white">
            Select Size
          </Link>
        ) : (
          <button onClick={() => add(product)} className="flex w-full items-center justify-center gap-2 rounded border border-ink py-2 text-sm hover:bg-ink hover:text-white">
            <ShoppingBag size={16} /> Add to Cart
          </button>
        )}
      </div>
    </article>
  );
}
