import Link from "next/link";
import Categories from "@/components/Categories";
import TrustStrip from "@/components/TrustStrip";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const banners = [
  { title: "Women's Collection", text: "Elegant pieces for every you", href: "/collections/necklaces", cta: "Shop Women" },
  { title: "Men's Collection", text: "Bold. Minimal. Timeless.", href: "/collections/men", cta: "Shop Men" },
  { title: "Gift Collection", text: "Meaningful silver gifts for your loved ones", href: "/collections/gifts", cta: "Shop Gifts" },
];

export default function Home() {
  return (
    <main>
      <section className="h-[380px] bg-gradient-to-r from-silver-100 to-silver-300">
        <div className="mx-auto flex h-full max-w-7xl flex-col justify-center px-6">
          <h1 className="font-serif text-5xl italic leading-tight md:text-6xl">Elevate Your Style With <br /> Pure Silver</h1>
          <p className="mt-4 font-serif text-lg">925 Sterling Silver • Timeless • Versatile • Elegant</p>
          <div className="mt-6 flex gap-4">
            <Link href="/collections" className="rounded bg-ink px-6 py-3 text-white">Shop Now</Link>
            <Link href="/collections" className="rounded border border-ink px-6 py-3">Explore Collections</Link>
          </div>
        </div>
      </section>
      <Categories />
      <TrustStrip />
      <section className="mx-auto max-w-7xl px-6 py-10">
        <h2 className="mb-6 text-center font-serif text-3xl">Best Sellers</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.filter((p) => p.bestSeller).map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-4 px-6 pb-10 md:grid-cols-3">
        {banners.map((b) => (
          <Link key={b.title} href={b.href} className="rounded-lg bg-gradient-to-br from-silver-100 to-silver-300 p-8">
            <h3 className="font-serif text-2xl">{b.title}</h3>
            <p className="mt-1 text-sm">{b.text}</p>
            <p className="mt-6 text-sm underline">{b.cta}</p>
          </Link>
        ))}
      </section>
    </main>
  );
}
