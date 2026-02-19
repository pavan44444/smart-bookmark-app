"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Navbar from "@/components/Navbar";
import { useRouter } from "next/navigation";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {

    const getUser = async () => {

      const { data } = await supabase.auth.getUser();

      if (!data.user) {

        router.replace("/");

      } else {

        setUser(data.user);

      }

    };

    getUser();

  }, [router]);

  if (!user) {

    return (
      <div className="flex justify-center items-center h-screen text-white">
        Checking authentication...
      </div>
    );

  }

  return (

    <div className="min-h-screen bg-gradient-to-br from-[#020617] via-[#0f172a] to-black text-white">

      <Navbar />

      <div className="p-10">

        {children}

      </div>

    </div>

  );

}
