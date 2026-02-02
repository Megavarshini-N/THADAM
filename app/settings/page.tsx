"use client"

import React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Settings,
  ArrowLeft,
  Eye,
  EyeOff,
  Accessibility,
  Shield,
  Bell,
  Moon,
  ChevronRight,
  Calculator,
  StickyNote,
  Lock,
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { BottomNav } from "@/components/thadam/bottom-nav"
import { useThadam } from "@/lib/thadam-context"

interface SettingItem {
  id: string
  icon: React.ElementType
  title: string
  description: string
  type: "toggle" | "link" | "action"
  value?: boolean
  onChange?: (value: boolean) => void
  href?: string
  onClick?: () => void
}

export default function SettingsPage() {
  const {
    isElderMode,
    setElderMode,
    isStealthMode,
    setStealthMode,
    isDangerDetectionActive,
    setDangerDetectionActive,
    isGeofencingActive,
    setGeofencingActive,
    isRouteTrackingActive,
    setRouteTrackingActive,
  } = useThadam()

  const [showStealthOptions, setShowStealthOptions] = useState(false)

  const safetySettings: SettingItem[] = [
    {
      id: "danger",
      icon: Shield,
      title: "Auto Danger AI",
      description: "Intelligent threat detection",
      type: "toggle",
      value: isDangerDetectionActive,
      onChange: setDangerDetectionActive,
    },
    {
      id: "geofencing",
      icon: Bell,
      title: "Geofencing Alerts",
      description: "Safe zone monitoring",
      type: "toggle",
      value: isGeofencingActive,
      onChange: setGeofencingActive,
    },
    {
      id: "route",
      icon: Moon,
      title: "Route Tracking",
      description: "Journey monitoring",
      type: "toggle",
      value: isRouteTrackingActive,
      onChange: setRouteTrackingActive,
    },
  ]

  const accessibilitySettings: SettingItem[] = [
    {
      id: "elder",
      icon: Accessibility,
      title: "Elder Mode",
      description: "Larger text, buttons, and simplified navigation",
      type: "toggle",
      value: isElderMode,
      onChange: setElderMode,
    },
  ]

  const privacySettings: SettingItem[] = [
    {
      id: "stealth",
      icon: isStealthMode ? EyeOff : Eye,
      title: "Stealth Mode",
      description: isStealthMode ? "App is disguised" : "Disguise the app",
      type: "action",
      onClick: () => setShowStealthOptions(true),
    },
  ]

  return (
    <main className={`min-h-screen bg-background pb-28 ${isElderMode ? "elder-mode" : ""}`}>
      {/* Background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute top-20 right-0 w-[400px] h-[400px] opacity-20"
          style={{
            background: "radial-gradient(circle, rgba(199, 160, 232, 0.3) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 px-4 py-6">
        {/* Header */}
        <header className="flex items-center gap-4 mb-8">
          <Link href="/">
            <Button variant="ghost" size="icon" className={`rounded-xl ${isElderMode ? "w-14 h-14" : ""}`}>
              <ArrowLeft className={`${isElderMode ? "w-7 h-7" : "w-5 h-5"}`} />
            </Button>
          </Link>
          <div>
            <h1 className={`font-bold text-foreground ${isElderMode ? "text-2xl" : "text-xl"}`}>Settings</h1>
            <p className={`text-muted-foreground ${isElderMode ? "text-base" : "text-sm"}`}>Configure your safety preferences</p>
          </div>
        </header>

        {/* Safety Settings */}
        <section className="mb-8">
          <h2 className={`font-semibold text-foreground mb-4 ${isElderMode ? "text-lg" : "text-sm"}`}>Safety Features</h2>
          <div className="space-y-3">
            {safetySettings.map((setting, index) => {
              const Icon = setting.icon
              return (
                <motion.div
                  key={setting.id}
                  className={`glass-card rounded-2xl ${isElderMode ? "p-5" : "p-4"} ${
                    setting.value ? "border-primary/30" : "border-border/30"
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex items-center gap-4">
                    <div className={`${isElderMode ? "p-4" : "p-3"} rounded-xl ${setting.value ? "bg-primary/20" : "bg-muted/30"}`}>
                      <Icon className={`${isElderMode ? "w-7 h-7" : "w-5 h-5"} ${setting.value ? "text-primary" : "text-muted-foreground"}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className={`font-semibold text-foreground ${isElderMode ? "text-lg" : "text-sm"}`}>{setting.title}</h3>
                      <p className={`text-muted-foreground ${isElderMode ? "text-sm" : "text-xs"}`}>{setting.description}</p>
                    </div>
                    <Switch
                      checked={setting.value}
                      onCheckedChange={setting.onChange}
                      className={isElderMode ? "scale-125" : ""}
                    />
                  </div>
                </motion.div>
              )
            })}
          </div>
        </section>

        {/* Accessibility Settings */}
        <section className="mb-8">
          <h2 className={`font-semibold text-foreground mb-4 ${isElderMode ? "text-lg" : "text-sm"}`}>Accessibility</h2>
          <div className="space-y-3">
            {accessibilitySettings.map((setting, index) => {
              const Icon = setting.icon
              return (
                <motion.div
                  key={setting.id}
                  className={`glass-card rounded-2xl ${isElderMode ? "p-5" : "p-4"} ${
                    setting.value ? "border-secondary/30" : "border-border/30"
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <div className="flex items-center gap-4">
                    <div className={`${isElderMode ? "p-4" : "p-3"} rounded-xl ${setting.value ? "bg-secondary/20" : "bg-muted/30"}`}>
                      <Icon className={`${isElderMode ? "w-7 h-7" : "w-5 h-5"} ${setting.value ? "text-secondary" : "text-muted-foreground"}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className={`font-semibold text-foreground ${isElderMode ? "text-lg" : "text-sm"}`}>{setting.title}</h3>
                      <p className={`text-muted-foreground ${isElderMode ? "text-sm" : "text-xs"}`}>{setting.description}</p>
                    </div>
                    <Switch
                      checked={setting.value}
                      onCheckedChange={setting.onChange}
                      className={isElderMode ? "scale-125" : ""}
                    />
                  </div>
                </motion.div>
              )
            })}
          </div>
        </section>

        {/* Privacy Settings */}
        <section className="mb-8">
          <h2 className={`font-semibold text-foreground mb-4 ${isElderMode ? "text-lg" : "text-sm"}`}>Privacy</h2>
          <div className="space-y-3">
            {privacySettings.map((setting, index) => {
              const Icon = setting.icon
              return (
                <motion.button
                  key={setting.id}
                  className={`w-full glass-card rounded-2xl ${isElderMode ? "p-5" : "p-4"} ${
                    isStealthMode ? "border-destructive/30" : "border-border/30"
                  } text-left`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  onClick={setting.onClick}
                >
                  <div className="flex items-center gap-4">
                    <div className={`${isElderMode ? "p-4" : "p-3"} rounded-xl ${isStealthMode ? "bg-destructive/20" : "bg-muted/30"}`}>
                      <Icon className={`${isElderMode ? "w-7 h-7" : "w-5 h-5"} ${isStealthMode ? "text-destructive" : "text-muted-foreground"}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className={`font-semibold text-foreground ${isElderMode ? "text-lg" : "text-sm"}`}>{setting.title}</h3>
                      <p className={`text-muted-foreground ${isElderMode ? "text-sm" : "text-xs"}`}>{setting.description}</p>
                    </div>
                    <ChevronRight className={`${isElderMode ? "w-6 h-6" : "w-5 h-5"} text-muted-foreground`} />
                  </div>
                </motion.button>
              )
            })}
          </div>
        </section>

        {/* Quick links */}
        <section>
          <h2 className={`font-semibold text-foreground mb-4 ${isElderMode ? "text-lg" : "text-sm"}`}>Quick Links</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: Shield, label: "Silent SOS", href: "/silent-sos" },
              { icon: Settings, label: "Guardians", href: "/guardians" },
            ].map((link, index) => (
              <Link key={link.href} href={link.href}>
                <motion.div
                  className={`glass-card rounded-xl ${isElderMode ? "p-5" : "p-4"} text-center`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                >
                  <link.icon className={`${isElderMode ? "w-8 h-8" : "w-6 h-6"} text-primary mx-auto mb-2`} />
                  <span className={`text-foreground ${isElderMode ? "text-base" : "text-sm"}`}>{link.label}</span>
                </motion.div>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* Stealth Mode Options Modal */}
      {showStealthOptions && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-end justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div
            className="absolute inset-0 bg-cosmic-purple/80 backdrop-blur-sm"
            onClick={() => setShowStealthOptions(false)}
          />
          <motion.div
            className="relative w-full max-w-lg glass-card rounded-t-3xl p-6"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ type: "spring", damping: 25 }}
          >
            <div className="w-12 h-1 bg-muted-foreground/30 rounded-full mx-auto mb-6" />
            
            <h2 className={`font-bold text-foreground mb-2 ${isElderMode ? "text-xl" : "text-lg"}`}>Stealth Mode</h2>
            <p className={`text-muted-foreground mb-6 ${isElderMode ? "text-base" : "text-sm"}`}>
              Disguise THADAM as another app. Long-press the title to unlock.
            </p>

            <div className="space-y-3 mb-6">
              {[
                { id: "calculator", icon: Calculator, label: "Calculator", desc: "Disguise as a calculator app" },
                { id: "notes", icon: StickyNote, label: "Notes", desc: "Disguise as a notes app" },
              ].map((option) => (
                <button
                  key={option.id}
                  className={`w-full glass-card rounded-xl ${isElderMode ? "p-5" : "p-4"} text-left border-border/30 hover:border-primary/30 transition-all`}
                  onClick={() => {
                    setStealthMode(true)
                    setShowStealthOptions(false)
                  }}
                >
                  <div className="flex items-center gap-4">
                    <div className={`${isElderMode ? "p-4" : "p-3"} bg-muted/30 rounded-xl`}>
                      <option.icon className={`${isElderMode ? "w-6 h-6" : "w-5 h-5"} text-muted-foreground`} />
                    </div>
                    <div>
                      <h3 className={`font-semibold text-foreground ${isElderMode ? "text-lg" : "text-sm"}`}>{option.label}</h3>
                      <p className={`text-muted-foreground ${isElderMode ? "text-sm" : "text-xs"}`}>{option.desc}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {isStealthMode && (
              <Button
                onClick={() => {
                  setStealthMode(false)
                  setShowStealthOptions(false)
                }}
                variant="outline"
                className="w-full mb-3 border-destructive/50 text-destructive hover:bg-destructive/20"
              >
                <Lock className="w-4 h-4 mr-2" />
                Disable Stealth Mode
              </Button>
            )}

            <Button
              onClick={() => setShowStealthOptions(false)}
              variant="ghost"
              className="w-full"
            >
              Cancel
            </Button>
          </motion.div>
        </motion.div>
      )}

      <BottomNav />
    </main>
  )
}
