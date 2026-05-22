'use client'

import { motion } from 'framer-motion'
import {
  CreditCard,
  BookOpen,
  CheckSquare,
  FileText,
} from 'lucide-react'
import { FloatingCard, PortalCard } from './FloatingCard'
import BlobShapes from './BlobShapes'
import DarkModeToggle from './DarkModeToggle'

// Stagger container for the heading text
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#eef0f7] dark:bg-[#0f1117] transition-colors duration-300">
      <BlobShapes />

      {/* ── Navbar ───────────────────────────────────────────── */}
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-20 flex items-center justify-between px-8 md:px-16 pt-8"
      >
        <div className="flex items-center gap-2">
          {/* Logo mark */}
          <div className="w-8 h-8 rounded-lg bg-[#3b5bff] flex items-center justify-center">
            <BookOpen size={16} className="text-white" />
          </div>
          <span className="font-extrabold text-lg text-[#2a2d4a] dark:text-white tracking-tight">
            LegalOS
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#555980] dark:text-slate-400">
          <a href="#" className="hover:text-[#2a2d4a] dark:hover:text-white transition-colors">Product</a>
          <a href="#" className="hover:text-[#2a2d4a] dark:hover:text-white transition-colors">Pricing</a>
          <a href="#" className="hover:text-[#2a2d4a] dark:hover:text-white transition-colors">Resources</a>
        </div>

        <div className="flex items-center gap-3">
          <DarkModeToggle />
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="hidden md:flex items-center gap-2 bg-[#3b5bff] text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-[0_4px_20px_rgba(59,91,255,0.4)] hover:shadow-[0_6px_28px_rgba(59,91,255,0.55)] transition-shadow"
          >
            Get started free
          </motion.button>
        </div>
      </motion.nav>

      {/* ── Main content ─────────────────────────────────────── */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center min-h-[calc(100vh-88px)] px-8 md:px-16 gap-12 lg:gap-0">

        {/* ── LEFT: Text side ──────────────────────────────── */}
        <div className="flex-1 max-w-xl pt-8 lg:pt-0">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {/* Badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase
                text-[#3b5bff] bg-[#3b5bff]/10 dark:bg-[#3b5bff]/20 px-4 py-1.5 rounded-full">
                ✦ Legal Practice Platform
              </span>
            </motion.div>

            {/* H1 */}
            <motion.div variants={itemVariants}>
              <h1 className="text-[2.9rem] md:text-[3.6rem] leading-[1.08] font-extrabold tracking-[-0.03em]
                text-[#2a2d4a] dark:text-white">
                A single platform to{' '}
                <span className="text-[#3b5bff]">manage</span>{' '}
                every part of your{' '}
                <span className="text-[#2a2d4a] dark:text-white font-black">legal work</span>
              </h1>
            </motion.div>

            {/* Subtext */}
            <motion.p
              variants={itemVariants}
              className="text-base md:text-lg text-[#6b7280] dark:text-slate-400 leading-relaxed max-w-sm"
            >
              Track matters, coordinate schedules, manage clients, centralize
              documents, and handle communication — all in one system.
            </motion.p>

            {/* CTA row */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 pt-2">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="bg-[#3b5bff] text-white font-semibold px-8 py-3.5 rounded-full
                  shadow-[0_6px_28px_rgba(59,91,255,0.42)] hover:shadow-[0_8px_36px_rgba(59,91,255,0.6)]
                  transition-shadow text-sm"
              >
                Start for free
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 text-[#2a2d4a] dark:text-white font-semibold text-sm
                  px-6 py-3.5 rounded-full border border-slate-300 dark:border-white/15
                  hover:border-slate-400 dark:hover:border-white/30 transition-colors bg-white/50 dark:bg-white/5"
              >
                <span className="w-6 h-6 rounded-full bg-[#3b5bff] flex items-center justify-center">
                  <span className="border-l-[5px] border-l-white border-y-[4px] border-y-transparent ml-0.5 block" />
                </span>
                Watch demo
              </motion.button>
            </motion.div>

            {/* Social proof */}
            <motion.div variants={itemVariants} className="flex items-center gap-3 pt-2">
              <div className="flex -space-x-2">
                {['#f87171','#60a5fa','#34d399','#a78bfa'].map((c, i) => (
                  <div key={i} className="w-7 h-7 rounded-full border-2 border-[#eef0f7] dark:border-[#0f1117]"
                    style={{ backgroundColor: c }} />
                ))}
              </div>
              <p className="text-xs text-[#6b7280] dark:text-slate-400 font-medium">
                Trusted by <span className="text-[#2a2d4a] dark:text-white font-bold">2,400+</span> legal teams
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* ── RIGHT: Floating pills ────────────────────────── */}
        <div className="flex-1 relative w-full lg:w-auto">
          {/*
            Container sized to frame the floating cards.
            On desktop it's a tall box; on mobile we simplify to a 2-column grid.
          */}

          {/* ── DESKTOP layout ── */}
          <div className="hidden lg:block relative h-[520px] w-full max-w-[560px] ml-auto">

            {/* Billing – top, tilted right */}
            <FloatingCard
              color="blue"
              rotation={-8}
              icon={CreditCard}
              label="Billing"
              delay={0.1}
              floatDuration={4.2}
              className="top-[48px] right-[20px] w-[260px]"
            />

            {/* Matters – middle-left, tilted left */}
            <FloatingCard
              color="orange"
              rotation={10}
              icon={BookOpen}
              label="Matters"
              delay={0.25}
              floatDuration={5}
              className="top-[180px] left-[10px] w-[240px]"
            />

            {/* Portal message card */}
            <PortalCard
              name="John Doe – Portal"
              message="Hey! Could you please review a document for me?"
              meta="MAT-2233 · 2 h ago"
              rotation={-3}
              delay={0.35}
              floatDuration={4.6}
              className="top-[200px] right-[10px] w-[280px]"
            />

            {/* Tasks – bottom-left */}
            <FloatingCard
              color="dark"
              rotation={4}
              icon={CheckSquare}
              label="Tasks"
              delay={0.45}
              floatDuration={5.4}
              className="bottom-[80px] left-[60px] w-[220px]"
            />

            {/* Documents – bottom-right */}
            <FloatingCard
              color="dark"
              rotation={-6}
              icon={FileText}
              label="Documents"
              delay={0.55}
              floatDuration={4.8}
              className="bottom-[50px] right-[0px] w-[250px]"
            />
          </div>

          {/* ── MOBILE layout: simplified grid ── */}
          <div className="lg:hidden grid grid-cols-2 gap-4 pb-12">
            {[
              { color: 'blue' as const, Icon: CreditCard, label: 'Billing', delay: 0.1 },
              { color: 'orange' as const, Icon: BookOpen, label: 'Matters', delay: 0.2 },
              { color: 'dark' as const, Icon: CheckSquare, label: 'Tasks', delay: 0.3 },
              { color: 'dark' as const, Icon: FileText, label: 'Documents', delay: 0.4 },
            ].map(({ color, Icon, label, delay }) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay }}
                className={`flex items-center gap-3 px-5 py-4 rounded-2xl
                  ${color === 'blue' ? 'bg-[#3b5bff] text-white' :
                    color === 'orange' ? 'bg-[#e07b2e] text-white' :
                    'bg-[#1e2035] text-white dark:bg-[#2e3154]'}
                  shadow-lg`}
              >
                <Icon size={20} />
                <span className="font-bold text-base">{label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Bottom gradient fade ──────────────────────────────── */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#eef0f7] dark:from-[#0f1117] to-transparent pointer-events-none" />
    </section>
  )
}
