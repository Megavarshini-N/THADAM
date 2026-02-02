"use client"

import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { Plus, Search } from "lucide-react"
import { useThadam } from "@/lib/thadam-context"

interface StealthNotesProps {
  onUnlock: () => void
}

const sampleNotes = [
  { id: 1, title: "Shopping List", content: "Milk, Bread, Eggs...", date: "Today" },
  { id: 2, title: "Meeting Notes", content: "Discuss project timeline...", date: "Yesterday" },
  { id: 3, title: "Ideas", content: "New app concept...", date: "Jan 28" },
]

export function StealthNotes({ onUnlock }: StealthNotesProps) {
  const { setStealthMode } = useThadam()
  const [notes] = useState(sampleNotes)
  const [pressCount, setPressCount] = useState(0)
  const pressTimer = useRef<NodeJS.Timeout | null>(null)

  const handleTitlePress = () => {
    setPressCount((prev) => {
      const newCount = prev + 1
      
      if (pressTimer.current) {
        clearTimeout(pressTimer.current)
      }
      
      pressTimer.current = setTimeout(() => {
        setPressCount(0)
      }, 500)
      
      if (newCount >= 5) {
        setStealthMode(false)
        onUnlock()
        return 0
      }
      
      return newCount
    })
  }

  return (
    <div className="min-h-screen bg-yellow-50">
      {/* Header */}
      <div className="sticky top-0 bg-yellow-50 p-4 pt-8 border-b border-yellow-200">
        <motion.button
          className="text-3xl font-bold text-yellow-900 select-none"
          onTouchStart={handleTitlePress}
          onMouseDown={handleTitlePress}
          whileTap={{ scale: 0.98 }}
        >
          Notes
        </motion.button>
        
        {/* Search bar */}
        <div className="mt-4 flex items-center gap-2 bg-yellow-100 rounded-lg px-3 py-2">
          <Search className="w-5 h-5 text-yellow-600" />
          <input
            type="text"
            placeholder="Search"
            className="flex-1 bg-transparent outline-none text-yellow-900 placeholder-yellow-600"
          />
        </div>
      </div>

      {/* Notes list */}
      <div className="p-4">
        <p className="text-sm text-yellow-700 mb-4">{notes.length} Notes</p>
        
        <div className="space-y-3">
          {notes.map((note) => (
            <motion.div
              key={note.id}
              className="bg-white rounded-xl p-4 shadow-sm border border-yellow-200"
              whileTap={{ scale: 0.98 }}
            >
              <h3 className="font-semibold text-yellow-900 mb-1">{note.title}</h3>
              <p className="text-sm text-yellow-700 truncate">{note.content}</p>
              <p className="text-xs text-yellow-500 mt-2">{note.date}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* FAB */}
      <motion.button
        className="fixed bottom-6 right-6 w-14 h-14 bg-yellow-500 rounded-full shadow-lg flex items-center justify-center"
        whileTap={{ scale: 0.9 }}
      >
        <Plus className="w-7 h-7 text-white" />
      </motion.button>

      {/* Hidden hint */}
      <div className="fixed bottom-2 left-1/2 -translate-x-1/2">
        <motion.div
          className="w-1 h-1 rounded-full bg-yellow-300"
          animate={{
            opacity: pressCount > 0 ? 1 : 0,
            scale: pressCount > 0 ? [1, 1.5, 1] : 1,
          }}
        />
      </div>
    </div>
  )
}
