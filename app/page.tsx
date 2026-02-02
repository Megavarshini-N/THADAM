"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  VolumeX,
  Brain,
  MapPin,
  Route,
  Users,
  Phone,
  ChevronRight,
  Shield,
} from "lucide-react"
import { SOSOrb } from "@/components/thadam/sos-orb"
import { FeatureCard } from "@/components/thadam/feature-card"
import { BottomNav } from "@/components/thadam/bottom-nav"
import { PreSOSModal } from "@/components/thadam/pre-sos-modal"
import { SOSSuccessModal } from "@/components/thadam/sos-success-modal"
import { useThadam } from "@/lib/thadam-context"
import Link from "next/link"

const features = [
  {
    icon: VolumeX,
    title: "Silent SOS",
    description: "Trigger emergency alert discreetly",
    href: "/silent-sos",
    variant: "danger" as const,
  },
  {
    icon: Brain,
    title: "Auto Danger AI",
    description: "Smart detection of unusual activity",
    href: "/danger-detection",
    variant: "accent" as const,
  },
  {
    icon: MapPin,
    title: "Geofencing",
    description: "Set safe zones and boundaries",
    href: "/geofencing",
    variant: "default" as const,
  },
  {
    icon: Route,
    title: "Route Tracker",
    description: "Monitor your journey in real-time",
    href: "/routes",
    variant: "default" as const,
  },
  {
    icon: Users,
    title: "Guardians",
    description: "Manage your trusted contacts",
    href: "/guardians",
    variant: "default" as const,
  },
  {
    icon: Phone,
    title: "Fake Call",
    description: "Escape awkward situations safely",
    href: "/fake-call",
    variant: "accent" as const,
  },
]

export default function HomePage() {
  const { guardians, isDangerDetectionActive, isGeofencingActive } = useThadam()
  const [showPreSOS, setShowPreSOS] = useState(false)
  const [showSOSSuccess, setShowSOSSuccess] = useState(false)

  const handleSOSTrigger = () => {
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
    <main className="min-h-screen bg-background pb-28 overflow-x-hidden">
      {/* Background gradient effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] opacity-30"
          style={{
            background: "radial-gradient(circle, rgba(199, 160, 232, 0.3) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-0 right-0 w-[400px] h-[400px] opacity-20"
          style={{
            background: "radial-gradient(circle, rgba(181, 126, 220, 0.3) 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-10 px-4 py-6">
        {/* Header */}
        <motion.header
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            <Shield className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground tracking-tight neon-text">
              THADAM
            </h1>
          </div>
          <p className="text-muted-foreground text-sm">Your Intelligent Safety Companion</p>
        </motion.header>

        {/* Status bar */}
        <motion.div
          className="flex items-center justify-center gap-4 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-2 px-3 py-1.5 glass-card rounded-full">
            <div
              className={`w-2 h-2 rounded-full ${
                isDangerDetectionActive ? "bg-primary" : "bg-muted-foreground"
              }`}
              style={{
                boxShadow: isDangerDetectionActive
                  ? "0 0 8px rgba(199, 160, 232, 0.8)"
                  : undefined,
              }}
            />
            <span className="text-xs text-muted-foreground">AI Protection</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 glass-card rounded-full">
            <div
              className={`w-2 h-2 rounded-full ${
                isGeofencingActive ? "bg-primary" : "bg-muted-foreground"
              }`}
              style={{
                boxShadow: isGeofencingActive
                  ? "0 0 8px rgba(199, 160, 232, 0.8)"
                  : undefined,
              }}
            />
            <span className="text-xs text-muted-foreground">Geofencing</span>
          </div>
        </motion.div>

        {/* SOS Orb */}
        <motion.section
          className="flex justify-center mb-12"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
        >
          <SOSOrb onTrigger={handleSOSTrigger} />
        </motion.section>

        {/* Quick action hint */}
        <motion.p
          className="text-center text-muted-foreground text-xs mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Tap the SOS orb to activate emergency mode
        </motion.p>

        {/* Features Grid */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">Safety Features</h2>
            <Link
              href="/settings"
              className="text-primary text-sm flex items-center gap-1 hover:underline"
            >
              All settings
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
              >
                <Link href={feature.href}>
                  <FeatureCard
                    icon={feature.icon}
                    title={feature.title}
                    description={feature.description}
                    onClick={() => {}}
                    variant={feature.variant}
                    isActive={
                      (feature.title === "Auto Danger AI" && isDangerDetectionActive) ||
                      (feature.title === "Geofencing" && isGeofencingActive)
                    }
                  />
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Quick Stats */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="glass-card rounded-2xl p-4">
            <h3 className="text-sm font-semibold text-foreground mb-3">Quick Stats</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{guardians.length}</div>
                <div className="text-xs text-muted-foreground">Guardians</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">0</div>
                <div className="text-xs text-muted-foreground">Safe Zones</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">0</div>
                <div className="text-xs text-muted-foreground">Routes</div>
              </div>
            </div>
          </div>
        </motion.section>
      </div>

      <BottomNav />

      {/* Pre-SOS Modal */}
      <PreSOSModal
        isOpen={showPreSOS}
        onCancel={handleSOSCancel}
        onConfirm={handleSOSConfirm}
        triggerReason="SOS Triggered"
      />

      {/* SOS Success Modal */}
      <SOSSuccessModal
        isOpen={showSOSSuccess}
        onClose={() => setShowSOSSuccess(false)}
        guardians={guardians}
      />
    </main>
  )
}
