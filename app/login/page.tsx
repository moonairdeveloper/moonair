"use client"; // <-- REQUIRED

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { supabase } from "../../lib/supabaseClient";
import logoimage from "../../public/moonair-login.png";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation"; // <-- FIXED import
import logo from "../../public/logo.png";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter(); // ✅ Now works in App Router

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      Swal.fire("Error", error.message, "error");
    } else {
      Swal.fire("Success", "Login successful!", "success");
      console.log(data);
      router.push("/dashboard");
    }
  };
  // Google login
  const handleGoogleSignIn = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
    });

    if (error) {
      Swal.fire("Error", error.message, "error");
    }
  };

  useEffect(() => {
    const checkUser = async () => {
      const { data } = await supabase.auth.getSession();
      if (data.session) router.push("/dashboard");
    };
    checkUser();
  }, [router]);

  return (
    <div className="min-h-screen m-5 flex flex-col md:flex-row items-center justify-center bg-white">
      
      {/* Left Section */}
      <div className="flex items-center  justify-center w-full md:w-1/2 bg-gray-50 p-4 overflow-hidden">
        <div className="relative w-full h-[88vh] flex items-center justify-center group">
          <Image
            src={logoimage}
            alt="MoonAir Advertisement"
            className="object-cover shadow  rounded-3xl w-full h-full transform transition-transform duration-700 ease-in-out group-hover:scale-105"
            priority
          />
        </div>
      </div>

      {/* Right Section (Login Form) */}
      <div className="flex items-center justify-center w-full md:w-1/2 p-6">
        <div className="w-full max-w-md bg-white shadow-xl rounded-xl p-8">
          {/* Logo */}
          <div className="text-center mb-8">
            <Image
              src={logo}
              alt="MoonAir Logo"
              width={180}
              height={120}
              className="mx-auto"
              priority
            />
          </div>

          {/* Email Sign In */}
          <form onSubmit={handleEmailSignIn} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500"
              required
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#3b82f6] hover:bg-blue-700 text-white font-medium py-3 rounded-lg transition-colors"
            >
              {loading ? "Signing in..." : "Sign In with Email"}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-gray-300"></div>
            <span className="text-gray-500 text-sm">OR</span>
            <div className="flex-1 h-px bg-gray-300"></div>
          </div>

          {/* Google Login */}
          <button
            onClick={handleGoogleSignIn}
            className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-medium py-3 rounded-full flex items-center justify-center gap-2 transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <text
                x="50%"
                y="50%"
                dominantBaseline="middle"
                textAnchor="middle"
              >
                G
              </text>
            </svg>
            Sign In with Google
          </button>

          <p className="text-center text-gray-600 text-sm mt-8">
            Please proceed to{" "}
            <Link
              href="/onboarding"
              className="font-semibold text-gray-900 hover:text-cyan-500 transition-colors"
            >
              Onboarding
            </Link>{" "}
            if an account is not created.
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
