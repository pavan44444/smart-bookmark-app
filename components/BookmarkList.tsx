"use client";

import { useEffect, useState, useCallback } from "react";
import { supabase } from "@/lib/supabase";

export default function BookmarkList({ user, refresh = 0 }: any) {

  const [bookmarks, setBookmarks] = useState<any[]>([]);
  const [sort, setSort] = useState("new");

  // ✅ useCallback prevents stale closure
  const fetchBookmarks = useCallback(async () => {

    if (!user?.id) return;

    const { data, error } = await supabase
      .from("bookmarks")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: sort === "old" });

    if (!error) {
      setBookmarks(data || []);
    }

  }, [user?.id, sort]);


useEffect(() => {

  if (!user?.id) return;

  fetchBookmarks();

  const channel = supabase
    .channel(`bookmarks-${user.id}`)
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "bookmarks",
        filter: `user_id=eq.${user.id}`,
      },
      (payload) => {
        console.log("INSERT:", payload);
        fetchBookmarks();
      }
    )
    .on(
      "postgres_changes",
      {
        event: "DELETE",
        schema: "public",
        table: "bookmarks",
        filter: `user_id=eq.${user.id}`,
      },
      (payload) => {
        console.log("DELETE:", payload);

        // ⭐ instant remove without fetch
        setBookmarks(prev =>
          prev.filter(b => b.id !== payload.old.id)
        );
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };

}, [user?.id, sort, refresh]);

const deleteBookmark = async (e: any, id: string) => {

  e.stopPropagation();

  const confirmDelete = window.confirm(
    "Are you sure you want to delete this bookmark?"
  );

  if (!confirmDelete) return;

  setBookmarks(prev => prev.filter(b => b.id !== id));

  await supabase
    .from("bookmarks")
    .delete()
    .eq("id", id);

};


  const openLink = (url: string) => {
    window.open(url, "_blank");
  };



  const formatDate = (date: string) => {

    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  };



  const getFavicon = (url: string) => {

    try {

      const domain = new URL(url).hostname;

      return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;

    } catch {

      return null;

    }

  };



  return (

    <div>

      {/* FILTER */}

      <div className="flex justify-between mb-4">

        <h2 className="text-xl font-semibold">
          Your Bookmarks
        </h2>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="bg-black border border-white/20 px-3 py-1 rounded"
        >

          <option value="new">Newest First</option>
          <option value="old">Oldest First</option>

        </select>

      </div>



      {/* LIST */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

        {bookmarks.map((bookmark) => (

          <div
            key={bookmark.id}
            onClick={() => openLink(bookmark.url)}
            className="cursor-pointer bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition"
          >

            <div className="flex gap-3">

              {getFavicon(bookmark.url) && (

                <img
                  src={getFavicon(bookmark.url)!}
                  className="w-10 h-10"
                />

              )}

              <div>

                <h2 className="text-lg text-cyan-400">
                  {bookmark.title}
                </h2>

                <p className="text-gray-400 text-sm">
                  {bookmark.url}
                </p>

                <p className="text-gray-500 text-xs mt-1">
                  Added: {formatDate(bookmark.created_at)}
                </p>

              </div>

            </div>


            <div className="text-right mt-3">

              <button
                onClick={(e) => deleteBookmark(e, bookmark.id)}
                className="bg-red-500 px-3 py-1 rounded text-sm"
              >

                Delete

              </button>

            </div>


          </div>

        ))}

      </div>


    </div>

  );

}
