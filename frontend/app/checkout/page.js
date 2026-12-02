"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { inr, shippingFor } from "@/data/products";

const field = "w-full rounded border border-silver-300 px-3 py-2";

export default function Checkout() {
  const { items, total, clear } = useCart();
  const router = useRouter();
  const [payment, setPayment] = useState("cod");
  const shipping = shippingFor(total);

  if (items.length === 0)
    return (
      <main className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-serif text-4xl">Nothing to check out</h1>
        <Link href="/collections" className="mt-6 inline-block rounded bg-ink px-6 py-3 text-white">Browse jewellery</Link>
      </main>
    );

  // Saves the order in the browser for now. The backend + Razorpay replace this later.
  const placeOrder = (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const id = "SA" + Date.now().toString().slice(-7);
    const order = { id, items, total: total + shipping, payment, address: f, date: new Date().toISOString() };
    try {
      localStorage.setItem("orders", JSON.stringify([order, ...JSON.parse(localStorage.getItem("orders") || "[]")]));
    } catch {}
    clear();
    router.push(`/order-success?id=${id}`);
  };

  return (
    <form onSubmit={placeOrder} className="mx-auto grid max-w-7xl gap-10 px-6 py-10 lg:grid-cols-[1fr_360px]">
      <div className="space-y-6">
        <h1 className="font-serif text-4xl">Checkout</h1>
        <div className="grid gap-4 sm:grid-cols-2">
          <input name="name" required placeholder="Full name" className={field} />
          <input name="phone" required pattern="[6-9][0-9]{9}" title="10-digit mobile number" placeholder="Mobile number" className={field} />
          <input name="email" type="email" required placeholder="Email" className={`${field} sm:col-span-2`} />
          <input name="address" required placeholder="House no., street, area" className={`${field} sm:col-span-2`} />
          <input name="city" required placeholder="City" className={field} />
          <input name="state" required placeholder="State" className={field} />
          <input name="pincode" required pattern="[0-9]{6}" title="6-digit pincode" placeholder="Pincode" className={field} />
        </div>
        <fieldset className="space-y-2">
          <legend className="mb-2 font-serif text-2xl">Payment</legend>
          <label className="flex items-center gap-2"><input type="radio" checked={payment === "cod"} onChange={() => setPayment("cod")} /> Cash on delivery</label>
          <label className="flex items-center gap-2"><input type="radio" checked={payment === "online"} onChange={() => setPayment("online")} /> UPI / Card / Netbanking (Razorpay, connected in the backend phase)</label>
        </fieldset>
      </div>
      <aside className="h-fit space-y-3 rounded-lg bg-silver-50 p-6">
        <h2 className="font-serif text-2xl">Your order</h2>
        {items.map((i) => (
          <p key={i.key} className="flex justify-between text-sm"><span>{i.name}{i.size && ` (${i.size})`} × {i.qty}</span><span>{inr(i.price * i.qty)}</span></p>
        ))}
        <p className="flex justify-between border-t border-silver-300 pt-3"><span>Shipping</span><span>{shipping ? inr(shipping) : "Free"}</span></p>
        <p className="flex justify-between text-lg font-semibold"><span>Total</span><span>{inr(total + shipping)}</span></p>
        <button className="w-full rounded bg-ink py-3 text-white">Place order</button>
      </aside>
    </form>
  );
}
