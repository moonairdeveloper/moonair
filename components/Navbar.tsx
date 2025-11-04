"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import Swal from "sweetalert2";

export default function Header() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  // ✅ Check login status when component mounts
  useEffect(() => {
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();
      setIsLoggedIn(!!data.session); // true if logged in

      // 🔁 Listen for login/logout changes dynamically
      const { data: listener } = supabase.auth.onAuthStateChange(
        (_event, session) => {
          setIsLoggedIn(!!session);
        }
      );

      return () => listener.subscription.unsubscribe();
    };

    checkSession();
  }, []);

  // ✅ Logout function
  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      Swal.fire({
        icon: "error",
        title: "Logout Failed",
        text: error.message,
      });
    } else {
      Swal.fire({
        icon: "success",
        title: "Logged Out Successfully",
        showConfirmButton: false,
        timer: 1500,
      });
      router.push("/login");
    }
  };

  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-1 py-4 flex items-center justify-between">
        {/* ✅ Logo */}
        <Link href="/">
          <div className="flex flex-col items-start">
            <img
              src="https://b2b.moonair.dev/Logo_.png"
              alt="MoonAir Logo"
              className="w-32 h-auto"
            />
          </div>
        </Link>

        {/* ✅ Navigation */}
        <nav className="flex items-center text-medium font-bold gap-8">
          <Link
            href="/products"
            className="text-cyan-500 hover:text-cyan-600 transition-colors"
          >
            Products
          </Link>
          <Link
            href="/catalog"
            className="text-cyan-500 hover:text-cyan-600 transition-colors"
          >
            Catalog
          </Link>
          <Link
            href="/create-account"
            className="text-cyan-500 hover:text-cyan-600 transition-colors"
          >
            Create Account
          </Link>

          {/* ✅ Conditional Rendering Based on Auth */}
          {!isLoggedIn ? (
            <Link
              href="/login"
              className="text-cyan-500 hover:text-cyan-600 transition-colors"
            >
              Login
            </Link>
          ) : (
            <button
              onClick={handleLogout}
              className="text-cyan-500 hover:text-cyan-600 transition-colors"
            >
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
