"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  MapPin,
  ArrowLeft,
  Plus,
  Trash2,
  Home,
  Building2,
  GraduationCap,
  ShoppingBag,
  X,
  Check,
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { BottomNav } from "@/components/thadam/bottom-nav"
import { ThadamMap } from "@/components/thadam/thadam-map"
import { useThadam } from "@/lib/thadam-context"
import { PreSOSModal } from "@/components/thadam/pre-sos-modal"
import { SOSSuccessModal } from "@/components/thadam/sos-success-modal"

const zoneIcons = [
  { id: "home", icon: Home, label: "Home" },
  { id: "work", icon: Building2, label: "Work" },
  { id: "school", icon: GraduationCap, label: "School" },
  { id: "other", icon: ShoppingBag, label: "Other" },
]

export default function GeofencingPage() {
  const {
    safeZones,
    addSafeZone,
    removeSafeZone,
    isGeofencingActive,
    setGeofencingActive,
    guardians,
  } = useThadam()

  const [isAddingZone, setIsAddingZone] = useState(false)
  const [selectedLocation, setSelectedLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [zoneName, setZoneName] = useState("")
  const [zoneRadius, setZoneRadius] = useState(100)
  const [selectedIcon, setSelectedIcon] = useState("home")
  const [showPreSOS, setShowPreSOS] = useState(false)
  const [showSOSSuccess, setShowSOSSuccess] = useState(false)

  const handleMapClick = (lat: number, lng: number) => {
    if (isAddingZone) {
      setSelectedLocation({ lat, lng })
    }
  }

  const handleSaveZone = () => {
    if (!selectedLocation || !zoneName) return

    addSafeZone({
      name: zoneName,
      centerLat: selectedLocation.lat,
      centerLng: selectedLocation.lng,
      radius: zoneRadius,
    })

    setIsAddingZone(false)
    setSelectedLocation(null)
    setZoneName("")
    setZoneRadius(100)
    setSelectedIcon("home")
  }

  const simulateZoneExit = () => {
    setShowPreSOS(true)
  }

  const handleSOSCancel = () => {
    setShowPreSOS(false)
  }

  const handleSOSConfirm = () => {
    setShowPreSOS(false)
    setShowSOSSuccess(true)
  }

  const mapMarkers = [
    // Current location
    {
      id: "current",
      lat: 40.7128,
      lng: -74.006,
      type: "current" as const,
      label: "You",
    },
    // Safe zones
    ...safeZones.map((zone) => ({
      id: zone.id,
      lat: zone.centerLat,
      lng: zone.centerLng,
      type: "safe-zone" as const,
      label: zone.name,
      radius: zone.radius,
    })),
    // Selected location for new zone
    ...(selectedLocation
      ? [
          {
            id: "selected",
            lat: selectedLocation.lat,
            lng: selectedLocation.lng,
            type: "safe-zone" as const,
            label: "New Zone",
            radius: zoneRadius,
          },
        ]
      : []),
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
            <h1 className="text-xl font-bold text-foreground">Safe Zones</h1>
            <p className="text-sm text-muted-foreground">Geofencing boundaries</p>
          </div>
          <Switch checked={isGeofencingActive} onCheckedChange={setGeofencingActive} />
        </header>

        {/* Map */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <ThadamMap
            className="h-[300px]"
            markers={mapMarkers}
            onMapClick={handleMapClick}
          />
        </motion.div>

        {/* Add zone form */}
        <AnimatePresence>
          {isAddingZone && (
            <motion.div
              className="glass-card rounded-2xl p-4 mb-6 border-primary/30"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">Create Safe Zone</h3>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-lg"
                  onClick={() => {
                    setIsAddingZone(false)
                    setSelectedLocation(null)
                  }}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>

              <p className="text-xs text-muted-foreground mb-4">
                {selectedLocation
                  ? "Location selected! Configure your safe zone below."
                  : "Tap on the map to select a location for your safe zone."}
              </p>

              {selectedLocation && (
                <>
                  {/* Zone name */}
                  <div className="mb-4">
                    <label className="text-sm text-muted-foreground mb-2 block">Zone Name</label>
                    <Input
                      value={zoneName}
                      onChange={(e) => setZoneName(e.target.value)}
                      placeholder="e.g., Home, Work, School"
                      className="bg-muted/30 border-border/50"
                    />
                  </div>

                  {/* Icon selection */}
                  <div className="mb-4">
                    <label className="text-sm text-muted-foreground mb-2 block">Zone Type</label>
                    <div className="flex gap-2">
                      {zoneIcons.map((item) => {
                        const Icon = item.icon
                        return (
                          <button
                            key={item.id}
                            onClick={() => setSelectedIcon(item.id)}
                            className={`flex-1 p-3 rounded-xl transition-all ${
                              selectedIcon === item.id
                                ? "bg-primary/20 border border-primary/50"
                                : "bg-muted/30 border border-transparent"
                            }`}
                          >
                            <Icon
                              className={`w-5 h-5 mx-auto mb-1 ${
                                selectedIcon === item.id ? "text-primary" : "text-muted-foreground"
                              }`}
                            />
                            <span
                              className={`text-xs ${
                                selectedIcon === item.id ? "text-primary" : "text-muted-foreground"
                              }`}
                            >
                              {item.label}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Radius slider */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-sm text-muted-foreground">Radius</label>
                      <span className="text-sm text-primary font-medium">{zoneRadius}m</span>
                    </div>
                    <Slider
                      value={[zoneRadius]}
                      onValueChange={([value]) => setZoneRadius(value)}
                      min={50}
                      max={500}
                      step={10}
                      className="w-full"
                    />
                  </div>

                  {/* Save button */}
                  <Button
                    onClick={handleSaveZone}
                    disabled={!zoneName}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    <Check className="w-4 h-4 mr-2" />
                    Save Safe Zone
                  </Button>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Add zone button */}
        {!isAddingZone && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6">
            <Button
              onClick={() => setIsAddingZone(true)}
              className="w-full h-12 bg-primary/20 hover:bg-primary/30 text-primary border border-primary/30"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add New Safe Zone
            </Button>
          </motion.div>
        )}

        {/* Safe zones list */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-foreground">
              Your Safe Zones ({safeZones.length})
            </h2>
            {isGeofencingActive && safeZones.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                className="text-xs text-destructive"
                onClick={simulateZoneExit}
              >
                Simulate Exit
              </Button>
            )}
          </div>

          {safeZones.length === 0 ? (
            <motion.div
              className="glass-card rounded-2xl p-6 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground text-sm">No safe zones yet</p>
              <p className="text-xs text-muted-foreground mt-1">
                Add your first safe zone to get started
              </p>
            </motion.div>
          ) : (
            safeZones.map((zone, index) => (
              <motion.div
                key={zone.id}
                className="glass-card rounded-2xl p-4 border-primary/20"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-primary/20 rounded-xl">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground text-sm">{zone.name}</h3>
                    <p className="text-xs text-muted-foreground">
                      Radius: {zone.radius}m
                    </p>
                    <p className="text-xs text-muted-foreground font-mono">
                      {zone.centerLat.toFixed(4)}, {zone.centerLng.toFixed(4)}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-destructive hover:bg-destructive/20"
                    onClick={() => removeSafeZone(zone.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </motion.div>
            ))
          )}
        </section>

        {/* Status indicator */}
        <motion.div
          className={`mt-6 glass-card rounded-2xl p-4 ${
            isGeofencingActive ? "border-primary/30" : "border-border/30"
          }`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-3 h-3 rounded-full ${
                isGeofencingActive ? "bg-primary" : "bg-muted-foreground"
              }`}
              style={{
                boxShadow: isGeofencingActive ? "0 0 10px rgba(199, 160, 232, 0.8)" : undefined,
              }}
            />
            <span className="text-sm text-foreground">
              {isGeofencingActive
                ? `Monitoring ${safeZones.length} safe zone${safeZones.length !== 1 ? "s" : ""}`
                : "Geofencing is disabled"}
            </span>
          </div>
        </motion.div>
      </div>

      <BottomNav />

      <PreSOSModal
        isOpen={showPreSOS}
        onCancel={handleSOSCancel}
        onConfirm={handleSOSConfirm}
        triggerReason="Left Safe Zone"
      />

      <SOSSuccessModal
        isOpen={showSOSSuccess}
        onClose={() => setShowSOSSuccess(false)}
        guardians={guardians}
      />
    </main>
  )
}
