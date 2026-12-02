"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { products } from "@/data/products";
import ProductCard from "./ProductCard";

const ranges = { all: [0, Infinity], u1000: [0, 1000], mid: [1000, 2000], high: [2000, Infinity] };

export default function CollectionView({ category, title }) {
  const q = (useSearchParams().get("q") || "").toLowerCase();
  const [sort, setSort] = useState("featured");
  const [range, setRange] = useState("all");

  const list = useMemo(() => {
    const [lo, hi] = ranges[range];
    let l = products.filter((p) => (!category || p.category === category) && (!q || p.name.toLowerCase().includes(q)) && p.price >= lo && p.price < hi);
    if (sort === "low") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "high") l = [...l].sort((a, b) => b.price - a.price);
    if (sort === "rating") l = [...l].sort((a, b) => b.rating - a.rating);
    return l;
  }, [category, q, sort, range]);

  const sel = "rounded border border-silver-300 bg-white px-3 py-2 text-sm";
  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <h1 className="font-serif text-4xl">{q ? `Results for “${q}”` : title}</h1>
      <div className="my-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-silver-500">{list.length} products</p>
        <div className="flex gap-3">
          <select value={range} onChange={(e) => setRange(e.target.value)} className={sel} aria-label="Price">
            <option value="all">All prices</option>
            <option value="u1000">Under ₹1,000</option>
            <option value="mid">₹1,000 – ₹2,000</option>
            <option value="high">Above ₹2,000</option>
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className={sel} aria-label="Sort">
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
            <option value="rating">Top rated</option>
          </select>
        </div>
      </div>
      {list.length === 0 ? (
        <p className="py-20 text-center text-silver-500">No products match. Try another price range or search.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      )}
    </main>
  );
}
