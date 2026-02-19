"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import AddBookmark from "@/components/AddBookmark";
import BookmarkList from "@/components/BookmarkList";

export default function Dashboard() {

  const [user, setUser] = useState<any>(null);

  // ⭐ refresh trigger
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {

    supabase.auth.getUser().then(({ data }) => {

      setUser(data.user);

    });

  }, []);

  // ⭐ this will refresh bookmark list instantly
  const handleRefresh = () => {

    setRefresh(prev => prev + 1);

  };

  if (!user) return null;

  return (

    <div className="max-w-6xl mx-auto p-6">

      <AddBookmark
        user={user}
        onAdd={handleRefresh}
      />

      <div className="mt-6 h-[500px] overflow-y-auto pr-2">

        <BookmarkList
          user={user}
          refresh={refresh}
        />

      </div>

    </div>

  );

}
