'use client'

import { motion } from 'framer-motion'

export default function BlobShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Top-right cluster */}
      <motion.div
        animate={{ scale: [1, 1.06, 1], rotate: [0, 4, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="blob absolute -top-16 right-8 w-44 h-24 bg-[#c5c9e8] dark:bg-[#3b5bff]"
      />
      <motion.div
        animate={{ scale: [1, 1.04, 1], rotate: [0, -3, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="blob absolute top-12 right-0 w-36 h-20 bg-[#c5c9e8] dark:bg-[#3b5bff]"
      />

      {/* Middle-right */}
      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="blob absolute top-1/2 -translate-y-1/2 right-0 w-32 h-18 bg-[#dce0f0] dark:bg-[#2e3154]"
      />

      {/* Left side */}
      <motion.div
        animate={{ scale: [1, 1.07, 1], rotate: [0, 5, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="blob absolute left-0 top-1/3 w-36 h-20 bg-[#c5c9e8] dark:bg-[#2e3154]"
      />
      <motion.div
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        className="blob absolute bottom-16 left-0 w-28 h-16 bg-[#dce0f0] dark:bg-[#1e2035]"
      />

      {/* Bottom area */}
      <motion.div
        animate={{ scale: [1, 1.05, 1], rotate: [0, -4, 0] }}
        transition={{ duration: 9.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="blob absolute -bottom-8 right-1/4 w-40 h-20 bg-[#c5c9e8] dark:bg-[#2e3154]"
      />
    </div>
  )
}
