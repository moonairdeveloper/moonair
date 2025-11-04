"use client";

import Header from "@/components/Navbar";
import { supabase } from "@/lib/supabaseClient";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

export default function Page() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      const { data, error } = await supabase.auth.getSession();

      if (error || !data.session) {
        Swal.fire("Access Denied", "Please login first!", "warning");
        router.push("/login");
      } else {
        setUser(data.session.user);
      }

      setLoading(false);
    };

    checkAuth();
  }, [router]);

  if (loading) {
    // Optional loading UI
    return (
      <div className="flex justify-center items-center min-h-screen text-xl font-semibold">
        Checking authentication...
      </div>
    );
  }

  return (
    <div>
      <Header />
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h1 className="text-3xl font-bold mb-4">Welcome</h1>
        {user && (
          <p className="text-gray-700">Logged in as: {user.email}</p>
        )}
      </div>
    </div>
  );
}
