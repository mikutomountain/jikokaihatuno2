"use client"

import FullCalendar from "@fullcalendar/react"
import dayGridPlugin from "@fullcalendar/daygrid"
import interactionPlugin from "@fullcalendar/interaction"
import { useState } from "react"
import { EventClickArg } from "@fullcalendar/core"

type EventType = {
  id: string
  title: string
  date: string
  attendance: "出席" | "欠席"
}

export default function CalendarPage() {
  const [events, setEvents] = useState<EventType[]>([])
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleDateClick = (info: any) => {
    setSelectedDate(info.dateStr)
    setIsModalOpen(true)
  }

  const handleSave = (eventName: string, attendance: string) => {
    if (!selectedDate) return

    const newEvent: EventType = {
      id: String(Date.now()),
      title: `${eventName} (${attendance})`,
      date: selectedDate,
      attendance: attendance as "出席" | "欠席",
    }

    setEvents([...events, newEvent])
    setIsModalOpen(false)
  }

const handleEventClick = (info: EventClickArg) => {
  setEvents((prevEvents) =>
    prevEvents.map((event) => {
      if (event.id === String(info.event.id)) {
        return {
          ...event,
          attendance: event.attendance === "出席" ? "欠席" : "出席",
        }
      }
      return event
    })
  )
}
  return (
    <div className="p-6">
      <h1 className="text-2xl mb-4">
        イベント出欠管理
     </h1>

      <FullCalendar
        plugins={[dayGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        events={events.map((event)=>({
          id: event.id,
          title: event.title,
          date: event.date,
          backgroundColor: event.attendance === "出席" ? "green" : "red",
        }))}
        dateClick={handleDateClick}
        eventClick={handleEventClick} 
      />

      <EventModal
        isOpen={isModalOpen}
        date={selectedDate}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
      />
    </div>
  )
}

function EventModal({ isOpen, date, onClose, onSave }: any) {
  const [eventName, setEventName] = useState("")
  const [attendance, setAttendance] = useState("")

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl w-96 z-50">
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
          <button onClick={onClose}>キャンセル</button>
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





