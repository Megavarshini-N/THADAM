"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle2, Phone, MessageSquare, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"

interface SOSSuccessModalProps {
  isOpen: boolean
  onClose: () => void
  guardians?: { name: string; number: string }[]
}

export function SOSSuccessModal({ isOpen, onClose, guardians = [] }: SOSSuccessModalProps) {
  const [currentStep, setCurrentStep] = useState(0)

  const steps = [
    { icon: Phone, text: "Calling emergency contact..." },
    { icon: MessageSquare, text: "Sending SMS with location..." },
    { icon: Bell, text: "Notifying all guardians..." },
  ]

  useEffect(() => {
    if (!isOpen) {
      setCurrentStep(0)
      return
    }

    const stepTimer = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= steps.length - 1) {
          clearInterval(stepTimer)
          return prev
        }
        return prev + 1
      })
    }, 1500)

    return () => clearInterval(stepTimer)
  }, [isOpen, steps.length])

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
            className="absolute inset-0 bg-cosmic-purple/95 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Animated signal waves */}
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full border border-primary/20"
                initial={{ scale: 0, opacity: 0.6 }}
                animate={{
                  scale: [0, 3],
                  opacity: [0.6, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: i * 0.5,
                  ease: "easeOut",
                }}
                style={{
                  width: 100,
                  height: 100,
                }}
              />
            ))}
          </div>

          {/* Content */}
          <motion.div
            className="relative z-10 flex flex-col items-center px-6 py-8 max-w-sm mx-auto"
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
          >
            {/* Success icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
              className="mb-6"
            >
              <div className="relative">
                <motion.div
                  className="absolute inset-0 bg-primary/30 rounded-full blur-xl"
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.5, 0.8, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Number.POSITIVE_INFINITY,
                  }}
                />
                <div
                  className="relative p-6 rounded-full"
                  style={{
                    background: "linear-gradient(135deg, #C7A0E8 0%, #B57EDC 100%)",
                    boxShadow: "0 0 40px rgba(199, 160, 232, 0.6)",
                  }}
                >
                  <CheckCircle2 className="w-12 h-12 text-cosmic-purple" />
                </div>
              </div>
            </motion.div>

            {/* Title */}
            <h2 className="text-2xl font-bold text-foreground mb-2 text-center neon-text">
              SOS Sent Successfully
            </h2>
            <p className="text-muted-foreground text-center mb-8 text-sm">
              Help is on the way. Stay calm and stay safe.
            </p>

            {/* Status steps */}
            <div className="w-full space-y-3 mb-8">
              {steps.map((step, index) => {
                const Icon = step.icon
                const isActive = index <= currentStep
                return (
                  <motion.div
                    key={index}
                    className={`
                      flex items-center gap-3 p-3 rounded-xl transition-all duration-300
                      ${isActive ? "glass-card border-primary/30" : "bg-muted/20 border border-transparent"}
                    `}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.3 }}
                  >
                    <div className={`p-2 rounded-lg ${isActive ? "bg-primary/20" : "bg-muted/30"}`}>
                      <Icon className={`w-5 h-5 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
                    </div>
                    <span className={`text-sm ${isActive ? "text-foreground" : "text-muted-foreground"}`}>
                      {step.text}
                    </span>
                    {isActive && index === currentStep && (
                      <motion.div
                        className="ml-auto flex gap-1"
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
                      >
                        {[...Array(3)].map((_, i) => (
                          <div key={i} className="w-1.5 h-1.5 rounded-full bg-primary" />
                        ))}
                      </motion.div>
                    )}
                    {isActive && index < currentStep && (
                      <CheckCircle2 className="ml-auto w-5 h-5 text-primary" />
                    )}
                  </motion.div>
                )
              })}
            </div>

            {/* Guardians notified */}
            {guardians.length > 0 && (
              <div className="w-full mb-6">
                <p className="text-xs text-muted-foreground mb-2">Guardians notified:</p>
                <div className="flex flex-wrap gap-2">
                  {guardians.map((guardian, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-primary/20 text-primary text-xs rounded-full"
                    >
                      {guardian.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Close button */}
            <Button
              onClick={onClose}
              className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl"
            >
              I'm Safe Now
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
