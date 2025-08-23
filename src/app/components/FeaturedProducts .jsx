"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch("http://localhost:3000/api/products", {
          cache: "no-store",
        });
        if (!res.ok) throw new Error("Failed to fetch products");
        const data = await res.json();
        setProducts(data.slice(0, 3));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  if (loading)
    return <div className="text-center py-10 text-gray-400">Loading...</div>;
  if (error)
    return <div className="text-center py-10 text-red-500">{error}</div>;

  return (
    <section>
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Featured{" "}
          <span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
            Products
          </span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto mb-12">
          Discover our handpicked selection of premium products that customers
          love most
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product) => {
            const pid = product._id ?? product.id;
            return (
              <div
                key={pid}
                className="bg-gray-900 rounded-xl shadow-lg overflow-hidden hover:scale-105 transition-transform flex flex-col"
              >
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-56 object-cover"
                  />
                  <span
                    className={`absolute top-3 right-3 px-3 py-1 text-xs font-semibold rounded-full ${
                      product.stock
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {product.stock ? "In Stock" : "Out of Stock"}
                  </span>
                </div>

                <div className="p-5 text-left space-y-3 gap-3 ">
                  <span className="inline-block text-xs font-semibold text-white bg-gray-700 rounded-full px-3 py-1">
                    {product.category}
                  </span>

                  <h3 className="text-lg font-bold text-white">
                    {product.name}
                  </h3>

                  <p className="text-gray-400 text-sm line-clamp-2">
                    {product.description}
                  </p>

                  <p className="text-xl font-semibold text-purple-400 mt-1">
                    ${Number(product.price).toFixed(2)}
                  </p>

                  {/* View Details button */}
                  <div>
                    <Link
                      href={`/products/${pid}`}
                      className="mt-auto inline-flex items-center justify-center w-full px-4 py-2 rounded-lg font-medium text-white bg-gradient-to-r from-purple-500 to-blue-500 hover:opacity-90 transition"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12">
          <Link
            href="/products"
            className="inline-flex cursor-pointer px-6 py-3 rounded-lg font-medium text-white bg-gradient-to-r from-purple-500 to-blue-500 hover:opacity-90 transition"
          >
            View All Products →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
