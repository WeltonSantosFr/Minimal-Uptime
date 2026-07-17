import { getCurrentWindow } from "@tauri-apps/api/window";
import { X } from "lucide-react";
import IconButton from "./IconButton";

const DragHeader = () => {
  const minimizeToTray = async () => {
    await getCurrentWindow().hide();
  };
  return (
    <div
      onMouseDown={(e) => {
        if (e.buttons === 1) {
          getCurrentWindow().startDragging();
        }
      }}
      className="min-w-screen min-h-10 select-none bg-[#232323] flex items-center justify-center cursor-grab relative"
    >
      <span className="pointer-events-none">Minimal Uptime</span>
      <div
        className="absolute right-4"
        onMouseDown={(e) => {
          e.stopPropagation();
        }}
      >
        <IconButton onClick={minimizeToTray}>
          <X size={18} />
        </IconButton>
      </div>
    </div>
  );
};

export default DragHeader;
