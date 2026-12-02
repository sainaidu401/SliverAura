import { Suspense } from "react";
import CollectionView from "@/components/CollectionView";

export const metadata = { title: "All Collections | SilverAura" };

export default function AllCollections() {
  return <Suspense><CollectionView title="All Jewellery" /></Suspense>;
}
