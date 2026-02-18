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

<div className="h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-900 to-black">

<h1 className="text-4xl font-bold mb-6">

Smart Bookmark Manager

</h1>

<button

onClick={login}

className="bg-white text-black px-6 py-3 rounded-lg hover:scale-105 transition"

>

Login with Google

</button>

</div>

);

}
