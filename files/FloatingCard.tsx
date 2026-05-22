'use client'

import { motion } from 'framer-motion'
import { LucideIcon } from 'lucide-react'
import { ReactNode } from 'react'

// ─── Standard pill card ───────────────────────────────────────────────────────

type PillColor = 'blue' | 'orange' | 'dark' | 'portal'

interface FloatingCardProps {
  color: PillColor
  rotation: number
  icon: LucideIcon
  label: string
  delay?: number
  floatDuration?: number
  className?: string
}

const colorMap: Record<PillColor, string> = {
  blue:   'bg-[#3b5bff] text-white',
  orange: 'bg-[#e07b2e] text-white',
  dark:   'bg-[#1e2035] text-white',
  portal: 'bg-[#c5c9e8] text-[#2a2d4a] dark:bg-[#2e3154] dark:text-[#c5c9e8]',
}

const shadowMap: Record<PillColor, string> = {
  blue:   'shadow-[0_12px_40px_rgba(59,91,255,0.38)]',
  orange: 'shadow-[0_12px_40px_rgba(224,123,46,0.38)]',
  dark:   'shadow-[0_12px_40px_rgba(30,32,53,0.4)]',
  portal: 'shadow-[0_8px_30px_rgba(197,201,232,0.5)]',
}

export function FloatingCard({
  color,
  rotation,
  icon: Icon,
  label,
  delay = 0,
  floatDuration = 4,
  className = '',
}: FloatingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: rotation - 4 }}
      animate={{
        opacity: 1,
        y: [0, -10, 0],
        rotate: rotation,
      }}
      transition={{
        opacity: { duration: 0.5, delay },
        y: {
          duration: floatDuration,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: delay + 0.5,
        },
        rotate: { duration: 0.5, delay },
      }}
      className={`pill-card absolute flex items-center gap-3 px-6 py-4 rounded-full cursor-default select-none
        ${colorMap[color]} ${shadowMap[color]} ${className}`}
      style={{ rotate: `${rotation}deg` }}
      whileHover={{ scale: 1.05 }}
    >
      <Icon size={22} strokeWidth={2.2} />
      <span className="text-xl font-bold tracking-tight whitespace-nowrap">{label}</span>
    </motion.div>
  )
}

// ─── Portal / message variant ─────────────────────────────────────────────────

interface PortalCardProps {
  name: string
  message: string
  meta: string
  rotation: number
  delay?: number
  floatDuration?: number
  className?: string
  children?: ReactNode   // slot for the avatar
}

export function PortalCard({
  name,
  message,
  meta,
  rotation,
  delay = 0,
  floatDuration = 5,
  className = '',
  children,
}: PortalCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{
        opacity: 1,
        y: [0, -8, 0],
      }}
      transition={{
        opacity: { duration: 0.5, delay },
        y: {
          duration: floatDuration,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: delay + 0.5,
        },
      }}
      className={`pill-card absolute flex items-center gap-4 px-5 py-4 rounded-2xl cursor-default select-none
        bg-[#c5c9e8] dark:bg-[#2e3154]
        shadow-[0_8px_32px_rgba(197,201,232,0.45)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.35)]
        ${className}`}
      style={{ rotate: `${rotation}deg` }}
      whileHover={{ scale: 1.04 }}
    >
      {/* Orange accent bar */}
      <div className="w-1 h-10 rounded-full bg-[#e07b2e] flex-shrink-0" />

      {/* Avatar slot */}
      <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 bg-amber-200">
        {children ?? (
          <div className="w-full h-full bg-gradient-to-br from-amber-300 to-orange-400 flex items-center justify-center text-white text-sm font-bold">
            JD
          </div>
        )}
      </div>

      {/* Text */}
      <div className="flex flex-col min-w-0">
        <span className="text-sm font-bold text-[#2a2d4a] dark:text-[#e2e8f0] truncate">{name}</span>
        <span className="text-xs text-[#555980] dark:text-[#a0a8cc] leading-snug mt-0.5 max-w-[160px]">
          {message}
        </span>
        <span className="text-[11px] text-[#8a8fb5] dark:text-[#6b739e] mt-1">{meta}</span>
      </div>
    </motion.div>
  )
}
