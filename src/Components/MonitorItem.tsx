import Database from "@tauri-apps/plugin-sql";
import { useEffect, useState } from "react";
import IconButton from "./IconButton";
import { Trash } from "lucide-react";
import { fetch } from "@tauri-apps/plugin-http";

interface MonitorItemProps {
  data: {
    id: number;
    name: string;
    url: string;
    interval: number;
  };
  onDelete: () => void;
  onStatusChange: (id:number, status: "online" | "offline") => void;
}

const MonitorItem = ({ data, onDelete, onStatusChange }: MonitorItemProps) => {
  const [status, setStatus] = useState<"loading" | "online" | "offline">(
    "loading",
  );

  useEffect(() => {
    const checkApi = async () => {
      setStatus("loading");
      try {
        const response = await fetch(data.url, { method: "GET" });
        const newStatus = response.ok ? "online" : "offline";
        setStatus(newStatus);
        onStatusChange(data.id, newStatus)
      } catch (error) {
        console.error("Error checking API: ", error);
      }
    };

    checkApi();

    const intervalMs = data.interval * 60 * 1000;
    const intervalId = setInterval(checkApi, intervalMs);

    return () => clearInterval(intervalId);
  }, [data.url, data.interval]);

  const dotColor =
    status === "online"
      ? "bg-[#00CA4E] shadow-[0_0_10px_#00CA4E]"
      : status === "offline"
        ? "bg-[#FF605C] shadow-[0_0_15px_#FF605C]"
        : "bg-[#FFBD44] shadow-[0_0_15px_#FFBD44] animate-pulse";

  const deleteMonitor = async () => {
    const db = await Database.load("sqlite:monitors.db");
    try {
      await db.execute("DELETE FROM monitors WHERE id = $1", [data.id]);
      onDelete();
    } catch (error) {
      console.error("Error deleting monitor item: ", error);
    }
  };

  return (
    <div className="flex gap-3 items-center px-4 bg-[#262626] hover:bg-[#202020] w-full rounded-[7px] h-14">
      <div className="flex flex-col items-start flex-1 min-w-0">
        <span className="truncate w-full">{data.name}</span>
        <span className="truncate w-full text-xs font-thin">{data.url}</span>
      </div>
      <div className="flex items-center gap-1">
        <IconButton onClick={deleteMonitor}>
          <Trash size={18} />
        </IconButton>
      </div>
      <div
        className={`min-w-8 min-h-8 rounded-full shrink-0 ${dotColor}`}
      ></div>
    </div>
  );
};

export default MonitorItem;
