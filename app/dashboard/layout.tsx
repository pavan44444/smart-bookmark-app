"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import AddBookmark from "@/components/AddBookmark";
import BookmarkList from "@/components/BookmarkList";
import Navbar from "@/components/Navbar";

export default function Dashboard() {

const [user, setUser]: any = useState(null);

useEffect(() => {

supabase.auth.getUser().then(({ data }) => {

if (!data.user) {

window.location.href = "/";

} else {

setUser(data.user);

}

});

}, []);

if (!user) return null;

return (

<div>

<Navbar />

<div className="p-10">

<AddBookmark user={user} />

<BookmarkList user={user} />

</div>

</div>

);
}
