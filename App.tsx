import { useState } from "react";
import type { Equipment } from "./types";
import { EquipmentList } from "./components/EquipmentList";
import { AddForm } from "./components/AddForm";
import { addItem, borrowItem, listAvailable, removeItem, returnItem } from "./domain/borrowRules";
import { loadItems, saveItems } from "./data/store";
import { useDocumentTitle } from "./hooks/useDocumentTitle";

const USER_ID = "ก้อง";

export default function App() {
  const [items, setItems] = useState<Equipment[]>(loadItems);
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(true);
  const availableCount = listAvailable(items).length;

  useDocumentTitle(`ว่าง ${availableCount} ชิ้น`);

  function handleBorrow(id: number) {
    try {
      const nextItems = borrowItem(items, id, USER_ID);
      setItems(nextItems);
      saveItems(nextItems);
      setMessage("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "ยืมอุปกรณ์ไม่สำเร็จ");
    }
  }

  function handleReturn(id: number) {
    try {
      const nextItems = returnItem(items, id);
      setItems(nextItems);
      saveItems(nextItems);
      setMessage("");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "คืนอุปกรณ์ไม่สำเร็จ");
    }
  }

  function handleRemove(id: number) {
    const nextItems = removeItem(items, id);
    setItems(nextItems);
    saveItems(nextItems);
    setMessage("");
  }

  function handleAdd(name: string): boolean {
    try {
      const nextItems = addItem(items, name);
      setItems(nextItems);
      saveItems(nextItems);
      setMessage("");
      return true;
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "เพิ่มอุปกรณ์ไม่สำเร็จ");
      return false;
    }
  }

  return (
    <main>
      <h1>ระบบยืม-คืนอุปกรณ์</h1>
      <p>มีอุปกรณ์ {items.length} รายการ ว่าง {availableCount}</p>
      {message !== "" && <p role="alert">{message}</p>}
      <EquipmentList
        items={items}
        onBorrow={handleBorrow}
        onReturn={handleReturn}
        onRemove={handleRemove}
      />
      <button type="button" onClick={() => setOpen(!open)}>
        {open ? "ซ่อนฟอร์ม" : "เปิดฟอร์ม"}
      </button>
      {open && <AddForm onAdd={handleAdd} />}
    </main>
  );
}
