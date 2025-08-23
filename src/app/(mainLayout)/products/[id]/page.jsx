"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { FaStar, FaHeart, FaShareAlt, FaShoppingCart, FaEye } from "react-icons/fa";
import Link from "next/link";

export default function ProductDetailsClient() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch("/api/products", {
          cache: "no-store",
        });
        if (!res.ok) throw new Error("Failed to load product");
        const data = await res.json();

        const current = data.find((item) => String(item._id) === String(id));
        setProduct(current);

        // Related products (exclude current, same category if available)
        const filtered = data.filter(
          (item) => String(item._id) !== String(id) && item.category === current?.category
        );
        setRelated(filtered.slice(0, 4)); // show max 4
      } catch (e) {
        setErr(e.message);
      }
    }
    if (id) fetchProduct();
  }, [id]);

  if (err) return <div className="text-red-600">{err}</div>;
  if (!product) return <div className="text-center py-10">Loading…</div>;

  return (
    <div className="bg-[#0A0F1C] text-white px-6 py-12">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 my-8">
        {/* Left: Product Image */}
        <div className="flex items-center">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[400px] object-contain rounded-xl shadow-lg bg-black/20"
          />
        </div>

        {/* Right: Product Info */}
        <div className="space-y-6">
          <h1 className="text-3xl md:text-4xl font-bold">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} />
            ))}
            <span className="text-gray-400 text-sm">(4.9/5 • 128 reviews)</span>
          </div>

          <p className="text-gray-400">{product.description}</p>

          {/* Price */}
          <p className="text-3xl font-bold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">${product.price}</p>

          {/* Features */}
          <div>
            <h2 className="font-semibold mb-2">Key Features</h2>
            <ul className="grid grid-cols-2 gap-2 text-sm text-gray-300">
              <li>✔ Heart Rate Monitor</li>
              <li>✔ Water Resistant</li>
              <li>✔ GPS Tracking</li>
              <li>✔ 7-day Battery</li>
            </ul>
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold shadow-lg text-white bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 transition">
              <FaShoppingCart /> Add to Cart
            </button>
            <button className="p-3 rounded-lg bg-white/10 hover:bg-white/20 transition">
              <FaHeart />
            </button>
            <button className="p-3 rounded-lg bg-white/10 hover:bg-white/20 transition">
              <FaShareAlt />
            </button>
          </div>

          {/* Extra Info */}
          <div className="grid grid-cols-2 gap-6 mt-6 text-sm text-gray-300">
            <div>
              <p className="font-semibold text-white">Free Shipping:</p>
              <p>On orders over $50</p>
            </div>
            <div>
              <p className="font-semibold text-white">Return Policy:</p>
              <p>30-day returns</p>
            </div>
            <div>
              <p className="font-semibold text-white">Warranty:</p>
              <p>2-year manufacturer warranty</p>
            </div>
            <div>
              <p className="font-semibold text-white">Support:</p>
              <p>24/7 customer support</p>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div className="max-w-7xl mx-auto mt-16">
          <h2 className="text-2xl font-bold mb-6">Related Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {related.map((item) => (
              <div
                key={item._id}
                className="relative bg-white/10 rounded-xl overflow-hidden shadow-md hover:scale-105 transition"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-52 object-cover"
                />
                <div className="p-4">
                  <p className="text-sm text-gray-400">{item.category}</p>
                  <h3 className="font-semibold text-lg">{item.name}</h3>
                  <p className="text-purple-400 font-bold">${item.price}</p>
                </div>
                <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 flex items-center justify-center transition">
                  <Link
                    href={`/products/${item._id}`}
                    className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-4 py-2 rounded-lg flex items-center gap-2"
                  >
                    <FaEye /> View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
