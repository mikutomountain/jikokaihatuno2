"use client"
import { useState } from "react"

export default function EventModal({ isOpen, date, onClose, onSave }: any) {
  const [eventName, setEventName] = useState("")
  const [attendance, setAttendance] = useState("")

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl w-96">
        <h2 className="text-lg font-bold mb-4">{date}</h2>

        <input
          type="text"
          placeholder="イベント名"
          className="border p-2 w-full mb-3"
          value={eventName}
          onChange={(e) => setEventName(e.target.value)}
        />

        <select
          className="border p-2 w-full mb-3"
          value={attendance}
          onChange={(e) => setAttendance(e.target.value)}
        >
          <option value="">選択</option>
          <option value="出席">出席</option>
          <option value="欠席">欠席</option>
        </select>

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-3 py-1">
            キャンセル
          </button>
          <button
            onClick={() => onSave(eventName, attendance)}
            className="bg-blue-500 text-white px-3 py-1 rounded"
          >
            保存
          </button>
        </div>
      </div>
    </div>
  )
}
