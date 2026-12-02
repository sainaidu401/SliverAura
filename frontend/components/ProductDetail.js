"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Heart, Star, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { inr, products } from "@/data/products";
import ProductImage from "./ProductImage";
import ProductCard from "./ProductCard";

export default function ProductDetail({ product }) {
  const { add, wish, toggleWish } = useCart();
  const router = useRouter();
  const [size, setSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [pin, setPin] = useState("");
  const [pinMsg, setPinMsg] = useState("");
  const [error, setError] = useState("");
  const liked = wish.includes(product.id);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const addToCart = () => {
    if (product.sizes && !size) { setError("Please select a ring size"); return false; }
    setError(""); add(product, qty, size); return true;
  };
  // Placeholder check. Real pincode lookup comes with the Shiprocket integration.
  const checkPin = () => setPinMsg(/^\d{6}$/.test(pin) ? "Delivery in 3–5 working days" : "Enter a valid 6-digit pincode");

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <p className="mb-6 text-sm text-silver-500">
        <Link href="/">Home</Link> / <Link href={`/collections/${product.category}`} className="capitalize">{product.category}</Link> / {product.name}
      </p>
      <div className="grid gap-10 md:grid-cols-2">
        <ProductImage src={product.image} alt={product.name} className="aspect-square w-full rounded-lg" />
        <div className="space-y-5">
          <h1 className="font-serif text-4xl">{product.name}</h1>
          <p className="flex items-center gap-1 text-sm text-silver-500"><Star size={14} fill="currentColor" /> {product.rating} ({product.reviews} reviews)</p>
          <p className="flex items-baseline gap-3">
            <span className="text-3xl font-semibold">{inr(product.price)}</span>
            <span className="text-silver-500 line-through">{inr(product.mrp)}</span>
          </p>
          <p className="max-w-prose leading-relaxed">{product.description}</p>

          {product.sizes && (
            <div>
              <p className="mb-2 text-sm font-medium">Ring size</p>
              <div className="flex gap-2">
                {product.sizes.map((s) => (
                  <button key={s} onClick={() => { setSize(s); setError(""); }}
                    className={`h-10 w-10 rounded border text-sm ${size === s ? "border-ink bg-ink text-white" : "border-silver-300"}`}>{s}</button>
                ))}
              </div>
            </div>
          )}
          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="flex items-center gap-4">
            <div className="flex items-center rounded border border-silver-300">
              <button className="px-3 py-2" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease">−</button>
              <span className="w-8 text-center">{qty}</span>
              <button className="px-3 py-2" onClick={() => setQty(qty + 1)} aria-label="Increase">+</button>
            </div>
            <button onClick={addToCart} className="flex-1 rounded border border-ink py-3 hover:bg-silver-50">Add to Cart</button>
            <button onClick={() => addToCart() && router.push("/checkout")} className="flex-1 rounded bg-ink py-3 text-white">Buy Now</button>
            <button onClick={() => toggleWish(product.id)} aria-label="Toggle wishlist" className="rounded border border-silver-300 p-3">
              <Heart size={18} fill={liked ? "#23263a" : "none"} />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <input value={pin} onChange={(e) => setPin(e.target.value)} maxLength={6} placeholder="Delivery pincode" className="rounded border border-silver-300 px-3 py-2 text-sm" />
            <button onClick={checkPin} className="text-sm underline">Check</button>
            <span className="text-sm text-silver-500">{pinMsg}</span>
          </div>

          <ul className="space-y-2 border-t border-silver-100 pt-5 text-sm">
            <li className="flex gap-2"><ShieldCheck size={18} /> {product.weight} g, certified 925 sterling silver</li>
            <li className="flex gap-2"><Truck size={18} /> Free shipping on orders above ₹999</li>
            <li className="flex gap-2"><RotateCcw size={18} /> Easy returns within 7 days</li>
          </ul>
        </div>
      </div>
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 font-serif text-3xl">You may also like</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{related.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        </section>
      )}
    </main>
  );
}
