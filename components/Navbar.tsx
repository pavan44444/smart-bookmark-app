"use client";

import { supabase } from "@/lib/supabase";

export default function Navbar() {

  const logout = async () => {
    await supabase.auth.signOut();

    window.location.href = "/";
  };

  return (

    <div className="flex justify-between px-10 py-4 bg-white/5 border-b border-white/10">

      <h1 className="text-2xl font-bold text-cyan-400">
        Smart Bookmark Manager
      </h1>

      <button
        onClick={logout}
        className="bg-red-500 px-5 py-2 rounded cursor-pointer hover:bg-red-600"
      >
        Logout
      </button>

    </div>

  );
}
