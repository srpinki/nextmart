import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <nav className="w-full mx-auto py-4 shadow-md fixed top-0 left-0 z-50 bg-purple-500">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex justify-center items-center gap-2 text-primary text-2xl font-bold">
          <a href="/">
            <span className="text-3xl">🛍️</span> NextMart{" "}
          </a>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/products" className="hover:underline">
            Products
          </Link>
          <Link href="/login" className="hover:underline">
            Login
          </Link>
          <Link href="/dashboard/add-product" className="hover:underline">
            Add Product
          </Link>
          <Link href="/dashboard" className="hover:underline">
            Dashboard
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
