"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import AddBookmark from "@/components/AddBookmark";
import BookmarkList from "@/components/BookmarkList";
import Navbar from "@/components/Navbar";

export default function Dashboard() {

const [user, setUser] = useState<any>(null);

useEffect(() => {

supabase.auth.getSession().then(({ data }) => {

if (!data.session) {

window.location.href = "/";

} else {

setUser(data.session.user);

}

});

}, []);

if (!user) return null;

return (

<div className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#020617] to-black">


{/* NAVBAR */}

<Navbar />


{/* HEADER SECTION */}

<div className="px-10 pt-10 pb-5">

<h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">

Welcome, {user?.user_metadata?.name || "User"} 👋

</h1>


<p className="text-gray-400">

Manage your bookmarks beautifully and efficiently

</p>

</div>


{/* MAIN CONTENT */}

<div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-10 pb-10">


{/* LEFT SIDE */}

<div className="md:col-span-1">


<div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6 shadow-lg hover:shadow-cyan-500/10 transition">


<h2 className="text-xl font-semibold mb-4 text-cyan-400">

Add New Bookmark

</h2>


<AddBookmark user={user} />


</div>


</div>


{/* RIGHT SIDE */}

<div className="md:col-span-2">


<div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl p-6 shadow-lg hover:shadow-indigo-500/10 transition">


<h2 className="text-xl font-semibold mb-4 text-indigo-400">

Your Bookmarks

</h2>


<BookmarkList user={user} />


</div>


</div>


</div>


</div>

);

}
