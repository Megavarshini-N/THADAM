"use client"

import React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Volume2,
  Headphones,
  Fingerprint,
  ArrowLeft,
  CheckCircle2,
  Info,
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { BottomNav } from "@/components/thadam/bottom-nav"
import { PreSOSModal } from "@/components/thadam/pre-sos-modal"
import { SOSSuccessModal } from "@/components/thadam/sos-success-modal"
import { useThadam } from "@/lib/thadam-context"

interface TriggerOption {
  id: string
  icon: React.ElementType
  title: string
  description: string
  pattern: string
  enabled: boolean
}

export default function SilentSOSPage() {
  const { guardians } = useThadam()
  const [showPreSOS, setShowPreSOS] = useState(false)
  const [showSOSSuccess, setShowSOSSuccess] = useState(false)
  const [triggerReason, setTriggerReason] = useState("")
  
  const [triggers, setTriggers] = useState<TriggerOption[]>([
    {
      id: "volume",
      icon: Volume2,
      title: "Volume Button Pattern",
      description: "Press volume up 3 times quickly",
      pattern: "Vol+ Vol+ Vol+",
      enabled: true,
    },
    {
      id: "earbud",
      icon: Headphones,
      title: "Earbud Double Tap",
      description: "Double tap either earbud",
      pattern: "Tap Tap",
      enabled: false,
    },
    {
      id: "screen",
      icon: Fingerprint,
      title: "Hidden Screen Gesture",
      description: "Swipe pattern on lock screen",
      pattern: "Z-Pattern",
      enabled: true,
    },
  ])

  const toggleTrigger = (id: string) => {
    setTriggers((prev) =>
      prev.map((t) => (t.id === id ? { ...t, enabled: !t.enabled } : t))
    )
  }

  const testTrigger = (trigger: TriggerOption) => {
    setTriggerReason(`Silent SOS - ${trigger.title}`)
    setShowPreSOS(true)
  }

  const handleSOSCancel = () => {
    setShowPreSOS(false)
  }

  const handleSOSConfirm = () => {
    setShowPreSOS(false)
    setShowSOSSuccess(true)
  }

  return (
    <main className="min-h-screen bg-background pb-28">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute top-20 left-0 w-[400px] h-[400px] opacity-20"
          style={{
            background: "radial-gradient(circle, rgba(238, 68, 255, 0.3) 0%, transparent 70%)",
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
            <h1 className="text-xl font-bold text-foreground">Silent SOS</h1>
            <p className="text-sm text-muted-foreground">Discreet emergency triggers</p>
          </div>
        </header>

        {/* Info card */}
        <motion.div
          className="glass-card rounded-2xl p-4 mb-6 border-destructive/30"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-start gap-3">
            <div className="p-2 bg-destructive/20 rounded-xl">
              <Info className="w-5 h-5 text-destructive" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground text-sm mb-1">How it works</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Silent triggers allow you to send an SOS without anyone noticing. When triggered,
                you have 10 seconds to cancel or the alert will be sent automatically.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Trigger options */}
        <section className="space-y-4 mb-8">
          <h2 className="text-sm font-semibold text-foreground">Trigger Methods</h2>
          
          {triggers.map((trigger, index) => {
            const Icon = trigger.icon
            return (
              <motion.div
                key={trigger.id}
                className={`glass-card rounded-2xl p-4 transition-all duration-300 ${
                  trigger.enabled ? "border-primary/30" : "border-border/30"
                }`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`p-3 rounded-xl ${
                      trigger.enabled ? "bg-primary/20" : "bg-muted/30"
                    }`}
                  >
                    <Icon
                      className={`w-6 h-6 ${
                        trigger.enabled ? "text-primary" : "text-muted-foreground"
                      }`}
                    />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-foreground text-sm">{trigger.title}</h3>
                      <Switch
                        checked={trigger.enabled}
                        onCheckedChange={() => toggleTrigger(trigger.id)}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mb-3">{trigger.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xs px-2 py-1 bg-muted/30 rounded-lg text-muted-foreground">
                        Pattern: {trigger.pattern}
                      </span>
                      {trigger.enabled && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-xs text-primary hover:text-primary/80"
                          onClick={() => testTrigger(trigger)}
                        >
                          Test Trigger
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </section>

        {/* Confirmation methods */}
        <section className="space-y-4 mb-8">
          <h2 className="text-sm font-semibold text-foreground">Cancellation Methods</h2>
          <p className="text-xs text-muted-foreground mb-4">
            If you accidentally trigger SOS, use any of these methods to cancel:
          </p>
          
          <div className="grid grid-cols-1 gap-3">
            {[
              { title: "Slide to Safety", desc: "Slide the button to cancel" },
              { title: "Voice Phrase", desc: 'Say "I am safe" clearly' },
              { title: "Pattern Unlock", desc: "Enter your safety pattern" },
            ].map((method, index) => (
              <motion.div
                key={method.title}
                className="flex items-center gap-3 glass-card rounded-xl p-3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <div>
                  <h4 className="text-sm font-medium text-foreground">{method.title}</h4>
                  <p className="text-xs text-muted-foreground">{method.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Test SOS button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Button
            onClick={() => {
              setTriggerReason("Test SOS Triggered")
              setShowPreSOS(true)
            }}
            className="w-full h-14 bg-destructive hover:bg-destructive/90 text-destructive-foreground font-bold rounded-xl"
            style={{
              boxShadow: "0 0 20px rgba(238, 68, 255, 0.4)",
            }}
          >
            Test SOS System
          </Button>
        </motion.div>
      </div>

      <BottomNav />

      <PreSOSModal
        isOpen={showPreSOS}
        onCancel={handleSOSCancel}
        onConfirm={handleSOSConfirm}
        triggerReason={triggerReason}
      />

      <SOSSuccessModal
        isOpen={showSOSSuccess}
        onClose={() => setShowSOSSuccess(false)}
        guardians={guardians}
      />
    </main>
  )
}
