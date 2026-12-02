export const inr = (n) => "₹" + n.toLocaleString("en-IN");
export const shippingFor = (subtotal) => (subtotal === 0 || subtotal >= 999 ? 0 : 79);

const RING_SIZES = ["10", "12", "14", "16", "18"];
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// [name, category, price, mrp, rating, reviews, weight(g), bestSeller, image?]
const rows = [
  ["Silver Leaf Ring", "rings", 1199, 1599, 4.5, 286, 3.2, true, "leaf-ring"],
  ["Solitaire Silver Ring", "rings", 1599, 1999, 4.6, 190, 3.8],
  ["Twist Band Ring", "rings", 899, 1199, 4.3, 120, 2.9],
  ["Adjustable Flower Ring", "rings", 799, 999, 4.4, 98, 2.4],
  ["Classic Silver Hoops", "earrings", 999, 1299, 4.5, 318, 4.1, true, "hoops"],
  ["Leaf Drop Earrings", "earrings", 1299, 1699, 4.4, 150, 3.5],
  ["Pearl Stud Earrings", "earrings", 699, 899, 4.7, 410, 2.0],
  ["Oxidised Jhumka", "earrings", 1099, 1499, 4.3, 87, 5.6],
  ["Butterfly Pendant", "necklaces", 1499, 1999, 4.5, 421, 4.8, true, "butterfly"],
  ["Delicate Chain Necklace", "necklaces", 1399, 1799, 4.4, 260, 5.2],
  ["Heart Pendant", "necklaces", 1199, 1499, 4.6, 305, 3.9],
  ["Layered Silver Necklace", "necklaces", 1899, 2499, 4.5, 132, 7.4],
  ["Twisted Silver Bracelet", "bracelets", 1799, 2299, 4.0, 204, 8.1, true, "bracelet"],
  ["Floral Charm Bracelet", "bracelets", 1599, 1999, 4.4, 99, 6.3],
  ["Charm Anklet", "anklets", 1299, 1699, 4.5, 175, 6.8],
  ["Classic Chain Anklet", "anklets", 999, 1299, 4.3, 143, 5.5],
  ["Curb Chain Bracelet", "men", 2499, 3199, 4.6, 112, 18.5],
  ["Men's Signet Ring", "men", 1899, 2399, 4.5, 76, 9.2],
  ["Men's Silver Chain", "men", 2999, 3799, 4.7, 88, 14.0],
  ["Silver Gift Set", "gifts", 2499, 3199, 4.8, 64, 9.6],
];

export const products = rows.map(([name, category, price, mrp, rating, reviews, weight, bestSeller, img], i) => {
  const slug = slugify(name);
  return {
    id: i + 1, slug, name, category, price, mrp, rating, reviews, weight,
    bestSeller: !!bestSeller,
    image: `/images/${img || slug}.jpg`,
    sizes: category === "rings" ? RING_SIZES : null,
    description: `${name} crafted in certified 925 sterling silver with a bright rhodium-like finish. Skin-friendly, lightweight and made for everyday wear.`,
  };
});

export const categories = [
  { name: "Rings", href: "/collections/rings", image: "/images/rings.jpg" },
  { name: "Earrings", href: "/collections/earrings", image: "/images/earrings.jpg" },
  { name: "Necklaces", href: "/collections/necklaces", image: "/images/necklaces.jpg" },
  { name: "Bracelets", href: "/collections/bracelets", image: "/images/bracelets.jpg" },
  { name: "Anklets", href: "/collections/anklets", image: "/images/anklets.jpg" },
  { name: "Men's Collection", href: "/collections/men", image: "/images/men.jpg" },
];

export const categoryTitles = {
  rings: "Rings", earrings: "Earrings", necklaces: "Necklaces", bracelets: "Bracelets",
  anklets: "Anklets", men: "Men's Collection", gifts: "Gifts",
};
