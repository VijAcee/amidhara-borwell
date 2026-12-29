import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function SplashScreen({ onComplete }) {
  const [isExiting, setIsExiting] = useState(false)
  const [heroReady, setHeroReady] = useState(false)
  const [videoDone, setVideoDone] = useState(false)

  useEffect(() => {
    document.body.style.overflow = 'hidden'

    const heroImg = new Image()
    heroImg.src = '/images/hero-poster.webp'
    const markHeroReady = () => setHeroReady(true)
    if (heroImg.decode) {
      heroImg.decode().then(markHeroReady).catch(markHeroReady)
    } else {
      heroImg.onload = markHeroReady
      heroImg.onerror = markHeroReady
    }

    const heroFallback = setTimeout(markHeroReady, 2800)
    const fallbackTimer = setTimeout(() => {
      setVideoDone(true)
    }, 5000)

    return () => {
      clearTimeout(heroFallback)
      clearTimeout(fallbackTimer)
      document.documentElement.classList.remove('splash-pending')
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    if (videoDone && heroReady) {
      setIsExiting(true)
    }
  }, [videoDone, heroReady])

  const handleFinish = () => {
    setVideoDone(true)
  }

  const handleExitComplete = () => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('amidhara_splash_seen', 'true')
    }
    document.body.style.overflow = ''
    if (onComplete) onComplete()
  }

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isExiting ? 0 : 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      onAnimationComplete={() => {
        if (isExiting) handleExitComplete()
      }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#EBECEF] overflow-hidden border-0 outline-none shadow-none ring-0"
    >
      <div className="overflow-hidden border-0 outline-none shadow-none ring-0">
        <video
          src="/videos/splash-intro.mp4?v=2"
          autoPlay
          muted
          playsInline
          preload="auto"
          onPlaying={() => document.documentElement.classList.remove('splash-pending')}
          onEnded={handleFinish}
          onError={(e) => console.error('Splash video failed to load:', e)}
          className="h-full max-h-[100dvh] w-auto max-w-full object-contain scale-[1.02] border-0 outline-none shadow-none ring-0"
        >
          <track kind="captions" src="/captions/empty.vtt" srcLang="en" label="English" />
        </video>
      </div>
    </motion.div>
  )
}
