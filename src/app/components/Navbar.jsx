import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-6 py-4 border-b">
      <Link href="/" className="text-xl font-semibold">NextMart</Link>
      <div className="flex items-center gap-4">
        <Link href="/products" className="hover:underline">Products</Link>
        <Link href="/login" className="hover:underline">Login</Link>
        <Link href="/dashboard/add-product" className="hover:underline">Add Product</Link>
        <ThemeToggle />
      </div>
    </nav>
  );
}
