"use client"

import React from "react"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Shield, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PreSOSModalProps {
  isOpen: boolean
  onCancel: () => void
  onConfirm: () => void
  triggerReason?: string
}

export function PreSOSModal({ isOpen, onCancel, onConfirm, triggerReason = "SOS Triggered" }: PreSOSModalProps) {
  const [countdown, setCountdown] = useState(10)
  const [slideProgress, setSlideProgress] = useState(0)
  const [isSliding, setIsSliding] = useState(false)

  useEffect(() => {
    if (!isOpen) {
      setCountdown(10)
      setSlideProgress(0)
      return
    }

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          onConfirm()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [isOpen, onConfirm])

  const handleSlideStart = () => {
    setIsSliding(true)
  }

  const handleSlideMove = useCallback((e: React.TouchEvent | React.MouseEvent) => {
    if (!isSliding) return
    
    const target = e.currentTarget as HTMLElement
    const rect = target.getBoundingClientRect()
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    const progress = Math.max(0, Math.min(1, (clientX - rect.left - 30) / (rect.width - 60)))
    setSlideProgress(progress)

    if (progress >= 0.95) {
      setIsSliding(false)
      onCancel()
    }
  }, [isSliding, onCancel])

  const handleSlideEnd = () => {
    setIsSliding(false)
    if (slideProgress < 0.95) {
      setSlideProgress(0)
    }
  }

  const circumference = 2 * Math.PI * 45

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-cosmic-purple/90 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Content */}
          <motion.div
            className="relative z-10 flex flex-col items-center px-6 py-8 max-w-sm mx-auto"
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
          >
            {/* Alert icon */}
            <motion.div
              className="mb-6"
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 1,
                repeat: Number.POSITIVE_INFINITY,
              }}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-destructive/30 rounded-full blur-xl" />
                <div className="relative p-4 bg-destructive/20 rounded-full border border-destructive/40">
                  <AlertTriangle className="w-12 h-12 text-destructive" />
                </div>
              </div>
            </motion.div>

            {/* Countdown circle */}
            <div className="relative mb-6">
              <svg className="w-32 h-32 transform -rotate-90">
                {/* Background circle */}
                <circle
                  cx="64"
                  cy="64"
                  r="45"
                  stroke="currentColor"
                  strokeWidth="6"
                  fill="none"
                  className="text-muted/30"
                />
                {/* Progress circle */}
                <motion.circle
                  cx="64"
                  cy="64"
                  r="45"
                  stroke="url(#gradient)"
                  strokeWidth="6"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: 0 }}
                  animate={{ strokeDashoffset: circumference }}
                  transition={{ duration: 10, ease: "linear" }}
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#C7A0E8" />
                    <stop offset="100%" stopColor="#EE44FF" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl font-bold text-foreground">{countdown}</span>
              </div>
            </div>

            {/* Text */}
            <h2 className="text-xl font-bold text-foreground mb-2 text-center">{triggerReason}</h2>
            <p className="text-muted-foreground text-center mb-8 text-sm">
              SOS will be sent automatically in {countdown} seconds
            </p>

            {/* Slide to cancel */}
            <div
              className="relative w-full h-14 bg-muted/30 rounded-full overflow-hidden border border-primary/20 mb-4"
              onMouseMove={handleSlideMove}
              onMouseUp={handleSlideEnd}
              onMouseLeave={handleSlideEnd}
              onTouchMove={handleSlideMove}
              onTouchEnd={handleSlideEnd}
            >
              {/* Track */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-muted-foreground text-sm">Slide to cancel</span>
              </div>

              {/* Progress fill */}
              <motion.div
                className="absolute left-0 top-0 bottom-0 bg-primary/20"
                style={{ width: `${slideProgress * 100}%` }}
              />

              {/* Slider thumb */}
              <motion.div
                className="absolute top-1 left-1 w-12 h-12 bg-primary rounded-full flex items-center justify-center cursor-grab active:cursor-grabbing"
                style={{
                  x: slideProgress * (280 - 56),
                  boxShadow: "0 0 20px rgba(199, 160, 232, 0.5)",
                }}
                onMouseDown={handleSlideStart}
                onTouchStart={handleSlideStart}
              >
                <Shield className="w-6 h-6 text-cosmic-purple" />
              </motion.div>
            </div>

            {/* Emergency button */}
            <Button
              onClick={onConfirm}
              className="w-full h-14 bg-destructive hover:bg-destructive/90 text-destructive-foreground font-bold rounded-xl"
              style={{
                boxShadow: "0 0 20px rgba(238, 68, 255, 0.4)",
              }}
            >
              SEND SOS NOW
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
