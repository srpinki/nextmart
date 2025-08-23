"use client";

import { useEffect } from "react";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error("Error caught:", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center p-6">
      <h1 className="text-5xl font-bold text-red-600 mb-4">⚠️ Oops!</h1>
      <p className="text-lg mb-6 text-gray-700">
        Something went wrong. Please try again.
      </p>
      <button
        onClick={() => reset()}
        className="px-6 py-2 bg-purple-600 text-white rounded-lg shadow hover:bg-purple-700 transition"
      >
        🔄 Try Again
      </button>
    </div>
  );
}
