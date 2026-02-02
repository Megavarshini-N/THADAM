"use client"

import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { useThadam } from "@/lib/thadam-context"

interface StealthCalculatorProps {
  onUnlock: () => void
}

export function StealthCalculator({ onUnlock }: StealthCalculatorProps) {
  const { setStealthMode } = useThadam()
  const [display, setDisplay] = useState("0")
  const [pressCount, setPressCount] = useState(0)
  const pressTimer = useRef<NodeJS.Timeout | null>(null)

  const handleTitlePress = () => {
    setPressCount((prev) => {
      const newCount = prev + 1
      
      // Clear existing timer
      if (pressTimer.current) {
        clearTimeout(pressTimer.current)
      }
      
      // Set new timer to reset count
      pressTimer.current = setTimeout(() => {
        setPressCount(0)
      }, 500)
      
      // Unlock after 5 rapid taps
      if (newCount >= 5) {
        setStealthMode(false)
        onUnlock()
        return 0
      }
      
      return newCount
    })
  }

  const handleNumber = (num: string) => {
    setDisplay((prev) => (prev === "0" ? num : prev + num))
  }

  const handleOperator = (op: string) => {
    setDisplay((prev) => prev + ` ${op} `)
  }

  const handleClear = () => {
    setDisplay("0")
  }

  const handleEquals = () => {
    try {
      // Simple evaluation (in production, use a proper math parser)
      const result = Function(`"use strict"; return (${display.replace(/x/g, "*")})`)()
      setDisplay(String(result))
    } catch {
      setDisplay("Error")
    }
  }

  const buttons = [
    ["C", "+/-", "%", "/"],
    ["7", "8", "9", "x"],
    ["4", "5", "6", "-"],
    ["1", "2", "3", "+"],
    ["0", ".", "="],
  ]

  return (
    <div className="min-h-screen bg-black flex flex-col">
      {/* Header */}
      <div className="p-4 pt-8">
        <motion.button
          className="text-2xl font-light text-gray-400 select-none"
          onTouchStart={handleTitlePress}
          onMouseDown={handleTitlePress}
          whileTap={{ scale: 0.98 }}
        >
          Calculator
        </motion.button>
      </div>

      {/* Display */}
      <div className="flex-1 flex items-end justify-end p-6">
        <span className="text-white text-6xl font-light tracking-tight overflow-hidden text-ellipsis">
          {display}
        </span>
      </div>

      {/* Buttons */}
      <div className="p-4 pb-8">
        {buttons.map((row, rowIndex) => (
          <div key={rowIndex} className="flex gap-3 mb-3">
            {row.map((btn) => {
              const isOperator = ["/", "x", "-", "+", "="].includes(btn)
              const isFunction = ["C", "+/-", "%"].includes(btn)
              const isZero = btn === "0"

              return (
                <motion.button
                  key={btn}
                  className={`
                    ${isZero ? "flex-[2]" : "flex-1"} 
                    aspect-square rounded-full text-2xl font-medium
                    flex items-center justify-center
                    ${isOperator ? "bg-orange-500 text-white" : ""}
                    ${isFunction ? "bg-gray-600 text-white" : ""}
                    ${!isOperator && !isFunction ? "bg-gray-800 text-white" : ""}
                    ${isZero ? "aspect-auto h-20" : ""}
                  `}
                  whileTap={{ scale: 0.95, opacity: 0.8 }}
                  onClick={() => {
                    if (btn === "C") handleClear()
                    else if (btn === "=") handleEquals()
                    else if (["/", "x", "-", "+"].includes(btn)) handleOperator(btn)
                    else if (btn === "+/-") setDisplay((d) => String(-Number(d)))
                    else if (btn === "%") setDisplay((d) => String(Number(d) / 100))
                    else handleNumber(btn)
                  }}
                >
                  {btn}
                </motion.button>
              )
            })}
          </div>
        ))}
      </div>

      {/* Hidden hint */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2">
        <motion.div
          className="w-1 h-1 rounded-full bg-gray-800"
          animate={{
            opacity: pressCount > 0 ? 1 : 0,
            scale: pressCount > 0 ? [1, 1.5, 1] : 1,
          }}
        />
      </div>
    </div>
  )
}
