"use client";
import Link from "next/link";
import { useState } from "react";
import { FaEnvelope, FaLock } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1a103f] via-[#0f172a] to-[#111827]">
      <div className="w-full max-w-md bg-[#0D0D0E] rounded-2xl shadow-xl p-8 space-y-6">
        {/* Logo */}
        <div className="text-center">
          <div className="flex justify-center items-center gap-2 text-primary text-2xl font-bold">
            <a href="/"><span className="text-3xl">🛍️</span> NextMart </a>
          </div>
        </div>

        {/* Title */}
        <div className="text-center">
          <h2 className="text-xl font-semibold text-white">Welcome Back</h2>
          <p className="text-sm text-gray-400">
            Sign in to your account to continue
          </p>
        </div>

        {/* Form */}
        <form className="space-y-4">
          {/* Email */}
          <label className="input input-bordered flex items-center gap-2">
            <FaEnvelope className="text-gray-400" />
            <input
              type="email"
              className="grow"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          {/* Password */}
          <label className="input input-bordered flex items-center gap-2">
            <FaLock className="text-gray-400" />
            <input
              type="password"
              className="grow"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          {/* Sign In */}
          <button
            type="submit"
            className="btn w-full bg-gradient-to-r from-purple-600 to-blue-500 border-0 text-white py-2 rounded-2xl"
          >
            Sign In
          </button>
        </form>

        {/* Divider */}
        <div className="divider">or</div>

        {/* Google Button */}
        <button className="btn w-full btn-outline gap-2 flex items-center cursor-pointer">
          <FcGoogle /> Continue with Google
        </button>

        {/* Demo credentials */}
        <p className="text-xs text-center text-gray-400">
          Demo credentials: any email/password combination works
        </p>

        {/* Back to Home */}
        <div className="text-center">
          <Link href="/" className="text-sm text-blue-400 hover:underline">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
