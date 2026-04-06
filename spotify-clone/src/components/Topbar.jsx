function Topbar(){

  return(

    <div className="flex justify-between items-center p-6">

      <div className="flex gap-3">

        <button className="bg-black/60 px-3 py-1 rounded-full">
          ◀
        </button>

        <button className="bg-black/60 px-3 py-1 rounded-full">
          ▶
        </button>

      </div>

      <div className="flex items-center gap-3 bg-black px-4 py-1 rounded-full">

        <img
        src="https://i.pravatar.cc/40"
        className="w-7 h-7 rounded-full"
        />

        <p className="text-sm font-semibold">
          Ojal Akash
        </p>

      </div>

    </div>

  )

}

export default Topbar