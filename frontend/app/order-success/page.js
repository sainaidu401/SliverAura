"use client";
import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";

function Content() {
  const id = useSearchParams().get("id");
  return (
    <main className="mx-auto max-w-xl px-6 py-24 text-center">
      <h1 className="font-serif text-4xl">Thank you for your order</h1>
      {id && <p className="mt-3">Order number: <strong>{id}</strong></p>}
      <p className="mt-2 text-silver-500">We will send the confirmation and tracking details to you soon.</p>
      <Link href="/" className="mt-6 inline-block rounded bg-ink px-6 py-3 text-white">Continue shopping</Link>
    </main>
  );
}
export default function OrderSuccess() {
  return <Suspense><Content /></Suspense>;
}
