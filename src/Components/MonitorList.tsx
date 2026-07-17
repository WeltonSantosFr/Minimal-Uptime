import Database from "@tauri-apps/plugin-sql";
import { useEffect, useState } from "react";
import MonitorItem from "./MonitorItem";
import { invoke } from "@tauri-apps/api/core";

export interface Monitor {
  id: number;
  name: string;
  url: string;
  interval: number;
}

interface MonitorListProps {
  refreshTrigger: number;
}

const MonitorList = ({ refreshTrigger }: MonitorListProps) => {
  const [monitors, setMonitors] = useState<Monitor[]>([]);
  const [statuses, setStatuses] = useState<Record<number, string>>({});

  const handleStatusChange = (id: number, status: string) => {
    setStatuses((prev) => ({ ...prev, [id]: status }));
  };

  const fetchMonitors = async () => {
    const db = await Database.load("sqlite:monitors.db");
    const result = await db.select<Monitor[]>("SELECT * FROM monitors");
    setMonitors(result);
  };

  useEffect(() => {
    fetchMonitors();
  }, [refreshTrigger]);

  useEffect(() => {
    const hasError = monitors.some(monitor => statuses[monitor.id] === "offline");

    invoke("update_tray_icon", { hasError }).catch(console.error);
  }, [statuses, monitors])

  return (
    <div className="bg-[#343434] w-full h-full overflow-y-auto rounded-[7px] flex flex-col items-center justify-start p-4 gap-4">
      {monitors.map((monitor) => (
        <MonitorItem
          key={monitor.id}
          data={monitor}
          onDelete={fetchMonitors}
          onStatusChange={handleStatusChange}
        />
      ))}
    </div>
  );
};

export default MonitorList;
