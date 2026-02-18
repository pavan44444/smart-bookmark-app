"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AddBookmark({ user }: any) {

const [title, setTitle] = useState("");
const [url, setUrl] = useState("");

const addBookmark = async () => {

if (!title || !url) return;

await supabase.from("bookmarks").insert({

title,

url,

user_id: user.id,

});

setTitle("");
setUrl("");

};

return (

<div className="mb-6">

<input

placeholder="Title"

value={title}

onChange={(e) => setTitle(e.target.value)}

className="p-2 mr-2 text-black rounded"

/>

<input

placeholder="URL"

value={url}

onChange={(e) => setUrl(e.target.value)}

className="p-2 mr-2 text-black rounded"

/>

<button

onClick={addBookmark}

className="bg-green-500 px-4 py-2 rounded"

>

Add

</button>

</div>

);

}
