"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { FiPackage, FiUsers, FiDollarSign } from "react-icons/fi";

export default function DashboardHome() {
  const { data: session, status } = useSession();
  const router = useRouter();

  // Example dynamic counters
  const [products, setProducts] = useState(0);
  const [users, setUsers] = useState(0);
  const [sales, setSales] = useState(0);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    // Simulate API data fetching with animation
    let prodTarget = 120;
    let userTarget = 85;
    let salesTarget = 4230;

    let prod = 0, user = 0, sale = 0;
    const interval = setInterval(() => {
      prod = Math.min(prod + 5, prodTarget);
      user = Math.min(user + 3, userTarget);
      sale = Math.min(sale + 100, salesTarget);

      setProducts(prod);
      setUsers(user);
      setSales(sale);

      if (prod === prodTarget && user === userTarget && sale === salesTarget) {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  if (status === "loading")
    return <p className="text-center mt-10">Checking session...</p>;
  if (!session) return null;

  return (
    <div className="mt-18 px-6">
      {/* Greeting Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Welcome back,{" "}
          <span className="text-purple-600">
            {session?.user?.name || "User"} 👋
          </span>
        </h1>
        <p className="text-gray-500 mt-2">
          Here’s an overview of your platform performance today.
        </p>
      </div>

      {/* Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Products */}
        <div className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-lg p-6 rounded-2xl transform hover:scale-105 transition">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-medium">Total Products</h2>
              <p className="text-3xl font-bold mt-2">{products}</p>
            </div>
            <FiPackage size={40} />
          </div>
        </div>

        {/* Users */}
        <div className="bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg p-6 rounded-2xl transform hover:scale-105 transition">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-medium">Users</h2>
              <p className="text-3xl font-bold mt-2">{users}</p>
            </div>
            <FiUsers size={40} />
          </div>
        </div>

        {/* Sales */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg p-6 rounded-2xl transform hover:scale-105 transition">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-medium">Sales</h2>
              <p className="text-3xl font-bold mt-2">${sales}</p>
            </div>
            <FiDollarSign size={40} />
          </div>
        </div>
      </div>
    </div>
  );
}
