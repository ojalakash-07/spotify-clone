import { Play, SkipBack, SkipForward, Volume2 } from "lucide-react"

function Player(){

return(

<div className="h-20 bg-neutral-900 border-t border-neutral-800 flex items-center justify-between px-6">

<div className="flex items-center gap-4 w-1/4">

<img
src="https://picsum.photos/60"
className="rounded"
/>

<div>

<p className="text-sm font-semibold">
Blinding Lights
</p>

<p className="text-xs text-gray-400">
The Weeknd
</p>

</div>

</div>

<div className="flex flex-col items-center gap-2 w-2/4">

<div className="flex items-center gap-6">

<SkipBack size={20}/>

<button className="bg-white text-black p-2 rounded-full">
<Play size={16}/>
</button>

<SkipForward size={20}/>

</div>

<div className="w-full flex items-center gap-2">

<span className="text-xs text-gray-400">0:32</span>

<input
type="range"
className="w-full"
/>

<span className="text-xs text-gray-400">3:45</span>

</div>

</div>

<div className="flex items-center gap-3 w-1/4 justify-end">

<Volume2 size={20}/>

<input
type="range"
className="w-24"
/>

</div>

</div>

)

}

export default Player