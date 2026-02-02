"use client"

import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"

interface FeatureCardProps {
  icon: LucideIcon
  title: string
  description: string
  onClick: () => void
  isActive?: boolean
  variant?: "default" | "danger" | "accent"
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  onClick,
  isActive = false,
  variant = "default",
}: FeatureCardProps) {
  const variants = {
    default: {
      border: "border-primary/20",
      hoverBorder: "hover:border-primary/50",
      iconBg: "bg-primary/20",
      iconColor: "text-primary",
      glow: "rgba(199, 160, 232, 0.3)",
    },
    danger: {
      border: "border-destructive/20",
      hoverBorder: "hover:border-destructive/50",
      iconBg: "bg-destructive/20",
      iconColor: "text-destructive",
      glow: "rgba(238, 68, 255, 0.3)",
    },
    accent: {
      border: "border-secondary/20",
      hoverBorder: "hover:border-secondary/50",
      iconBg: "bg-secondary/20",
      iconColor: "text-secondary",
      glow: "rgba(181, 126, 220, 0.3)",
    },
  }

  const style = variants[variant]

  return (
    <motion.button
      className={`
        relative overflow-hidden rounded-2xl p-4
        glass-card ${style.border} ${style.hoverBorder}
        transition-all duration-300 cursor-pointer
        flex flex-col items-start text-left
        min-h-[140px]
      `}
      onClick={onClick}
      whileHover={{ 
        scale: 1.02,
        y: -4,
      }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        boxShadow: isActive ? `0 0 30px ${style.glow}` : undefined,
      }}
    >
      {/* Background gradient */}
      <div 
        className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at 50% 100%, ${style.glow} 0%, transparent 70%)`,
        }}
      />

      {/* Icon container */}
      <div className={`relative z-10 p-3 rounded-xl ${style.iconBg} mb-3`}>
        <Icon className={`w-6 h-6 ${style.iconColor}`} />
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1">
        <h3 className="text-foreground font-semibold text-sm mb-1">{title}</h3>
        <p className="text-muted-foreground text-xs leading-relaxed">{description}</p>
      </div>

      {/* Active indicator */}
      {isActive && (
        <motion.div
          className="absolute top-3 right-3 w-2 h-2 rounded-full bg-primary"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [1, 0.7, 1],
          }}
          transition={{
            duration: 1.5,
            repeat: Number.POSITIVE_INFINITY,
          }}
        />
      )}

      {/* Shimmer effect */}
      <div 
        className="absolute inset-0 opacity-0 hover:opacity-30 transition-opacity duration-500"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(199, 160, 232, 0.1), transparent)",
          backgroundSize: "200% 100%",
          animation: "shimmer 2s linear infinite",
        }}
      />
    </motion.button>
  )
}
