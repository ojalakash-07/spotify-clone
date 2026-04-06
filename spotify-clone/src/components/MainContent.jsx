import MusicCard from "./MusicCard"

function MainContent(){

const songs=[

{
title:"Chill Mix",
artist:"Various Artists",
image:"https://picsum.photos/200?1"
},

{
title:"Top Hits",
artist:"Global",
image:"https://picsum.photos/200?2"
},

{
title:"Daily Mix",
artist:"Personal",
image:"https://picsum.photos/200?3"
},

{
title:"LoFi Beats",
artist:"Relax",
image:"https://picsum.photos/200?4"
},

{
title:"Workout",
artist:"Energy",
image:"https://picsum.photos/200?5"
},

{
title:"Focus",
artist:"Study",
image:"https://picsum.photos/200?6"
}

]

return(

<div className="p-6 overflow-y-auto scrollbar">

<h2 className="text-3xl font-bold mb-6">
Good Evening
</h2>

<div className="grid grid-cols-5 gap-6">

{songs.map((song,i)=>(
<MusicCard key={i} {...song}/>
))}

</div>

</div>

)

}

export default MainContent