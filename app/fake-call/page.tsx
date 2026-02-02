"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Phone,
  ArrowLeft,
  PhoneOff,
  PhoneIncoming,
  User,
  Shield,
  Clock,
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { BottomNav } from "@/components/thadam/bottom-nav"

const presetCallers = [
  { id: "dad", name: "Dad", number: "+1 234 567 8901" },
  { id: "mom", name: "Mom", number: "+1 234 567 8902" },
  { id: "police", name: "Police", number: "911" },
  { id: "custom", name: "Custom", number: "" },
]

const delayOptions = [
  { value: 5, label: "5 seconds" },
  { value: 10, label: "10 seconds" },
  { value: 20, label: "20 seconds" },
  { value: 30, label: "30 seconds" },
]

export default function FakeCallPage() {
  const [selectedCaller, setSelectedCaller] = useState("dad")
  const [customName, setCustomName] = useState("")
  const [selectedDelay, setSelectedDelay] = useState(10)
  const [countdown, setCountdown] = useState<number | null>(null)
  const [isCallActive, setIsCallActive] = useState(false)
  const [callDuration, setCallDuration] = useState(0)

  const getCallerInfo = useCallback(() => {
    if (selectedCaller === "custom") {
      return { name: customName || "Unknown", number: "Private Number" }
    }
    return presetCallers.find((c) => c.id === selectedCaller) || presetCallers[0]
  }, [selectedCaller, customName])

  // Countdown effect
  useEffect(() => {
    if (countdown === null) return
    if (countdown <= 0) {
      setCountdown(null)
      setIsCallActive(true)
      return
    }
    const timer = setTimeout(() => setCountdown((c) => (c ?? 1) - 1), 1000)
    return () => clearTimeout(timer)
  }, [countdown])

  // Call duration timer
  useEffect(() => {
    if (!isCallActive) {
      setCallDuration(0)
      return
    }
    const timer = setInterval(() => setCallDuration((d) => d + 1), 1000)
    return () => clearInterval(timer)
  }, [isCallActive])

  const startFakeCall = () => {
    setCountdown(selectedDelay)
  }

  const cancelCall = () => {
    setCountdown(null)
  }

  const endCall = () => {
    setIsCallActive(false)
    setCallDuration(0)
  }

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  // Active call screen
  if (isCallActive) {
    const caller = getCallerInfo()
    return (
      <main className="fixed inset-0 z-[200] bg-background flex flex-col">
        {/* Gradient background */}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(180deg, #1A0733 0%, #0D021F 50%, #0D021F 100%)",
          }}
        />

        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6">
          {/* Caller info */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="w-28 h-28 rounded-full bg-primary/20 mx-auto mb-6 flex items-center justify-center border-2 border-primary/40">
              <User className="w-14 h-14 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">{caller.name}</h1>
            <p className="text-muted-foreground">{caller.number}</p>
          </motion.div>

          {/* Call status */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-center mb-auto"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <motion.div
                className="w-3 h-3 rounded-full bg-primary"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
              />
              <span className="text-muted-foreground">Connected</span>
            </div>
            <span className="text-4xl font-mono text-foreground">{formatDuration(callDuration)}</span>
          </motion.div>

          {/* End call button */}
          <motion.div
            className="pb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Button
              onClick={endCall}
              className="w-20 h-20 rounded-full bg-destructive hover:bg-destructive/90"
              style={{
                boxShadow: "0 0 30px rgba(238, 68, 255, 0.5)",
              }}
            >
              <PhoneOff className="w-8 h-8 text-white" />
            </Button>
          </motion.div>
        </div>
      </main>
    )
  }

  // Incoming call screen (during countdown)
  if (countdown !== null) {
    const caller = getCallerInfo()
    return (
      <main className="fixed inset-0 z-[200] bg-background flex flex-col">
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(180deg, #1A0733 0%, #0D021F 50%, #0D021F 100%)",
          }}
        />

        {/* Pulse rings */}
        <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full border-2 border-primary/30"
              initial={{ scale: 0, opacity: 0.6 }}
              animate={{
                scale: [1, 2.5],
                opacity: [0.6, 0],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                delay: i * 0.5,
              }}
              style={{ width: 150, height: 150 }}
            />
          ))}
        </div>

        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6">
          {/* Countdown */}
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <span className="text-muted-foreground text-sm">Incoming call in</span>
            <div className="text-6xl font-bold text-primary mt-2">{countdown}</div>
          </motion.div>

          {/* Caller info */}
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <motion.div
              className="w-24 h-24 rounded-full bg-primary/20 mx-auto mb-4 flex items-center justify-center border-2 border-primary/40"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
            >
              <PhoneIncoming className="w-10 h-10 text-primary" />
            </motion.div>
            <h2 className="text-2xl font-bold text-foreground">{caller.name}</h2>
            <p className="text-muted-foreground text-sm">{caller.number}</p>
          </motion.div>

          {/* Cancel button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Button
              onClick={cancelCall}
              variant="outline"
              className="px-8 py-6 rounded-xl border-destructive/50 text-destructive hover:bg-destructive/20 bg-transparent"
            >
              Cancel Call
            </Button>
          </motion.div>
        </div>
      </main>
    )
  }

  // Setup screen
  return (
    <main className="min-h-screen bg-background pb-28">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute bottom-40 right-0 w-[400px] h-[400px] opacity-20"
          style={{
            background: "radial-gradient(circle, rgba(181, 126, 220, 0.3) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 px-4 py-6">
        {/* Header */}
        <header className="flex items-center gap-4 mb-8">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-xl">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-xl font-bold text-foreground">Fake Call</h1>
            <p className="text-sm text-muted-foreground">Escape uncomfortable situations</p>
          </div>
        </header>

        {/* Info card */}
        <motion.div
          className="glass-card rounded-2xl p-4 mb-6 border-secondary/30"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-start gap-3">
            <div className="p-2 bg-secondary/20 rounded-xl">
              <Shield className="w-5 h-5 text-secondary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground text-sm mb-1">How it works</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Schedule a fake incoming call to give you an excuse to leave. The call will look
                and sound like a real call with realistic ringtone and vibration.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Caller selection */}
        <section className="mb-6">
          <h2 className="text-sm font-semibold text-foreground mb-3">Select Caller</h2>
          <div className="grid grid-cols-2 gap-3">
            {presetCallers.map((caller, index) => (
              <motion.button
                key={caller.id}
                onClick={() => setSelectedCaller(caller.id)}
                className={`glass-card rounded-xl p-4 text-left transition-all ${
                  selectedCaller === caller.id
                    ? "border-primary/50 bg-primary/10"
                    : "border-border/30"
                }`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div
                  className={`w-10 h-10 rounded-full mb-2 flex items-center justify-center ${
                    selectedCaller === caller.id ? "bg-primary/20" : "bg-muted/30"
                  }`}
                >
                  <User
                    className={`w-5 h-5 ${
                      selectedCaller === caller.id ? "text-primary" : "text-muted-foreground"
                    }`}
                  />
                </div>
                <h3
                  className={`font-semibold text-sm ${
                    selectedCaller === caller.id ? "text-primary" : "text-foreground"
                  }`}
                >
                  {caller.name}
                </h3>
                {caller.number && (
                  <p className="text-xs text-muted-foreground">{caller.number}</p>
                )}
              </motion.button>
            ))}
          </div>

          {/* Custom name input */}
          <AnimatePresence>
            {selectedCaller === "custom" && (
              <motion.div
                className="mt-4"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
              >
                <Input
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  placeholder="Enter caller name"
                  className="bg-muted/30 border-border/50"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Delay selection */}
        <section className="mb-8">
          <h2 className="text-sm font-semibold text-foreground mb-3">Call Delay</h2>
          <div className="flex gap-2">
            {delayOptions.map((option, index) => (
              <motion.button
                key={option.value}
                onClick={() => setSelectedDelay(option.value)}
                className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all ${
                  selectedDelay === option.value
                    ? "bg-primary/20 text-primary border border-primary/30"
                    : "bg-muted/30 text-muted-foreground"
                }`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                <Clock className="w-4 h-4 mx-auto mb-1" />
                {option.label}
              </motion.button>
            ))}
          </div>
        </section>

        {/* Start button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Button
            onClick={startFakeCall}
            disabled={selectedCaller === "custom" && !customName}
            className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-xl"
            style={{
              boxShadow: "0 0 20px rgba(199, 160, 232, 0.4)",
            }}
          >
            <Phone className="w-5 h-5 mr-2" />
            Schedule Fake Call
          </Button>
        </motion.div>
      </div>

      <BottomNav />
    </main>
  )
}
