"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

export interface Guardian {
  id: string
  name: string
  number: string
  relationship: string
}

export interface SafeZone {
  id: string
  name: string
  centerLat: number
  centerLng: number
  radius: number
}

export interface RoutePoint {
  lat: number
  lng: number
  timestamp: number
}

export interface RoutineRoute {
  id: string
  name: string
  startLat: number
  startLng: number
  endLat: number
  endLng: number
  polylinePoints: RoutePoint[]
  typicalDuration: number
  allowedDeviation: number
}

export interface PastRoute {
  id: string
  date: string
  polylinePoints: RoutePoint[]
  deviations: { startIndex: number; endIndex: number }[]
}

interface AppState {
  // Guardians
  guardians: Guardian[]
  addGuardian: (guardian: Omit<Guardian, "id">) => void
  removeGuardian: (id: string) => void

  // Safe Zones
  safeZones: SafeZone[]
  addSafeZone: (zone: Omit<SafeZone, "id">) => void
  removeSafeZone: (id: string) => void

  // Routes
  routineRoutes: RoutineRoute[]
  addRoutineRoute: (route: Omit<RoutineRoute, "id">) => void
  removeRoutineRoute: (id: string) => void
  pastRoutes: PastRoute[]
  addPastRoute: (route: Omit<PastRoute, "id">) => void

  // SOS History
  sosHistory: { id: string; timestamp: number; type: string; cancelled: boolean }[]
  addSOSEvent: (type: string, cancelled: boolean) => void

  // App State
  isElderMode: boolean
  setElderMode: (value: boolean) => void
  isStealthMode: boolean
  setStealthMode: (value: boolean) => void
  isDangerDetectionActive: boolean
  setDangerDetectionActive: (value: boolean) => void
  isGeofencingActive: boolean
  setGeofencingActive: (value: boolean) => void
  isRouteTrackingActive: boolean
  setRouteTrackingActive: (value: boolean) => void
}

const ThadamContext = createContext<AppState | null>(null)

export function ThadamProvider({ children }: { children: ReactNode }) {
  const [guardians, setGuardians] = useState<Guardian[]>([
    { id: "1", name: "Mom", number: "+1 234 567 8901", relationship: "Mother" },
    { id: "2", name: "Dad", number: "+1 234 567 8902", relationship: "Father" },
  ])
  const [safeZones, setSafeZones] = useState<SafeZone[]>([])
  const [routineRoutes, setRoutineRoutes] = useState<RoutineRoute[]>([])
  const [pastRoutes, setPastRoutes] = useState<PastRoute[]>([])
  const [sosHistory, setSOSHistory] = useState<AppState["sosHistory"]>([])
  const [isElderMode, setElderMode] = useState(false)
  const [isStealthMode, setStealthMode] = useState(false)
  const [isDangerDetectionActive, setDangerDetectionActive] = useState(true)
  const [isGeofencingActive, setGeofencingActive] = useState(false)
  const [isRouteTrackingActive, setRouteTrackingActive] = useState(false)

  const addGuardian = useCallback((guardian: Omit<Guardian, "id">) => {
    setGuardians((prev) => [...prev, { ...guardian, id: crypto.randomUUID() }])
  }, [])

  const removeGuardian = useCallback((id: string) => {
    setGuardians((prev) => prev.filter((g) => g.id !== id))
  }, [])

  const addSafeZone = useCallback((zone: Omit<SafeZone, "id">) => {
    setSafeZones((prev) => [...prev, { ...zone, id: crypto.randomUUID() }])
  }, [])

  const removeSafeZone = useCallback((id: string) => {
    setSafeZones((prev) => prev.filter((z) => z.id !== id))
  }, [])

  const addRoutineRoute = useCallback((route: Omit<RoutineRoute, "id">) => {
    setRoutineRoutes((prev) => [...prev, { ...route, id: crypto.randomUUID() }])
  }, [])

  const removeRoutineRoute = useCallback((id: string) => {
    setRoutineRoutes((prev) => prev.filter((r) => r.id !== id))
  }, [])

  const addPastRoute = useCallback((route: Omit<PastRoute, "id">) => {
    setPastRoutes((prev) => [...prev, { ...route, id: crypto.randomUUID() }])
  }, [])

  const addSOSEvent = useCallback((type: string, cancelled: boolean) => {
    setSOSHistory((prev) => [
      ...prev,
      { id: crypto.randomUUID(), timestamp: Date.now(), type, cancelled },
    ])
  }, [])

  return (
    <ThadamContext.Provider
      value={{
        guardians,
        addGuardian,
        removeGuardian,
        safeZones,
        addSafeZone,
        removeSafeZone,
        routineRoutes,
        addRoutineRoute,
        removeRoutineRoute,
        pastRoutes,
        addPastRoute,
        sosHistory,
        addSOSEvent,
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
      }}
    >
      {children}
    </ThadamContext.Provider>
  )
}

export function useThadam() {
  const context = useContext(ThadamContext)
  if (!context) {
    throw new Error("useThadam must be used within a ThadamProvider")
  }
  return context
}
