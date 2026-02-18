"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function BookmarkList({ user }: any) {

const [bookmarks, setBookmarks] = useState<any[]>([]);

useEffect(() => {

fetchBookmarks();

const channel = supabase

.channel("bookmarks")

.on(

"postgres_changes",

{

event: "*",

schema: "public",

table: "bookmarks",

},

fetchBookmarks

)

.subscribe();

return () => {

supabase.removeChannel(channel);

};

}, []);

const fetchBookmarks = async () => {

const { data } = await supabase

.from("bookmarks")

.select("*")

.eq("user_id", user.id)

.order("created_at", { ascending: false });

setBookmarks(data || []);

};

const deleteBookmark = async (id: any) => {

await supabase.from("bookmarks").delete().eq("id", id);

};

return (

<div>

{bookmarks.map((b: any) => (

<div

key={b.id}

className="bg-gray-800 p-4 mb-2 rounded flex justify-between"

>

<div>

<h2>{b.title}</h2>

<a href={b.url} target="_blank">

{b.url}

</a>

</div>

<button

onClick={() => deleteBookmark(b.id)}

className="bg-red-500 px-3 py-1 rounded"

>

Delete

</button>

</div>

))}

</div>

);

}
