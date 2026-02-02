"use client"

import { motion } from "framer-motion"
import { Home, MapPin, Shield, Phone, Settings } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const navItems = [
  { icon: Home, label: "Home", href: "/" },
  { icon: MapPin, label: "Routes", href: "/routes" },
  { icon: Shield, label: "Zones", href: "/geofencing" },
  { icon: Phone, label: "Fake Call", href: "/fake-call" },
  { icon: Settings, label: "Settings", href: "/settings" },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <motion.nav
      className="fixed bottom-0 left-0 right-0 z-50"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 0.3, type: "spring", stiffness: 100 }}
    >
      {/* Gradient blur background */}
      <div className="absolute inset-0 bg-gradient-to-t from-cosmic-purple via-cosmic-purple/95 to-transparent" />
      
      <div className="relative glass-card border-t border-primary/20 rounded-t-3xl mx-2 mb-2">
        <div className="flex items-center justify-around py-3 px-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative flex flex-col items-center p-2 min-w-[60px]"
              >
                {isActive && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute -top-1 w-8 h-1 rounded-full bg-primary"
                    style={{
                      boxShadow: "0 0 10px rgba(199, 160, 232, 0.8)",
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <motion.div
                  whileTap={{ scale: 0.9 }}
                  className={`p-2 rounded-xl transition-colors duration-200 ${
                    isActive ? "bg-primary/20" : ""
                  }`}
                >
                  <item.icon
                    className={`w-5 h-5 transition-colors duration-200 ${
                      isActive ? "text-primary" : "text-muted-foreground"
                    }`}
                  />
                </motion.div>
                <span
                  className={`text-[10px] mt-1 transition-colors duration-200 ${
                    isActive ? "text-primary font-medium" : "text-muted-foreground"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            )
          })}
        </div>
      </div>
    </motion.nav>
  )
}
