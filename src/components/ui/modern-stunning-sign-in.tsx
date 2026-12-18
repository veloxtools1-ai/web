"use client";

import * as React from "react";
import { useState } from "react";

export interface SignIn1Props {
  onSuccess?: (email: string) => void;
  onBackToStore?: () => void;
}

const SignIn1: React.FC<SignIn1Props> = ({ onSuccess, onBackToStore }) => {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const validateEmail = (emailStr: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailStr);
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (mode === "signup" && !name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }
    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    try {
      localStorage.setItem(
        "velox_member_user",
        JSON.stringify({ name: name || email.split("@")[0], email })
      );
    } catch {}
    setSuccessMsg(
      mode === "signup"
        ? "Welcome to VELOX! Your member account is ready."
        : "Welcome back to VELOX! Redirecting to the store..."
    );
    if (onSuccess) {
      setTimeout(() => onSuccess(email), 900);
    }
  };

  const handleGoogleSignIn = () => {
    setError("");
    try {
      localStorage.setItem(
        "velox_member_user",
        JSON.stringify({ name: "VELOX Member", email: "member@velox.store" })
      );
    } catch {}
    setSuccessMsg("Signed in with Google! Redirecting to the store...");
    if (onSuccess) {
      setTimeout(() => onSuccess("member@velox.store"), 900);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0C0C0E] relative overflow-hidden w-full px-4 py-24">
      {/* Subtle Ambient Fashion Studio Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1800&q=85")',
          backgroundSize: "cover",
          backgroundPosition: "center 25%",
          filter: "blur(24px) saturate(0.8)",
          transform: "scale(1.1)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.08)_0%,rgba(12,12,14,0.92)_65%,#0C0C0E_100%)]"
      />

      {/* Centered Glass Card */}
      <div className="relative z-10 w-full max-w-md rounded-3xl bg-gradient-to-b from-white/[0.12] to-[#141417]/95 border border-white/15 backdrop-blur-2xl shadow-[0_30px_80px_rgba(0,0,0,0.65)] p-7 sm:p-9 flex flex-col items-center">
        {/* VELOX Monogram Badge */}
        <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-white/15 border border-white/25 mb-5 shadow-lg">
          <span
            className="text-white text-2xl font-bold tracking-widest"
            style={{ fontFamily: "var(--font-display, 'Cormorant Garamond', Georgia, serif)" }}
          >
            V
          </span>
        </div>

        {/* Title & Subtitle */}
        <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-white/60 mb-1.5">
          VELOX MEMBER CLUB
        </span>
        <h1
          className="text-2xl sm:text-3xl font-semibold text-white mb-2 text-center"
          style={{ fontFamily: "var(--font-display, 'Cormorant Garamond', Georgia, serif)" }}
        >
          {mode === "signin" ? "Welcome Back" : "Create Your Account"}
        </h1>
        <p className="text-xs sm:text-sm text-gray-300/80 text-center mb-6 max-w-xs">
          {mode === "signin"
            ? "Sign in for faster checkout, order updates, and early access to new drops."
            : "Join for free to save your favorite styles and get member-only perks."}
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col w-full gap-4">
          <div className="w-full flex flex-col gap-3">
            {mode === "signup" && (
              <input
                placeholder="Full Name"
                type="text"
                value={name}
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-white/40 transition"
                onChange={(e) => setName(e.target.value)}
              />
            )}
            <input
              placeholder="Email address"
              type="email"
              value={email}
              className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-white/40 transition"
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              placeholder="Password"
              type="password"
              value={password}
              className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/10 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-white/40 transition"
              onChange={(e) => setPassword(e.target.value)}
            />
            {error && (
              <div className="text-xs sm:text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-3.5 py-2 text-left">
                {error}
              </div>
            )}
            {successMsg && (
              <div className="text-xs sm:text-sm text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 rounded-xl px-3.5 py-2.5 text-left font-medium">
                ✓ {successMsg}
              </div>
            )}
          </div>

          <hr className="border-white/10 my-1" />

          <div>
            <button
              type="submit"
              className="w-full bg-white text-[#0A0A0A] font-bold px-5 py-3.5 rounded-full shadow-lg hover:bg-gray-100 transition mb-3 text-sm cursor-pointer"
            >
              {mode === "signin" ? "Sign In" : "Create Free Account"}
            </button>

            {/* Google Sign In */}
            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-b from-[#232526] to-[#2d2e30] border border-white/10 rounded-full px-5 py-3.5 font-medium text-white shadow hover:brightness-110 transition mb-3 text-sm cursor-pointer"
            >
              <img
                src="https://cdn.21st.dev/assets/mirror/38/38146bfd9eff6dbf0d74771f2e625c70d87d3770e0d080dbb6e50db1d5403f46.svg"
                alt="Google"
                className="w-5 h-5"
              />
              Continue with Google
            </button>

            <div className="w-full text-center mt-2">
              <span className="text-xs text-gray-400">
                {mode === "signin" ? "Don't have an account? " : "Already have an account? "}
                <button
                  type="button"
                  onClick={() => {
                    setError("");
                    setSuccessMsg("");
                    setMode(mode === "signin" ? "signup" : "signin");
                  }}
                  className="underline text-white hover:text-gray-200 font-semibold cursor-pointer bg-transparent border-none"
                >
                  {mode === "signin" ? "Sign up, it's free!" : "Sign in here"}
                </button>
              </span>
            </div>

            {onBackToStore && (
              <div className="w-full text-center mt-4 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={onBackToStore}
                  className="text-xs text-gray-300 hover:text-white transition cursor-pointer bg-transparent border-none"
                >
                  ← Back to Shopping
                </button>
              </div>
            )}
          </div>
        </form>
      </div>

      {/* User Count and Avatars */}
      <div className="relative z-10 mt-8 flex flex-col items-center text-center">
        <p className="text-gray-300 text-xs sm:text-sm mb-3">
          Join <span className="font-semibold text-white">12,000+ customers</span> shopping with{" "}
          <span className="font-semibold text-white">VELOX</span>.
        </p>
        <div className="flex -space-x-2">
          <img
            src="https://cdn.21st.dev/assets/mirror/a6/a634d4f02fe5b77804943c1d74b8d70e35ffe26454e0e9af9717432a2c72bfde.jpg"
            alt="Customer"
            className="w-8 h-8 rounded-full border-2 border-[#121212] object-cover"
          />
          <img
            src="https://cdn.21st.dev/assets/mirror/d8/d8dab29a5736d5c2b0084d720d3db02c785560071609be501541922928fdf831.jpg"
            alt="Customer"
            className="w-8 h-8 rounded-full border-2 border-[#121212] object-cover"
          />
          <img
            src="https://cdn.21st.dev/assets/mirror/d1/d1a3e08d4e37d6ee2b7de1db8df87c1dc7acd8ffb004caaf980917de518a60c9.jpg"
            alt="Customer"
            className="w-8 h-8 rounded-full border-2 border-[#121212] object-cover"
          />
          <img
            src="https://cdn.21st.dev/assets/mirror/f0/f07b84f12ef125cbb837a7bd64da401992f5f62bd55fee10d01cd3dcc8abae80.jpg"
            alt="Customer"
            className="w-8 h-8 rounded-full border-2 border-[#121212] object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export { SignIn1 };

export default SignIn1;
