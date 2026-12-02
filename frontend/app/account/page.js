"use client";
import { useEffect, useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
const field = "w-full rounded border border-silver-300 px-3 py-2";

export default function Account() {
  const [mode, setMode] = useState("login");
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => { try { setUser(JSON.parse(localStorage.getItem("user"))); } catch {} }, []);

  const submit = async (e) => {
    e.preventDefault();
    setError(""); setBusy(true);
    try {
      const res = await fetch(`${API}/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Something went wrong");
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      setUser(data.user);
    } catch (err) {
      setError(err.message === "Failed to fetch" ? "Cannot reach the server. Start the backend (npm run dev in /backend)." : err.message);
    } finally { setBusy(false); }
  };
  const logout = () => { localStorage.removeItem("token"); localStorage.removeItem("user"); setUser(null); };

  if (user)
    return (
      <main className="mx-auto max-w-md px-6 py-20 text-center">
        <h1 className="font-serif text-4xl">Hello, {user.name}</h1>
        <p className="mt-2 text-silver-500">{user.email}</p>
        <button onClick={logout} className="mt-6 rounded border border-ink px-6 py-3">Log out</button>
      </main>
    );

  return (
    <main className="mx-auto max-w-md px-6 py-16">
      <h1 className="font-serif text-4xl">{mode === "login" ? "Log in" : "Create account"}</h1>
      <form onSubmit={submit} className="mt-6 space-y-4">
        {mode === "signup" && <input name="name" required placeholder="Full name" className={field} />}
        <input name="email" type="email" required placeholder="Email" className={field} />
        <input name="password" type="password" required minLength={6} placeholder="Password (6+ characters)" className={field} />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button disabled={busy} className="w-full rounded bg-ink py-3 text-white disabled:opacity-60">{busy ? "Please wait..." : mode === "login" ? "Log in" : "Sign up"}</button>
      </form>
      <button onClick={() => { setMode(mode === "login" ? "signup" : "login"); setError(""); }} className="mt-4 text-sm underline">
        {mode === "login" ? "New here? Create an account" : "Already have an account? Log in"}
      </button>
    </main>
  );
}
