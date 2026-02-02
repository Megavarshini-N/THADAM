"use client"

import { useState } from "react"
import { motion } from "framer-motion"

interface SOSOrbProps {
  onTrigger: () => void
}

export function SOSOrb({ onTrigger }: SOSOrbProps) {
  const [isPressed, setIsPressed] = useState(false)

  return (
    <div className="relative flex items-center justify-center">
      {/* Ripple effects */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border-2 border-primary/30"
          style={{
            width: 200,
            height: 200,
          }}
          animate={{
            scale: [1, 2.5],
            opacity: [0.6, 0],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            delay: i * 0.6,
            ease: "easeOut",
          }}
        />
      ))}

      {/* Outer glow ring */}
      <motion.div
        className="absolute w-48 h-48 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(199, 160, 232, 0.2) 0%, transparent 70%)",
        }}
        animate={{
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />

      {/* Main orb */}
      <motion.button
        className="relative w-40 h-40 rounded-full cursor-pointer focus:outline-none"
        style={{
          background: "radial-gradient(circle at 30% 30%, #D3B3FF 0%, #C7A0E8 30%, #B57EDC 60%, #8B5CF6 100%)",
          boxShadow: `
            0 0 30px rgba(199, 160, 232, 0.6),
            0 0 60px rgba(199, 160, 232, 0.4),
            0 0 90px rgba(199, 160, 232, 0.2),
            inset 0 0 30px rgba(255, 255, 255, 0.2)
          `,
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          boxShadow: isPressed
            ? [
                "0 0 40px rgba(238, 68, 255, 0.8), 0 0 80px rgba(238, 68, 255, 0.5), 0 0 120px rgba(238, 68, 255, 0.3)",
                "0 0 60px rgba(238, 68, 255, 1), 0 0 100px rgba(238, 68, 255, 0.7), 0 0 140px rgba(238, 68, 255, 0.4)",
              ]
            : [
                "0 0 30px rgba(199, 160, 232, 0.6), 0 0 60px rgba(199, 160, 232, 0.4), 0 0 90px rgba(199, 160, 232, 0.2), inset 0 0 30px rgba(255, 255, 255, 0.2)",
                "0 0 40px rgba(199, 160, 232, 0.8), 0 0 70px rgba(199, 160, 232, 0.5), 0 0 100px rgba(199, 160, 232, 0.3), inset 0 0 40px rgba(255, 255, 255, 0.3)",
              ],
        }}
        transition={{
          duration: 1.5,
          repeat: Number.POSITIVE_INFINITY,
          repeatType: "reverse",
        }}
        onMouseDown={() => setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        onMouseLeave={() => setIsPressed(false)}
        onClick={onTrigger}
        aria-label="Emergency SOS button"
      >
        {/* Inner highlight */}
        <div
          className="absolute inset-4 rounded-full opacity-40"
          style={{
            background: "radial-gradient(circle at 40% 40%, rgba(255, 255, 255, 0.8) 0%, transparent 50%)",
          }}
        />

        {/* SOS Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-cosmic-purple">
          <span className="text-3xl font-bold tracking-wider">SOS</span>
          <span className="text-xs font-medium opacity-80">Hold to activate</span>
        </div>
      </motion.button>
    </div>
  )
}
