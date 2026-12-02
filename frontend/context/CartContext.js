"use client";
import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);
const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [wish, setWish] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => { setItems(read("cart", [])); setWish(read("wish", [])); setReady(true); }, []);
  useEffect(() => { if (ready) localStorage.setItem("cart", JSON.stringify(items)); }, [items, ready]);
  useEffect(() => { if (ready) localStorage.setItem("wish", JSON.stringify(wish)); }, [wish, ready]);

  const add = (p, qty = 1, size = null) => {
    const key = `${p.id}-${size || ""}`;
    setItems((prev) => prev.some((i) => i.key === key)
      ? prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i))
      : [...prev, { key, id: p.id, slug: p.slug, name: p.name, price: p.price, image: p.image, size, qty }]);
  };
  const setQty = (key, qty) => setItems((prev) => prev.map((i) => (i.key === key ? { ...i, qty: Math.max(1, qty) } : i)));
  const remove = (key) => setItems((prev) => prev.filter((i) => i.key !== key));
  const clear = () => setItems([]);
  const toggleWish = (id) => setWish((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));

  const count = items.reduce((n, i) => n + i.qty, 0);
  const total = items.reduce((n, i) => n + i.qty * i.price, 0);

  return (
    <CartContext.Provider value={{ items, add, setQty, remove, clear, count, total, wish, toggleWish }}>
      {children}
    </CartContext.Provider>
  );
}
export const useCart = () => useContext(CartContext);
