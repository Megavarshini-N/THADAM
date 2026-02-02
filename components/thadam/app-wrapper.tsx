"use client"

import { useState, type ReactNode } from "react"
import { useThadam } from "@/lib/thadam-context"
import { StealthCalculator } from "./stealth-calculator"
import { StealthNotes } from "./stealth-notes"

interface AppWrapperProps {
  children: ReactNode
}

export function AppWrapper({ children }: AppWrapperProps) {
  const { isStealthMode } = useThadam()
  const [stealthType] = useState<"calculator" | "notes">("calculator")

  const handleUnlock = () => {
    // App will automatically show main content when stealth mode is disabled
  }

  if (isStealthMode) {
    if (stealthType === "calculator") {
      return <StealthCalculator onUnlock={handleUnlock} />
    }
    return <StealthNotes onUnlock={handleUnlock} />
  }

  return <>{children}</>
}
