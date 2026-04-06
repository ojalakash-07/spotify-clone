import Sidebar from "./components/Sidebar"
import Topbar from "./components/Topbar"
import MainContent from "./components/MainContent"
import Player from "./components/Player"

function App() {

  return (
    <div className="h-screen flex flex-col bg-black text-white">

      <div className="flex flex-1 overflow-hidden">

        <Sidebar/>

        <div className="flex flex-col flex-1 bg-gradient-to-b from-[#3b1f72] via-[#121212] to-black">

          <Topbar/>

          <MainContent/>

        </div>

      </div>

      <Player/>

    </div>
  )
}

export default App