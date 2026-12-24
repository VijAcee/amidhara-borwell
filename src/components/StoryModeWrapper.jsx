import React, { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from 'framer-motion'

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1]

function StrataDivider({ label, side = 'left' }) {
  return (
    <div className="relative z-10 my-8 flex items-center justify-center lg:my-12">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-blue-300/70 to-transparent" />
      <motion.span
        initial={{ opacity: 0, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
        className={`absolute whitespace-nowrap rounded-full border border-blue-200 bg-white/95 px-3.5 py-1 text-[11px] font-bold tracking-widest text-blue-700 shadow-sm backdrop-blur-sm ${
          side === 'left' ? 'lg:left-6' : 'lg:right-6'
        }`}
      >
        {label}
      </motion.span>
    </div>
  )
}

function StoryCard({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
      className="w-full"
    >
      {children}
    </motion.div>
  )
}

export default function StoryModeWrapper({
  servicesSection,
  gallerySection,
  aboutSection,
  productSection,
}) {
  const containerRef = useRef(null)
  const [depthFeet, setDepthFeet] = useState(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 75%'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  })

  const shaftHeight = useTransform(smoothProgress, [0, 1], ['0%', '100%'])
  const depthValue = useTransform(smoothProgress, [0, 1], [0, 620])

  useMotionValueEvent(depthValue, 'change', (latest) => {
    setDepthFeet(Math.round(latest))
  })

  return (
    <div ref={containerRef} className="relative w-full overflow-x-clip">
      {/* Main Sections — Edge-to-Edge Full Width */}
      <div className="w-full">
        <StoryCard>{servicesSection}</StoryCard>
        <StoryCard>{gallerySection}</StoryCard>
        <StoryCard>{aboutSection}</StoryCard>
        <StoryCard>{productSection}</StoryCard>

      </div>
    </div>
  )
}
