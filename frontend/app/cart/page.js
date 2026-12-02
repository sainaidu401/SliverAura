"use client";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { inr, shippingFor } from "@/data/products";
import ProductImage from "@/components/ProductImage";

export default function CartPage() {
  const { items, setQty, remove, total } = useCart();
  const shipping = shippingFor(total);

  if (items.length === 0)
    return (
      <main className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-serif text-4xl">Your cart is empty</h1>
        <p className="mt-3 text-silver-500">Add something you love to get started.</p>
        <Link href="/collections" className="mt-6 inline-block rounded bg-ink px-6 py-3 text-white">Browse jewellery</Link>
      </main>
    );

  return (
    <main className="mx-auto grid max-w-7xl gap-10 px-6 py-10 lg:grid-cols-[1fr_360px]">
      <div>
        <h1 className="mb-6 font-serif text-4xl">Your Cart</h1>
        <ul className="divide-y divide-silver-100">
          {items.map((i) => (
            <li key={i.key} className="flex gap-4 py-4">
              <ProductImage src={i.image} alt={i.name} className="h-24 w-24 rounded" />
              <div className="flex-1">
                <Link href={`/products/${i.slug}`} className="font-serif text-lg">{i.name}</Link>
                {i.size && <p className="text-sm text-silver-500">Size {i.size}</p>}
                <p className="mt-1">{inr(i.price)}</p>
                <div className="mt-2 flex items-center gap-3">
                  <div className="flex items-center rounded border border-silver-300 text-sm">
                    <button className="px-2 py-1" onClick={() => setQty(i.key, i.qty - 1)} aria-label="Decrease">−</button>
                    <span className="w-6 text-center">{i.qty}</span>
                    <button className="px-2 py-1" onClick={() => setQty(i.key, i.qty + 1)} aria-label="Increase">+</button>
                  </div>
                  <button onClick={() => remove(i.key)} aria-label="Remove" className="text-silver-500"><Trash2 size={18} /></button>
                </div>
              </div>
              <p className="font-semibold">{inr(i.price * i.qty)}</p>
            </li>
          ))}
        </ul>
      </div>
      <aside className="h-fit space-y-3 rounded-lg bg-silver-50 p-6">
        <h2 className="font-serif text-2xl">Order summary</h2>
        <p className="flex justify-between"><span>Subtotal</span><span>{inr(total)}</span></p>
        <p className="flex justify-between"><span>Shipping</span><span>{shipping ? inr(shipping) : "Free"}</span></p>
        {shipping > 0 && <p className="text-xs text-silver-500">Add {inr(999 - total)} more for free shipping</p>}
        <p className="flex justify-between border-t border-silver-300 pt-3 text-lg font-semibold"><span>Total</span><span>{inr(total + shipping)}</span></p>
        <Link href="/checkout" className="block rounded bg-ink py-3 text-center text-white">Proceed to checkout</Link>
      </aside>
    </main>
  );
}
