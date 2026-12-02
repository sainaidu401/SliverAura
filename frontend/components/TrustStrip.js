const items = [
  ["Certified 925 Silver", "Authentic & Pure"],
  ["Hallmarked Jewellery", "Quality Assured"],
  ["Free Shipping", "On Orders Above ₹999"],
  ["Easy Returns", "Hassle-Free Within 7 Days"],
];

export default function TrustStrip() {
  return (
    <section className="mx-auto mt-8 grid max-w-7xl gap-4 rounded-lg bg-silver-50 px-6 py-5 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(([title, sub]) => (
        <div key={title}>
          <p className="font-serif text-lg font-semibold">{title}</p>
          <p className="text-sm text-silver-500">{sub}</p>
        </div>
      ))}
    </section>
  );
}
