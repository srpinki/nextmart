import Link from "next/link";
import { headers } from "next/headers";

async function getProducts() {
   const host = (await headers()).get("host"); // e.g. localhost:3000
  const protocol = process.env.NODE_ENV === "development" ? "http" : "https";
  const res = await fetch(`${protocol}://${host}/products.json`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}


export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Products</h1>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <li key={p.id} className="rounded-2xl border p-5">
            <h3 className="font-semibold">{p.name}</h3>
            <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
              {p.description}
            </p>
            <p className="mt-2 font-medium">${p.price}</p>
            <Link href={`/products/${p.id}`} className="mt-3 inline-block underline">
              Details
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
