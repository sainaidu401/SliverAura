import Link from "next/link";
import { categories } from "@/data/products";
import ProductImage from "./ProductImage";

export default function Categories() {
  return (
    <section className="mx-auto max-w-7xl px-6 pt-10">
      <h2 className="mb-6 text-center font-serif text-3xl">Shop By Category</h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {categories.map((c) => (
          <Link key={c.name} href={c.href} className="overflow-hidden rounded-lg bg-silver-50">
            <ProductImage src={c.image} alt={c.name} className="aspect-[4/3] w-full" />
            <p className="py-2 text-center font-serif text-lg">{c.name}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
