import { Suspense } from "react";
import { notFound } from "next/navigation";
import CollectionView from "@/components/CollectionView";
import { categoryTitles } from "@/data/products";

export default async function CategoryPage({ params }) {
  const { category } = await params;
  const title = categoryTitles[category];
  if (!title) notFound();
  return <Suspense><CollectionView category={category} title={title} /></Suspense>;
}
