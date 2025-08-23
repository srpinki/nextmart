"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaEnvelope, FaLock, FaUser } from "react-icons/fa";
import { ImSpinner2 } from "react-icons/im";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });

    setIsLoading(false);

    if (res.ok) {
      alert("Registration successful! Please login.");
      router.push("/login");
    } else {
      const { error } = await res.json();
      alert(error || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1a103f] via-[#0f172a] to-[#111827]">
      <div className="w-full max-w-md bg-[#0D0D0E] rounded-2xl shadow-xl p-8 space-y-6">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-white">Create Account</h2>
          <p className="text-sm text-white">Sign up to get started</p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <label className="input input-bordered flex items-center gap-2 text-white">
            <FaUser />
            <input
              type="text"
              className="grow bg-transparent focus:outline-none"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>

          <label className="input input-bordered flex items-center gap-2 text-white">
            <FaEnvelope />
            <input
              type="email"
              className="grow bg-transparent focus:outline-none"
              placeholder="Your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label className="input input-bordered flex items-center gap-2 text-white">
            <FaLock />
            <input
              type="password"
              className="grow bg-transparent focus:outline-none"
              placeholder="Your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>

          <button
            type="submit"
            disabled={isLoading}
            className="btn w-full bg-gradient-to-r from-purple-600 to-blue-500 border-0 text-white py-2 rounded-2xl flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isLoading && <ImSpinner2 className="w-5 h-5 animate-spin" />}
            Register
          </button>
        </form>
      </div>
    </div>
  );
}
