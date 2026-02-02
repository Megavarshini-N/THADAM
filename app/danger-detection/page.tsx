"use client"

import React from "react"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import {
  Brain,
  ArrowLeft,
  Activity,
  TrendingDown,
  RotateCcw,
  PauseCircle,
  Zap,
  Shield,
  AlertTriangle,
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { BottomNav } from "@/components/thadam/bottom-nav"
import { PreSOSModal } from "@/components/thadam/pre-sos-modal"
import { SOSSuccessModal } from "@/components/thadam/sos-success-modal"
import { useThadam } from "@/lib/thadam-context"

interface DetectionFeature {
  id: string
  icon: React.ElementType
  title: string
  description: string
  enabled: boolean
}

export default function DangerDetectionPage() {
  const { guardians, isDangerDetectionActive, setDangerDetectionActive } = useThadam()
  const [showPreSOS, setShowPreSOS] = useState(false)
  const [showSOSSuccess, setShowSOSSuccess] = useState(false)
  const [triggerReason, setTriggerReason] = useState("")
  const [activityLevel, setActivityLevel] = useState(72)

  const [features, setFeatures] = useState<DetectionFeature[]>([
    {
      id: "fall",
      icon: Activity,
      title: "Fall Detection",
      description: "Detects sudden falls or impacts",
      enabled: true,
    },
    {
      id: "jerk",
      icon: Zap,
      title: "Sudden Jerk Detection",
      description: "Monitors for abrupt movements",
      enabled: true,
    },
    {
      id: "immobility",
      icon: PauseCircle,
      title: "Immobility Alert",
      description: "Alerts if you stop moving unexpectedly",
      enabled: false,
    },
    {
      id: "reverse",
      icon: RotateCcw,
      title: "Reverse Direction",
      description: "Detects unusual path reversals",
      enabled: true,
    },
    {
      id: "velocity",
      icon: TrendingDown,
      title: "Velocity Drop",
      description: "Monitors sudden speed changes",
      enabled: false,
    },
  ])

  // Simulate activity level changes
  useEffect(() => {
    if (!isDangerDetectionActive) return
    
    const interval = setInterval(() => {
      setActivityLevel((prev) => {
        const change = Math.random() * 20 - 10
        return Math.max(0, Math.min(100, prev + change))
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [isDangerDetectionActive])

  const toggleFeature = (id: string) => {
    setFeatures((prev) =>
      prev.map((f) => (f.id === id ? { ...f, enabled: !f.enabled } : f))
    )
  }

  const simulateDangerEvent = (feature: DetectionFeature) => {
    setTriggerReason(`Danger Detected: ${feature.title}`)
    setShowPreSOS(true)
  }

  const handleSOSCancel = () => {
    setShowPreSOS(false)
  }

  const handleSOSConfirm = () => {
    setShowPreSOS(false)
    setShowSOSSuccess(true)
  }

  const getActivityColor = () => {
    if (activityLevel > 70) return "#C7A0E8"
    if (activityLevel > 30) return "#B57EDC"
    return "#EE44FF"
  }

  return (
    <main className="min-h-screen bg-background pb-28">
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute top-40 right-0 w-[400px] h-[400px] opacity-20"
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
          <div className="flex-1">
            <h1 className="text-xl font-bold text-foreground">Auto Danger AI</h1>
            <p className="text-sm text-muted-foreground">Intelligent threat detection</p>
          </div>
          <Switch
            checked={isDangerDetectionActive}
            onCheckedChange={setDangerDetectionActive}
          />
        </header>

        {/* AI Status Card */}
        <motion.div
          className={`glass-card rounded-2xl p-5 mb-6 ${
            isDangerDetectionActive ? "border-primary/30" : "border-border/30"
          }`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <div
              className={`p-4 rounded-2xl ${
                isDangerDetectionActive ? "bg-primary/20" : "bg-muted/30"
              }`}
              style={{
                boxShadow: isDangerDetectionActive
                  ? "0 0 20px rgba(199, 160, 232, 0.3)"
                  : undefined,
              }}
            >
              <Brain
                className={`w-8 h-8 ${
                  isDangerDetectionActive ? "text-primary" : "text-muted-foreground"
                }`}
              />
            </div>
            <div>
              <h2 className="font-semibold text-foreground">
                {isDangerDetectionActive ? "AI Protection Active" : "AI Protection Disabled"}
              </h2>
              <p className="text-sm text-muted-foreground">
                {isDangerDetectionActive
                  ? "Monitoring your safety in real-time"
                  : "Enable to start monitoring"}
              </p>
            </div>
          </div>

          {isDangerDetectionActive && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
            >
              {/* Activity indicator */}
              <div className="mb-3">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Activity Level</span>
                  <span className="text-foreground font-medium">{Math.round(activityLevel)}%</span>
                </div>
                <div className="h-2 bg-muted/30 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: getActivityColor() }}
                    animate={{ width: `${activityLevel}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>

              {/* Pulse animation */}
              <div className="flex items-center gap-2 justify-center py-2">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-1 rounded-full bg-primary"
                    animate={{
                      height: [8, 24, 8],
                    }}
                    transition={{
                      duration: 0.8,
                      repeat: Number.POSITIVE_INFINITY,
                      delay: i * 0.1,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Detection features */}
        <section className="space-y-4 mb-8">
          <h2 className="text-sm font-semibold text-foreground">Detection Features</h2>
          
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.id}
                className={`glass-card rounded-2xl p-4 transition-all duration-300 ${
                  feature.enabled && isDangerDetectionActive
                    ? "border-secondary/30"
                    : "border-border/30 opacity-60"
                }`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`p-3 rounded-xl ${
                      feature.enabled && isDangerDetectionActive
                        ? "bg-secondary/20"
                        : "bg-muted/30"
                    }`}
                  >
                    <Icon
                      className={`w-5 h-5 ${
                        feature.enabled && isDangerDetectionActive
                          ? "text-secondary"
                          : "text-muted-foreground"
                      }`}
                    />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground text-sm">{feature.title}</h3>
                    <p className="text-xs text-muted-foreground">{feature.description}</p>
                  </div>

                  <Switch
                    checked={feature.enabled}
                    onCheckedChange={() => toggleFeature(feature.id)}
                    disabled={!isDangerDetectionActive}
                  />
                </div>

                {feature.enabled && isDangerDetectionActive && (
                  <motion.div
                    className="mt-3 pt-3 border-t border-border/30"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-xs text-secondary hover:text-secondary/80"
                      onClick={() => simulateDangerEvent(feature)}
                    >
                      <AlertTriangle className="w-4 h-4 mr-2" />
                      Simulate Event
                    </Button>
                  </motion.div>
                )}
              </motion.div>
            )
          })}
        </section>

        {/* Safety status */}
        <motion.div
          className="glass-card rounded-2xl p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/20 rounded-xl">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground text-sm">
                {isDangerDetectionActive ? "You are protected" : "Protection disabled"}
              </h3>
              <p className="text-xs text-muted-foreground">
                {isDangerDetectionActive
                  ? `${features.filter((f) => f.enabled).length} detection methods active`
                  : "Enable AI protection to monitor your safety"}
              </p>
            </div>
          </div>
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
