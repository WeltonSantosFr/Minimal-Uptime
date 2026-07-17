import Database from '@tauri-apps/plugin-sql';
import Button from "./Button";
import IconButton from "./IconButton";
import Input from "./Input";
import { X } from "lucide-react";
import { useState } from 'react';

interface NewItemModalProps {
  onSuccess: () => void
  onClose: () => any
}

const NewItemModal = ({onSuccess, onClose}: NewItemModalProps) => {
  const [name, setName] = useState<string>("")
  const [url, setUrl] = useState<string>("")
  const [intervalTime, setIntervalTime] = useState<number>(1)

  async function handleCreate() {
    if(!name || !url) return

    const db = await Database.load('sqlite:monitors.db');
    await db.execute(
      'INSERT INTO monitors (name, url, interval) VALUES ($1, $2, $3)',
      [name, url, intervalTime]
    )

    console.log("Item criado com sucesso!");
    onSuccess()
  }


  return (
    <div className="absolute inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div className="w-full bg-[#262626] p-4 rounded-[7px] flex flex-col gap-4 shadow-xl">
        <div className="flex justify-end">
          <IconButton onClick={onClose}>
            <X size={18} strokeWidth={2}/>
          </IconButton>
        </div>
        <Input type="text" placeholder="Name" onChange={(e) => setName(e.target.value)} />
        <Input type="text" placeholder="Url" onChange={(e) => setUrl(e.target.value)} />
        <Input type="number" min={1} placeholder="Interval (minutes)" onChange={(e) => setIntervalTime(Number(e.target.value))} />
        <Button text={"Create"} onClick={handleCreate} />
      </div>
    </div>
  );
};

export default NewItemModal;
