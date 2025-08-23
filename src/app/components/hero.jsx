// app/page.tsx or pages/index.tsx (depending on your Next.js setup)
import React from "react";

export default function Hero() {
  return (
    <div className="bg-base-200 min-h-screen flex flex-col items-center justify-center text-center px-6">

      {/* Hero Section */}
      <div className="hero min-h-screen bg-base-200 pt-20">
        <div className="hero-content text-center">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-7xl font-extrabold leading-tight">
              Discover Amazing 
              <br></br><span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
                Products
              </span>
            </h1>
            <p className="py-6 text-2xl text-foreground">
              Explore our curated collection of premium products designed to
              enhance your lifestyle
            </p>
            <div className="flex justify-center gap-4">
              <a href="/products" className="btn bg-gradient-to-r from-purple-500 to-blue-500 py-2 px-4 rounded-xl">Explore Products</a>
            </div>

            {/* Stats */}
            <div className="mt-12 flex flex-col md:flex-row justify-center gap-12 text-foreground">
              <div>
                <div className="text-3xl font-bold">1000+</div>
                <p className="text-gray-500">Products Available</p>
              </div>
              <div>
                <div className="text-3xl font-bold">50K+</div>
                <p className="text-gray-500">Happy Customers</p>
              </div>
              <div>
                <div className="text-3xl font-bold">4.9</div>
                <p className="text-gray-500">Average Rating</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
