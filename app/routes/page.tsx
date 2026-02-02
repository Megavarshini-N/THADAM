"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Route,
  ArrowLeft,
  Play,
  Square,
  Brain,
  MapPin,
  Clock,
  AlertTriangle,
  ChevronRight,
  Calendar,
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { BottomNav } from "@/components/thadam/bottom-nav"
import { ThadamMap } from "@/components/thadam/thadam-map"
import { useThadam } from "@/lib/thadam-context"
import { PreSOSModal } from "@/components/thadam/pre-sos-modal"
import { SOSSuccessModal } from "@/components/thadam/sos-success-modal"

type TabType = "live" | "routine" | "history"

export default function RoutesPage() {
  const {
    routineRoutes,
    isRouteTrackingActive,
    setRouteTrackingActive,
    guardians,
  } = useThadam()

  const [activeTab, setActiveTab] = useState<TabType>("live")
  const [isRecording, setIsRecording] = useState(false)
  const [isLearning, setIsLearning] = useState(false)
  const [recordingDuration, setRecordingDuration] = useState(0)
  const [showPreSOS, setShowPreSOS] = useState(false)
  const [showSOSSuccess, setShowSOSSuccess] = useState(false)
  const [currentRoutePoints, setCurrentRoutePoints] = useState<{ lat: number; lng: number }[]>([
    { lat: 40.7128, lng: -74.006 },
  ])

  // Recording timer
  useEffect(() => {
    if (!isRecording) return
    const timer = setInterval(() => {
      setRecordingDuration((d) => d + 1)
    }, 1000)
    return () => clearInterval(timer)
  }, [isRecording])

  // Simulate route recording
  useEffect(() => {
    if (!isRecording) return
    const interval = setInterval(() => {
      setCurrentRoutePoints((prev) => {
        const last = prev[prev.length - 1]
        return [
          ...prev,
          {
            lat: last.lat + (Math.random() - 0.3) * 0.001,
            lng: last.lng + (Math.random() - 0.5) * 0.001,
          },
        ]
      })
    }, 2000)
    return () => clearInterval(interval)
  }, [isRecording])

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const startRecording = () => {
    setIsRecording(true)
    setRecordingDuration(0)
    setCurrentRoutePoints([{ lat: 40.7128, lng: -74.006 }])
  }

  const stopRecording = () => {
    setIsRecording(false)
  }

  const simulateDeviation = () => {
    setShowPreSOS(true)
  }

  const tabs: { id: TabType; label: string }[] = [
    { id: "live", label: "Live Track" },
    { id: "routine", label: "Routine" },
    { id: "history", label: "History" },
  ]

  // Sample routine route
  const sampleRoutineRoute = [
    { lat: 40.7128, lng: -74.006 },
    { lat: 40.714, lng: -74.004 },
    { lat: 40.716, lng: -74.002 },
    { lat: 40.718, lng: -74.001 },
    { lat: 40.72, lng: -74.0 },
  ]

  // Sample deviation route
  const sampleDeviationRoute = [
    { lat: 40.716, lng: -74.002 },
    { lat: 40.715, lng: -74.005 },
    { lat: 40.714, lng: -74.007 },
  ]

  const mapRoutes = [
    // Routine route
    {
      id: "routine",
      points: sampleRoutineRoute,
      type: "routine" as const,
    },
    // Current live route
    ...(isRecording || activeTab === "live"
      ? [
          {
            id: "current",
            points: currentRoutePoints,
            type: "current" as const,
            animated: true,
          },
        ]
      : []),
    // Sample deviation
    ...(activeTab === "live"
      ? [
          {
            id: "deviation",
            points: sampleDeviationRoute,
            type: "deviation" as const,
          },
        ]
      : []),
  ]

  const mapMarkers = [
    {
      id: "start",
      lat: 40.7128,
      lng: -74.006,
      type: "start" as const,
      label: "Start",
    },
    {
      id: "end",
      lat: 40.72,
      lng: -74.0,
      type: "end" as const,
      label: "End",
    },
    {
      id: "current",
      lat: currentRoutePoints[currentRoutePoints.length - 1].lat,
      lng: currentRoutePoints[currentRoutePoints.length - 1].lng,
      type: "current" as const,
      label: "You",
    },
  ]

  return (
    <main className="min-h-screen bg-background pb-28">
      <div className="relative z-10 px-4 py-6">
        {/* Header */}
        <header className="flex items-center gap-4 mb-6">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-xl">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-foreground">Route Tracker</h1>
            <p className="text-sm text-muted-foreground">Monitor your journeys</p>
          </div>
          <Switch checked={isRouteTrackingActive} onCheckedChange={setRouteTrackingActive} />
        </header>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-2 px-4 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-primary/20 text-primary border border-primary/30"
                  : "bg-muted/30 text-muted-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Map */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <ThadamMap className="h-[280px]" markers={mapMarkers} routes={mapRoutes} />
        </motion.div>

        {/* Recording indicator */}
        <AnimatePresence>
          {isRecording && (
            <motion.div
              className="glass-card rounded-2xl p-4 mb-6 border-destructive/30"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <motion.div
                    className="w-3 h-3 rounded-full bg-destructive"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
                  />
                  <div>
                    <span className="text-foreground font-medium">Recording Route</span>
                    <p className="text-xs text-muted-foreground">
                      {currentRoutePoints.length} points captured
                    </p>
                  </div>
                </div>
                <span className="text-xl font-mono text-primary">{formatDuration(recordingDuration)}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          {activeTab === "live" && (
            <motion.div
              key="live"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              {/* Recording controls */}
              <div className="flex gap-3">
                {!isRecording ? (
                  <Button
                    onClick={startRecording}
                    className="flex-1 h-12 bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    <Play className="w-5 h-5 mr-2" />
                    Record Trip
                  </Button>
                ) : (
                  <Button
                    onClick={stopRecording}
                    className="flex-1 h-12 bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                  >
                    <Square className="w-5 h-5 mr-2" />
                    Stop Recording
                  </Button>
                )}
                <Button
                  variant="outline"
                  onClick={simulateDeviation}
                  className="h-12 px-4 bg-transparent"
                  disabled={!isRouteTrackingActive}
                >
                  <AlertTriangle className="w-5 h-5" />
                </Button>
              </div>

              {/* Deviation warning example */}
              <motion.div
                className="glass-card rounded-2xl p-4 border-destructive/30"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-destructive/20 rounded-xl">
                    <AlertTriangle className="w-5 h-5 text-destructive" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-sm">Deviation Detected</h3>
                    <p className="text-xs text-muted-foreground">
                      You are 150m away from your routine route. Tap to dismiss or wait for auto-alert.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Route stats */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Distance", value: "2.4 km" },
                  { label: "Duration", value: "18 min" },
                  { label: "Deviation", value: "150m" },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className="glass-card rounded-xl p-3 text-center"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    <div className="text-lg font-bold text-primary">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "routine" && (
            <motion.div
              key="routine"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              {/* Auto-learn toggle */}
              <div className="glass-card rounded-2xl p-4 border-secondary/30">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-secondary/20 rounded-xl">
                      <Brain className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-sm">Auto-Learn Routes</h3>
                      <p className="text-xs text-muted-foreground">AI learns your daily patterns</p>
                    </div>
                  </div>
                  <Switch checked={isLearning} onCheckedChange={setIsLearning} />
                </div>
                {isLearning && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                  >
                    <div className="h-2 bg-muted/30 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-secondary rounded-full"
                        initial={{ width: "0%" }}
                        animate={{ width: "43%" }}
                        transition={{ duration: 1 }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">Learning: Day 3 of 7</p>
                  </motion.div>
                )}
              </div>

              {/* Routine routes list */}
              <h3 className="text-sm font-semibold text-foreground">Saved Routes ({routineRoutes.length})</h3>

              {routineRoutes.length === 0 ? (
                <div className="glass-card rounded-2xl p-6 text-center">
                  <Route className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                  <p className="text-muted-foreground text-sm">No routine routes saved</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Record trips or enable auto-learn to build your routes
                  </p>
                </div>
              ) : (
                routineRoutes.map((route) => (
                  <div key={route.id} className="glass-card rounded-2xl p-4 border-primary/20">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-primary/20 rounded-xl">
                        <Route className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground text-sm">{route.name}</h4>
                        <p className="text-xs text-muted-foreground">
                          ~{Math.round(route.typicalDuration / 60)} min
                        </p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </div>
                  </div>
                ))
              )}

              {/* Manual setup */}
              <Button className="w-full h-12 bg-primary/20 hover:bg-primary/30 text-primary border border-primary/30">
                <MapPin className="w-5 h-5 mr-2" />
                Set Route Manually
              </Button>
            </motion.div>
          )}

          {activeTab === "history" && (
            <motion.div
              key="history"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <h3 className="text-sm font-semibold text-foreground">Past Routes</h3>

              {/* Sample history entries */}
              {[
                { date: "Today", time: "9:15 AM", duration: "22 min", deviation: false },
                { date: "Yesterday", time: "8:45 AM", duration: "25 min", deviation: true },
                { date: "Jan 30", time: "9:00 AM", duration: "20 min", deviation: false },
              ].map((entry, index) => (
                <motion.div
                  key={index}
                  className={`glass-card rounded-2xl p-4 ${
                    entry.deviation ? "border-destructive/30" : "border-primary/20"
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`p-3 rounded-xl ${
                        entry.deviation ? "bg-destructive/20" : "bg-primary/20"
                      }`}
                    >
                      <Calendar
                        className={`w-5 h-5 ${
                          entry.deviation ? "text-destructive" : "text-primary"
                        }`}
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-foreground text-sm">{entry.date}</h4>
                        {entry.deviation && (
                          <span className="px-2 py-0.5 bg-destructive/20 text-destructive text-xs rounded-full">
                            Deviation
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {entry.time}
                        </span>
                        <span>{entry.duration}</span>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="text-primary">
                      Replay
                    </Button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <BottomNav />

      <PreSOSModal
        isOpen={showPreSOS}
        onCancel={() => setShowPreSOS(false)}
        onConfirm={() => {
          setShowPreSOS(false)
          setShowSOSSuccess(true)
        }}
        triggerReason="Route Deviation Detected"
      />

      <SOSSuccessModal
        isOpen={showSOSSuccess}
        onClose={() => setShowSOSSuccess(false)}
        guardians={guardians}
      />
    </main>
  )
}
