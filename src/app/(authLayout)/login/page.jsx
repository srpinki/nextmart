"use client";

import Link from "next/link";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { FaEnvelope, FaLock } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { ImSpinner2 } from "react-icons/im";
import { useRouter } from "next/navigation";

export default function LoginPage() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const res = await signIn("credentials", {
      redirect: false, 
      email,
      password,
      callbackUrl: "/products",
    });

    setIsLoading(false);

    if (res?.error) {
      alert(res.error); // simple error handling (can improve with toast)
    } else {
      router.push("/products");
    }
  };

  const handleGoogleLogin = async (provider) => {
    setIsLoading(true);
    await signIn(provider, { callbackUrl: "/products" });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1a103f] via-[#0f172a] to-[#111827]">
      <div className="w-full max-w-md bg-[#0D0D0E] rounded-2xl shadow-xl p-8 space-y-6">
        {/* Logo */}
        <div className="text-center">
          <div className="flex justify-center items-center gap-2 text-primary text-2xl font-bold">
            <a className="text-white" href="/">
              <span className="text-2xl">🛍️</span> NextMart
            </a>
          </div>
        </div>

        {/* Title */}
        <div className="text-center">
          <h2 className="text-xl font-semibold text-white">Welcome Back</h2>
          <p className="text-sm text-white">Sign in to your account to continue</p>
        </div>

        {/* Form */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Email */}
          <label className="input input-bordered flex items-center gap-2 text-white">
            <FaEnvelope className="text-white" />
            <input
              type="email"
              className="grow bg-transparent focus:outline-none"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          {/* Password */}
          <label className="input input-bordered flex items-center gap-2 text-white">
            <FaLock className="text-white" />
            <input
              type="password"
              className="grow bg-transparent focus:outline-none"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>

          {/* Sign In */}
          <button
            type="submit"
            disabled={isLoading}
            className="btn w-full bg-gradient-to-r from-purple-600 to-blue-500 border-0 text-white py-2 rounded-2xl flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isLoading && <ImSpinner2 className="w-5 h-5 animate-spin" />}
            Sign In
          </button>
        </form>

        {/* Divider */}
        <div className="divider text-white">or</div>

        {/* Google Button */}
        <button
          onClick={handleGoogleLogin}
          disabled={isLoading}
          className="btn w-full btn-outline gap-2 flex items-center justify-center cursor-pointer text-white border-gray-500 disabled:opacity-50"
        >
          <FcGoogle className="text-xl" /> Continue with Google
        </button>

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
