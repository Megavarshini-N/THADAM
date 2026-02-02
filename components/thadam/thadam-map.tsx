"use client"

import React from "react"

import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { Navigation, Layers, ZoomIn, ZoomOut, Crosshair } from "lucide-react"
import { Button } from "@/components/ui/button"

interface MapMarker {
  id: string
  lat: number
  lng: number
  type: "current" | "safe-zone" | "start" | "end" | "deviation"
  label?: string
  radius?: number
}

interface MapRoute {
  id: string
  points: { lat: number; lng: number }[]
  type: "routine" | "current" | "deviation" | "history"
  animated?: boolean
}

interface ThadamMapProps {
  center?: { lat: number; lng: number }
  zoom?: number
  markers?: MapMarker[]
  routes?: MapRoute[]
  onMapClick?: (lat: number, lng: number) => void
  showControls?: boolean
  className?: string
}

// Simulated map visualization component
// In a real app, you would integrate with Mapbox, Google Maps, or similar
export function ThadamMap({
  center = { lat: 40.7128, lng: -74.006 },
  zoom = 14,
  markers = [],
  routes = [],
  onMapClick,
  showControls = true,
  className = "",
}: ThadamMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const [currentZoom, setCurrentZoom] = useState(zoom)
  const [mapCenter, setMapCenter] = useState(center)
  const [isTracking, setIsTracking] = useState(false)

  // Simulate current location tracking
  useEffect(() => {
    if (!isTracking) return

    const interval = setInterval(() => {
      setMapCenter((prev) => ({
        lat: prev.lat + (Math.random() - 0.5) * 0.001,
        lng: prev.lng + (Math.random() - 0.5) * 0.001,
      }))
    }, 2000)

    return () => clearInterval(interval)
  }, [isTracking])

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!onMapClick || !mapRef.current) return
    
    const rect = mapRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    
    // Simple projection simulation
    const lat = mapCenter.lat + (0.5 - y) * 0.02 * (15 / currentZoom)
    const lng = mapCenter.lng + (x - 0.5) * 0.02 * (15 / currentZoom)
    
    onMapClick(lat, lng)
  }

  const getRouteColor = (type: MapRoute["type"]) => {
    switch (type) {
      case "routine":
        return "#C7A0E8" // Neon Lavender
      case "current":
        return "#D3B3FF" // Bright Lavender
      case "deviation":
        return "#EE44FF" // Electric Magenta
      case "history":
        return "#A982CF" // Faded Lavender
      default:
        return "#C7A0E8"
    }
  }

  const getMarkerStyle = (type: MapMarker["type"]) => {
    switch (type) {
      case "current":
        return { bg: "bg-primary", glow: "rgba(199, 160, 232, 0.6)", pulse: true }
      case "safe-zone":
        return { bg: "bg-primary/50", glow: "rgba(199, 160, 232, 0.3)", pulse: false }
      case "start":
        return { bg: "bg-secondary", glow: "rgba(181, 126, 220, 0.5)", pulse: false }
      case "end":
        return { bg: "bg-destructive", glow: "rgba(238, 68, 255, 0.5)", pulse: false }
      case "deviation":
        return { bg: "bg-destructive", glow: "rgba(238, 68, 255, 0.6)", pulse: true }
      default:
        return { bg: "bg-primary", glow: "rgba(199, 160, 232, 0.5)", pulse: false }
    }
  }

  return (
    <div className={`relative rounded-2xl overflow-hidden ${className}`}>
      {/* Map container */}
      <div
        ref={mapRef}
        className="relative w-full h-full min-h-[300px] cursor-crosshair"
        onClick={handleMapClick}
        style={{
          background: `
            linear-gradient(135deg, #0D021F 0%, #1A0733 50%, #0D021F 100%)
          `,
        }}
      >
        {/* Grid overlay for visual effect */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(199, 160, 232, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(199, 160, 232, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: `${40 * (currentZoom / 14)}px ${40 * (currentZoom / 14)}px`,
          }}
        />

        {/* Simulated roads */}
        <svg className="absolute inset-0 w-full h-full">
          {/* Main roads */}
          <path
            d="M 0 50% L 100% 50%"
            stroke="rgba(199, 160, 232, 0.3)"
            strokeWidth="4"
            fill="none"
            style={{ filter: "drop-shadow(0 0 4px rgba(199, 160, 232, 0.3))" }}
          />
          <path
            d="M 50% 0 L 50% 100%"
            stroke="rgba(199, 160, 232, 0.3)"
            strokeWidth="4"
            fill="none"
            style={{ filter: "drop-shadow(0 0 4px rgba(199, 160, 232, 0.3))" }}
          />
          <path
            d="M 20% 0 L 80% 100%"
            stroke="rgba(199, 160, 232, 0.2)"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M 80% 0 L 20% 100%"
            stroke="rgba(199, 160, 232, 0.2)"
            strokeWidth="2"
            fill="none"
          />

          {/* Routes */}
          {routes.map((route) => {
            const color = getRouteColor(route.type)
            const pathData = route.points
              .map((p, i) => {
                // Simplified projection
                const x = 50 + (p.lng - mapCenter.lng) * 5000 * (currentZoom / 14)
                const y = 50 - (p.lat - mapCenter.lat) * 5000 * (currentZoom / 14)
                return `${i === 0 ? "M" : "L"} ${x}% ${y}%`
              })
              .join(" ")

            return (
              <g key={route.id}>
                {/* Glow effect */}
                <path
                  d={pathData}
                  stroke={color}
                  strokeWidth="8"
                  fill="none"
                  opacity="0.3"
                  style={{ filter: `blur(4px)` }}
                />
                {/* Main path */}
                <motion.path
                  d={pathData}
                  stroke={color}
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ filter: `drop-shadow(0 0 6px ${color})` }}
                  initial={route.animated ? { pathLength: 0 } : { pathLength: 1 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, ease: "easeInOut" }}
                />
              </g>
            )
          })}
        </svg>

        {/* Markers */}
        {markers.map((marker) => {
          const style = getMarkerStyle(marker.type)
          // Simplified projection
          const x = 50 + (marker.lng - mapCenter.lng) * 5000 * (currentZoom / 14)
          const y = 50 - (marker.lat - mapCenter.lat) * 5000 * (currentZoom / 14)

          return (
            <div
              key={marker.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${x}%`,
                top: `${y}%`,
              }}
            >
              {/* Safe zone radius */}
              {marker.type === "safe-zone" && marker.radius && (
                <motion.div
                  className="absolute rounded-full border-2 border-primary/40"
                  style={{
                    width: marker.radius * 2,
                    height: marker.radius * 2,
                    left: `calc(50% - ${marker.radius}px)`,
                    top: `calc(50% - ${marker.radius}px)`,
                    boxShadow: `0 0 20px rgba(199, 160, 232, 0.2), inset 0 0 20px rgba(199, 160, 232, 0.1)`,
                  }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                />
              )}

              {/* Pulse effect */}
              {style.pulse && (
                <motion.div
                  className={`absolute w-8 h-8 rounded-full ${style.bg}`}
                  style={{
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                  }}
                  animate={{
                    scale: [1, 2, 1],
                    opacity: [0.6, 0, 0.6],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Number.POSITIVE_INFINITY,
                  }}
                />
              )}

              {/* Marker pin */}
              <div
                className={`relative w-4 h-4 rounded-full ${style.bg}`}
                style={{
                  boxShadow: `0 0 12px ${style.glow}`,
                }}
              >
                {marker.label && (
                  <div className="absolute top-6 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-1 bg-card/90 rounded text-xs text-foreground">
                    {marker.label}
                  </div>
                )}
              </div>
            </div>
          )
        })}

        {/* Center indicator */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
          <Crosshair className="w-6 h-6 text-primary/30" />
        </div>
      </div>

      {/* Map controls */}
      {showControls && (
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="glass-card rounded-xl w-10 h-10"
            onClick={() => setCurrentZoom((z) => Math.min(18, z + 1))}
          >
            <ZoomIn className="w-4 h-4 text-foreground" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="glass-card rounded-xl w-10 h-10"
            onClick={() => setCurrentZoom((z) => Math.max(10, z - 1))}
          >
            <ZoomOut className="w-4 h-4 text-foreground" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className={`glass-card rounded-xl w-10 h-10 ${isTracking ? "border-primary" : ""}`}
            onClick={() => setIsTracking(!isTracking)}
          >
            <Navigation
              className={`w-4 h-4 ${isTracking ? "text-primary" : "text-foreground"}`}
            />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="glass-card rounded-xl w-10 h-10"
          >
            <Layers className="w-4 h-4 text-foreground" />
          </Button>
        </div>
      )}

      {/* Coordinates display */}
      <div className="absolute left-3 bottom-3 px-3 py-1.5 glass-card rounded-lg">
        <span className="text-xs text-muted-foreground font-mono">
          {mapCenter.lat.toFixed(4)}, {mapCenter.lng.toFixed(4)}
        </span>
      </div>
    </div>
  )
}
