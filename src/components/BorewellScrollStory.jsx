import React, { useEffect, useRef } from 'react'

const FRAME_COUNT = 240

function getFramePath(index) {
  const num = String(index + 1).padStart(4, '0')
  return `/frames/frame_${num}.jpg`
}

const EQUIPMENT_FEATURES = [
  'Modern tractor-mounted drilling rigs',
  'High-capacity drilling equipment',
  'Precision drilling technology',
  'Mobile and versatile operation',
  'Efficient and time-saving operations',
]

export default function BorewellScrollStory() {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const heroGroupRef = useRef(null)
  const equipHeaderRef = useRef(null)
  const equipItemsRef = useRef([])

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const ctx2d = canvas.getContext('2d')
    const images = new Array(FRAME_COUNT)
    const state = { frame: 0 }
    const logoImg = new Image()
    logoImg.src = '/images/amidhara-logo-cutout.webp'
    let gsapCtx
    let scrollTriggerMod
    let resizeTimer
    let bodyObserver

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      renderFrame(Math.round(state.frame))
    }

    const renderFrame = (index) => {
      let img = images[index]
      if (!img || !img.complete || img.naturalWidth === 0) {
        img = null
        for (let d = 1; d < FRAME_COUNT; d++) {
          const prev = images[index - d]
          if (prev && prev.complete && prev.naturalWidth > 0) {
            img = prev
            break
          }
          const next = images[index + d]
          if (next && next.complete && next.naturalWidth > 0) {
            img = next
            break
          }
        }
      }
      if (!img || !img.complete || img.naturalWidth === 0 || !ctx2d) return

      const cw = canvas.width
      const ch = canvas.height
      const iw = img.naturalWidth
      const ih = img.naturalHeight

      // Cover-fit math
      const scale = Math.max(cw / iw, ch / ih)
      const drawW = iw * scale
      const drawH = ih * scale
      const dx = (cw - drawW) / 2
      const dy = (ch - drawH) / 2

      ctx2d.clearRect(0, 0, cw, ch)
      ctx2d.drawImage(img, dx, dy, drawW, drawH)

      // Draw Amidhara logo locked to the exact watermark coordinates in the frame
      if (logoImg.complete && logoImg.naturalWidth > 0) {
        const badgeRadius = Math.max(34, drawW * 0.038)
        const cx = dx + drawW * 0.908
        const cy = dy + drawH * 0.865

        ctx2d.save()
        ctx2d.beginPath()
        ctx2d.arc(cx, cy, badgeRadius, 0, Math.PI * 2)
        ctx2d.fillStyle = 'rgba(255, 255, 255, 0.96)'
        ctx2d.fill()
        ctx2d.lineWidth = 2
        ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.6)'
        ctx2d.stroke()
        ctx2d.clip()

        const pad = badgeRadius * 0.22
        const size = (badgeRadius - pad) * 2
        ctx2d.drawImage(logoImg, cx - size / 2, cy - size / 2, size, size)
        ctx2d.restore()
      }
    }

    // Defer frame loading until the user scrolls so initial mobile LCP is instant
    let cancelled = false

    // Load even frames first in paced batches (6 frames / 120ms) so fresh laptops don't choke,
    // then fill in odd frames for full smoothness.
    const loadPass = (indices, pos) => {
      if (cancelled || pos >= indices.length) return false
      const end = Math.min(indices.length, pos + 6)
      for (let k = pos; k < end; k++) {
        const idx = indices[k]
        const img = new Image()
        img.src = getFramePath(idx)
        img.onload = () => {
          if (!cancelled && Math.round(state.frame) === idx) {
            renderFrame(idx)
          }
        }
        img.decode().catch(() => {})
        images[idx] = img
      }
      setTimeout(() => {
        if (!loadPass(indices, end) && indices[0] === 0) {
          const oddIndices = []
          for (let i = 1; i < FRAME_COUNT; i += 2) oddIndices.push(i)
          loadPass(oddIndices, 0)
        }
      }, 120)
      return true
    }
    let startedPreload = false
    const startPreload = () => {
      if (startedPreload || cancelled) return
      startedPreload = true
      const evenIndices = []
      for (let i = 0; i < FRAME_COUNT; i += 2) evenIndices.push(i)
      loadPass(evenIndices, 0)
    }
    window.addEventListener('scroll', startPreload, { once: true, passive: true })

    resizeCanvas()
    window.addEventListener('resize', resizeCanvas)

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([gsapMod, stMod]) => {
      if (cancelled) return
      const gsap = gsapMod.default
      const { ScrollTrigger } = stMod
      scrollTriggerMod = ScrollTrigger
      gsap.registerPlugin(ScrollTrigger)
      ScrollTrigger.config({ ignoreMobileResize: true })

      gsapCtx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            start: 'top top',
            end: '+=3500',
            scrub: 0.5,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
          },
        })

        // Scrub 240 frames across the full timeline (duration: 10)
        let rafPending = false
        tl.to(
          state,
          {
            frame: FRAME_COUNT - 1,
            snap: 'frame',
            ease: 'none',
            duration: 10,
            onUpdate: () => {
              if (rafPending) return
              rafPending = true
              requestAnimationFrame(() => {
                rafPending = false
                renderFrame(Math.round(state.frame))
              })
            },
          },
          0
        )

        // Fade out Hero content at 35% - 45%
        if (heroGroupRef.current) {
          tl.to(
            heroGroupRef.current,
          {
            opacity: 0,
            x: -40,
            duration: 1,
            ease: 'power2.inOut',
          },
          3.5
        )

        // Slide in "Our Advanced Equipment" header from the right (36% - 44%)
        tl.fromTo(
          equipHeaderRef.current,
          { opacity: 0, x: 100 },
          { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' },
          3.6
        )

        // Slide in each Equipment Feature from the right one-by-one (40% - 64%)
        tl.fromTo(
          equipItemsRef.current,
          { opacity: 0, x: 120 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            stagger: 0.45,
            ease: 'power3.out',
          },
          4.0
        )
        }
      }, container)

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          if (!cancelled) ScrollTrigger.refresh()
        })
      }

      if (typeof ResizeObserver !== 'undefined') {
        bodyObserver = new ResizeObserver(() => {
          clearTimeout(resizeTimer)
          resizeTimer = setTimeout(() => {
            if (!cancelled) ScrollTrigger.refresh()
          }, 150)
        })
        bodyObserver.observe(document.body)
      }
    })

    return () => {
      cancelled = true
      clearTimeout(resizeTimer)
      if (bodyObserver) bodyObserver.disconnect()
      window.removeEventListener('scroll', startPreload)
      window.removeEventListener('resize', resizeCanvas)
      if (gsapCtx) gsapCtx.revert()
      if (scrollTriggerMod) scrollTriggerMod.getAll().forEach((t) => t.kill())
      document.body.style.overflow = ''
    }
  }, [])

  const scrollToContact = () => {
    const el = document.getElementById('contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToServices = () => {
    const el = document.getElementById('services')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div id="home">
      <section
        ref={containerRef}
        className="relative h-screen w-full overflow-hidden bg-slate-950"
      >
      <div className="absolute inset-0 overflow-hidden w-full h-[100svh]">
        <img
          src="/images/hero-poster.webp"
          alt="Amidhara Borewell drilling rig in Vadodara"
          loading="eager"
          className="absolute inset-0 block h-full w-full object-cover object-center scale-[1.35] md:scale-100"
        />
        <canvas
          ref={canvasRef}
          style={{ transform: 'translate3d(0,0,0)', willChange: 'transform' }}
          className="absolute inset-0 block h-full w-full object-cover object-center scale-[1.35] md:scale-100"
        />
      </div>

      {/* Original Hero Content (0% - 40% scroll) */}
      <div className="container relative z-10 mx-auto flex h-full items-center px-4 sm:px-6">
        <div ref={heroGroupRef} className="max-w-3xl">
          <h1 className="mb-4 text-4xl font-bold leading-tight tracking-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)] sm:text-5xl lg:text-6xl">
            Borewell Drilling
            <br />
            in <span className="text-blue-700">Vadodara</span>
          </h1>

          <p className="mb-8 max-w-md text-base font-medium leading-relaxed text-white/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)] sm:text-lg">
            Expert drilling, casing &amp; pump installation.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <button
              onClick={scrollToContact}
              className="min-h-[52px] rounded-2xl bg-blue-600 px-8 py-4 text-lg font-bold text-white shadow-xl shadow-blue-600/30 transition hover:bg-blue-700"
            >
              Get Free Quote
            </button>
            <button
              onClick={scrollToServices}
              className="min-h-[52px] rounded-2xl border border-white/30 bg-white/10 px-8 py-4 text-lg font-bold text-white backdrop-blur-md transition hover:bg-white/20"
            >
              Our Services
            </button>
          </div>
        </div>
      </div>

      {/* Our Advanced Equipment (slides in from right one-by-one on scroll) */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-end px-4 sm:px-8 lg:px-16">
        <div className="w-full max-w-xl">
          <div ref={equipHeaderRef} className="opacity-0 mb-4 sm:mb-6">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white drop-shadow-md">
              Our Advanced Equipment
            </h2>
            <p className="mt-1.5 sm:mt-2 text-xs sm:text-base text-slate-200 font-medium">
              State-of-the-art drilling equipment powered by modern tractors for efficient and reliable service
            </p>
          </div>

          <ul className="space-y-3">
            {EQUIPMENT_FEATURES.map((feature, idx) => (
              <li
                key={feature}
                ref={(el) => {
                  equipItemsRef.current[idx] = el
                }}
                className="opacity-0 flex items-center gap-3 text-sm sm:text-base font-semibold text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white shadow-md">
                  ✓
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      </section>
    </div>
  )
}
