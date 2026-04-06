import { Home, Search, Library } from "lucide-react"

function Sidebar(){

return(

<div className="w-72 bg-black p-4 flex flex-col gap-6">

<h1 className="text-2xl font-bold mb-4">
Spotify
</h1>

<div className="flex flex-col gap-4">

<div className="flex items-center gap-3 text-white font-medium cursor-pointer">
<Home size={22}/>
Home
</div>

<div className="flex items-center gap-3 text-gray-400 hover:text-white cursor-pointer">
<Search size={22}/>
Search
</div>

<div className="flex items-center gap-3 text-gray-400 hover:text-white cursor-pointer">
<Library size={22}/>
Your Library
</div>

</div>

<div className="border-t border-neutral-800 pt-4 flex flex-col gap-2 text-gray-400 text-sm overflow-y-auto scrollbar">

<p className="hover:text-white cursor-pointer">Liked Songs</p>
<p className="hover:text-white cursor-pointer">Discover Weekly</p>
<p className="hover:text-white cursor-pointer">Release Radar</p>
<p className="hover:text-white cursor-pointer">Top Songs</p>
<p className="hover:text-white cursor-pointer">Chill Mix</p>
<p className="hover:text-white cursor-pointer">Coding Playlist</p>

</div>

</div>

)

}

export default Sidebar