import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <nav className="w-full mx-auto py-4 border-b">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold">
          NextMart
        </Link>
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
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
