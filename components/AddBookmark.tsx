"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AddBookmark({ user, onAdd }: any) {

  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const isValidURL = (url: string) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const addBookmark = async () => {

    setError("");
    setSuccess("");

    if (!title.trim() || !url.trim()) {
      setError("Title and URL are required");

      // remove error after 4 sec
      setTimeout(() => setError(""), 4000);

      return;
    }

    if (!isValidURL(url)) {

      setError("Please enter valid URL (https://example.com)");

      setTimeout(() => setError(""), 4000);

      return;
    }

    const { error } = await supabase
      .from("bookmarks")
      .insert({
        title,
        url,
        user_id: user.id,
      });

    if (error) {

      setError("Failed to add bookmark");

      setTimeout(() => setError(""), 4000);

      return;
    }

    setSuccess("Bookmark added successfully");

    // ⭐ hide success after 4 seconds
    setTimeout(() => {
      setSuccess("");
    }, 4000);

    setTitle("");
    setUrl("");

    if (onAdd) onAdd();

  };

  return (

    <div className="flex flex-col gap-3 bg-white/5 p-4 rounded-xl border border-white/10">

      <h2 className="text-lg font-semibold text-cyan-400">
        Add Bookmark
      </h2>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter title"
        className="p-2 rounded bg-black border border-white/10 focus:outline-none focus:border-cyan-400"
      />

      <input
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Enter URL (https://example.com)"
        className="p-2 rounded bg-black border border-white/10 focus:outline-none focus:border-cyan-400"
      />

      {error && (
        <p className="text-red-400 text-sm">
          {error}
        </p>
      )}

      {success && (
        <p className="text-green-400 text-sm">
          {success}
        </p>
      )}

      <button
        onClick={addBookmark}
        className="bg-cyan-500 hover:bg-cyan-600 p-2 rounded cursor-pointer transition"
      >
        Add Bookmark
      </button>

    </div>

  );

}
