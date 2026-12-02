"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Heart, ShoppingBag, User, Search } from "lucide-react";
import { useCart } from "@/context/CartContext";

const links = ["Rings", "Earrings", "Necklaces", "Bracelets", "Men", "Gifts"];

export default function Navbar() {
  const { count, wish } = useCart();
  const router = useRouter();
  const [q, setQ] = useState("");
  const search = (e) => { e.preventDefault(); if (q.trim()) router.push(`/collections?q=${encodeURIComponent(q.trim())}`); };

  return (
    <header className="sticky top-0 z-20 border-b border-silver-100 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6">
        <Link href="/" className="font-serif text-3xl">SilverAura</Link>
        <nav className="hidden gap-6 text-sm lg:flex">
          <Link href="/">Home</Link>
          <Link href="/collections">Collections</Link>
          {links.map((l) => <Link key={l} href={`/collections/${l.toLowerCase()}`}>{l}</Link>)}
        </nav>
        <div className="flex items-center gap-4">
          <form onSubmit={search} className="hidden items-center gap-2 rounded-full bg-silver-50 px-4 py-2 md:flex">
            <Search size={16} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search for silver jewellery..." className="w-48 bg-transparent text-sm outline-none" />
          </form>
          <Link href="/wishlist" aria-label="Wishlist" className="relative">
            <Heart size={22} />
            {wish.length > 0 && <span className="absolute -right-2 -top-2 rounded-full bg-ink px-1.5 text-[10px] text-white">{wish.length}</span>}
          </Link>
          <Link href="/account" aria-label="Account"><User size={22} /></Link>
          <Link href="/cart" aria-label="Cart" className="relative">
            <ShoppingBag size={22} />
            <span className="absolute -right-2 -top-2 rounded-full bg-ink px-1.5 text-[10px] text-white">{count}</span>
          </Link>
        </div>
      </div>
      <nav className="flex gap-5 overflow-x-auto border-t border-silver-100 px-6 py-2 text-sm lg:hidden">
        <Link href="/">Home</Link>
        {links.map((l) => <Link key={l} href={`/collections/${l.toLowerCase()}`}>{l}</Link>)}
      </nav>
    </header>
  );
}
