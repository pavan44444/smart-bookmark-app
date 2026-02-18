"use client";

import { supabase } from "@/lib/supabase";

export default function Navbar() {

const logout = async () => {

await supabase.auth.signOut();

window.location.href = "/";

};

return (

<div className="flex justify-between items-center px-10 py-4 border-b border-white/10 bg-white/5 backdrop-blur-lg">


<h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">

Smart Bookmark

</h1>


<button

onClick={logout}

className="bg-gradient-to-r from-red-500 to-pink-500 px-5 py-2 rounded-lg hover:scale-105 transition"

>

Logout

</button>


</div>

);

}
