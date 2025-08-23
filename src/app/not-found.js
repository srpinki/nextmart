import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center p-6">
      <h1 className="text-7xl font-extrabold text-purple-600">404</h1>
      <p className="text-4xl mt-4 text-gray-700">Page Not Found</p>
      <Link
        href="/"
        className="mt-6 px-6 py-2 bg-gradient-to-r from-purple-500 to-blue-500 hover:opacity-90 transition text-white rounded-lg shadow "
      >
        ⬅ Back to Home
      </Link>
    </div>
  );
}
