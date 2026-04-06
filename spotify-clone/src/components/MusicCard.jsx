import { Play } from "lucide-react"

function MusicCard({title,artist,image}){

return(

<div className="group bg-neutral-900 p-4 rounded-lg hover:bg-neutral-800 transition cursor-pointer relative">

<img
src={image}
className="rounded-md mb-3"
/>

<h3 className="font-semibold">
{title}
</h3>

<p className="text-gray-400 text-sm">
{artist}
</p>

<button
className="
absolute
bottom-20
right-5
bg-green-500
p-3
rounded-full
opacity-0
group-hover:opacity-100
group-hover:translate-y-[-6px]
transition
shadow-lg
">

<Play size={18} fill="black"/>

</button>

</div>

)

}

export default MusicCard