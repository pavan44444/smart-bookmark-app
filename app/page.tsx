"use client";

import { supabase } from "@/lib/supabase";

export default function Home() {

  const login = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: "http://localhost:3000/dashboard",
      },
    });
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-black to-slate-900">

      <div className="bg-white/5 p-10 rounded-xl border border-white/10 text-center">

        <h1 className="text-3xl font-bold text-white mb-6">
          Smart Bookmark Manager
        </h1>

        <button
          onClick={login}
          className="bg-gradient-to-r from-cyan-500 to-indigo-500 px-6 py-3 rounded-lg text-white cursor-pointer hover:scale-105 transition"
        >
          Login with Google
        </button>

      </div>

    </div>
  );
}
