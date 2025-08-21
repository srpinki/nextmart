// app/products/[id]/page.jsx
"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function ProductDetailsClient() {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    async function run() {
      try {
        const res = await fetch("/products.json", { cache: "no-store" });
        if (!res.ok) throw new Error("Failed to load products");
        const products = await res.json();
        setP(products.find((item) => String(item.id) === String(id)) || null);
      } catch (e) {
        setErr(e.message);
      }
    }
    run();
  }, [id]);

  if (err) return <div className="text-red-600">{err}</div>;
  if (!p) return <div>Loading…</div>;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">{p.name}</h1>
      <p className="text-muted-foreground">{p.description}</p>
      <p className="text-xl font-bold">${p.price}</p>
      {p.image && <img src={p.image} alt={p.name} className="w-64 rounded-xl border mt-4" />}
    </div>
  );
}
