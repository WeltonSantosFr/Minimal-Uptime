import { useEffect, useState } from "react";
import "./App.css";
import Button from "./Components/Button";
import DragHeader from "./Components/DragHeader";
import MonitorList from "./Components/MonitorList";
import NewItemModal from "./Components/NewItemModal";
import initDB from "./utils/initDb";
import { Plus } from "lucide-react";
import { getCurrentWindow } from "@tauri-apps/api/window"

function App() {
  const [newItemModalOpen, setNewItemModalOpen] = useState<boolean>(false);
  const [isDbReady, setIsDbReady] = useState<boolean>(false);
  const [refreshTrigger, setRefreshTrigger] = useState<number>(0)

  useEffect(() => {
    const setup = async () => {
      try {
        await initDB();
        setIsDbReady(true);
      } catch (error) {
        console.error("Error initializing database: ", error)
      }
    };

    setup()
  }, []);

  const handleItemCreated = () => {
    setRefreshTrigger(prev => prev + 1)
    setNewItemModalOpen(false)
  }

  if(!isDbReady) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-[#262626] text-white">
        Initializing Database
      </div>
    )
  }

  return (
    <div className="relative h-screen w-full flex flex-col overflow-hidden bg-[#262626] text-white font-semibold">
      <DragHeader />
      <div className="flex-1 w-full p-4 flex flex-col items-center justify-between gap-6">
        <Button text={"New"} icon={<Plus size={18}/>} onClick={() => setNewItemModalOpen(true)} />
        <MonitorList refreshTrigger={refreshTrigger}/>
        <Button text={"Quit"} onClick={() => getCurrentWindow().close()} />
      </div>
      {newItemModalOpen ? (
        <NewItemModal onSuccess={handleItemCreated} onClose={() => setNewItemModalOpen(false)} />
      ) : null}
    </div>
  );
}

export default App;
