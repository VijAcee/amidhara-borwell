import React, { useState, useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import AOS from "aos";
import "aos/dist/aos.css";
import gallery1 from "/gallery1.jpg";
import galleryvideo1 from "/galleryvideo1.mp4";
import gallery2 from "/gallery2.jpg";
import gallery3 from "/gallery3.jpg";
import galleryvideo2 from "/galleryvideo2.mp4";
import gallery4 from "/gallery4.jpg";
import galleryvideo3 from "/galleryvideo3.mp4";
import gallery5 from "/gallery5.jpg";
import galleryvideo4 from "/galleryvideo4.mp4";
import galleryvideoscreenshot1 from "/galleryvideoscreenshot1.webp";
import galleryvideoscreenshot2 from "/galleryvideoscreenshot2.webp";
import galleryvideoscreenshot3 from "/galleryvideoscreenshot3.webp";
import galleryvideoscreenshot4 from "/galleryvideoscreenshot4.webp";
import { Canvas, useFrame } from '@react-three/fiber'
import { Suspense } from 'react'
import { OrbitControls, Environment, PerspectiveCamera, Sphere, MeshDistortMaterial } from '@react-three/drei'
import WaterEffects from './WaterEffects';
// import PhotoVideoGallery from './PhotoVideoGallery'
// import * as THREE from 'three'

// Simplified 3D elements for animation
const AnimatedDroplet = ({ position, scale }) => {
  const meshRef = useRef()

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.01
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime) * 0.2
    }
  })

  return (
    <group ref={meshRef} position={position} scale={scale}>
      <Sphere args={[0.3, 32, 32]}>
        <MeshDistortMaterial
          color="#3b82f6"
          transparent
          opacity={0.8}
          roughness={0.1}
          metalness={0.8}
          distort={0.3}
          speed={2}
        />
      </Sphere>
    </group>
  )
}

const AnimatedPump = ({ position, scale }) => {
  const meshRef = useRef()

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005
    }
  })

  return (
    <group ref={meshRef} position={position} scale={scale}>
      <mesh castShadow>
        <cylinderGeometry args={[0.6, 0.6, 1.5, 32]} />
        <meshStandardMaterial color="#2563eb" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0, 0.75, 0]} castShadow>
        <cylinderGeometry args={[0.5, 0.5, 0.4, 32]} />
        <meshStandardMaterial color="#3b82f6" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  )
}

const AnimatedTractor = ({ position, scale }) => {
  const meshRef = useRef()

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005
    }
  })

  return (
    <group ref={meshRef} position={position} scale={scale}>
      <mesh castShadow>
        <boxGeometry args={[2, 0.8, 1.2]} />
        <meshStandardMaterial color="#2563eb" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0.6, 0.3, 0]} castShadow>
        <boxGeometry args={[1.2, 0.6, 1]} />
        <meshStandardMaterial color="#1e40af" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  )
}

const Animated3DScene = ({ onAnimationComplete }) => {
  const groupRef = useRef()
  const [scale, setScale] = useState(0.1)
  const [position, setPosition] = useState([0, 0, 10])

  useEffect(() => {
    // Animate coming to user's face
    const duration = 2000 // 2 seconds
    const startTime = Date.now()
    const startScale = 0.1
    const endScale = 1.5
    const startZ = 10
    const endZ = 2

    let animationFrame

    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)

      // Easing function for smooth animation
      const easeOutCubic = 1 - Math.pow(1 - progress, 3)

      setScale(startScale + (endScale - startScale) * easeOutCubic)
      setPosition([0, 0, startZ - (startZ - endZ) * easeOutCubic])

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      } else {
        // Hold for a moment, then scale back
        setTimeout(() => {
          const scaleBackStart = Date.now()
          const scaleBackDuration = 1000

          const scaleBackAnimate = () => {
            const elapsed = Date.now() - scaleBackStart
            const progress = Math.min(elapsed / scaleBackDuration, 1)
            const easeInCubic = progress * progress * progress

            setScale(endScale - (endScale - 1) * easeInCubic)
            setPosition([0, 0, endZ + (3 - endZ) * easeInCubic])

            if (progress < 1) {
              animationFrame = requestAnimationFrame(scaleBackAnimate)
            } else {
              onAnimationComplete()
            }
          }
          scaleBackAnimate()
        }, 1000)
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame)
      }
    }
  }, [onAnimationComplete])



  return (
    <group ref={groupRef} position={position} scale={scale}>
      <AnimatedDroplet position={[-1.5, 1, 0]} scale={1} />
      <AnimatedDroplet position={[1.5, 1, 0]} scale={1} />
      <AnimatedDroplet position={[0, 2, 0]} scale={0.8} />
      <AnimatedPump position={[-1, -0.5, 0]} scale={1} />
      <AnimatedTractor position={[1, -0.5, 0]} scale={1} />
    </group>
  )
}

// pratixa's gallery

const mediaData = [
  {
    id: 1,
    type: "photo",
    src: gallery1,
    // title: "High-Depth Drilling",
    // desc: "Industrial borewell execution at GIDC."
  },
  {
    id: 2,
    type: "video",
    thumbnail: galleryvideoscreenshot1,
    videoSrc: galleryvideo1,
    // title: "Live Drilling Process",
    // desc: "Watch our advanced rig in action."
  },
  {
    id: 3,
    type: "photo",
    src: gallery2,
    // title: "Pump Installation",
    // desc: "Installing heavy-duty submersible pumps."
  },
  {
    id: 4,
    type: "photo",
    src: gallery3,
    // title: "Water Recharge",
    // desc: "Rainwater harvesting system setup."
  },
  {
    id: 5,
    type: "video",
    thumbnail: galleryvideoscreenshot2,
    videoSrc: galleryvideo2,
    // title: "Machinery Setup",
    // desc: "Deploying our compressor unit."
  },
  {
    id: 6,
    type: "photo",
    src: gallery4,
    // title: "Soil Testing",
    // desc: "Analyzing ground layers for best water yield."
  },
  {
    id: 7,
    type: "video",
    thumbnail: galleryvideoscreenshot3,
    videoSrc: galleryvideo3,
    // title: "Machinery Setup",
    // desc: "Deploying our compressor unit."
  },
  {
    id: 8,
    type: "photo",
    src: gallery5,
    // title: "Soil Testing",
    // desc: "Analyzing ground layers for best water yield."
  },
  {
    id: 9,
    type: "video",
    thumbnail: galleryvideoscreenshot4,
    videoSrc: galleryvideo4,
    // title: "Machinery Setup",
    // desc: "Deploying our compressor unit."
  },

];

const Gallery = () => {
  // from pratixa's gallery

  const [filter, setFilter] = useState("all");
  const [activeLightbox, setActiveLightbox] = useState(null);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  // Filter logic
  const filteredItems = mediaData.filter((item) =>
    filter === "all" ? true : item.type === filter
  );

  // Open Lightbox
  const openLightbox = (item) => {
    setActiveLightbox(item);
    document.body.style.overflow = "hidden"; // Prevent background scrolling
  };

  // Close Lightbox
  const closeLightbox = () => {
    setActiveLightbox(null);
    document.body.style.overflow = "auto";
  };

  const [show3DAnimation, setShow3DAnimation] = useState(false)
  const [showGallery, setShowGallery] = useState(true)

  const handleAnimationComplete = () => {
    setShow3DAnimation(false)
    setTimeout(() => {
      setShowGallery(true)
    }, 500)
  }



  useEffect(() => {
    AOS.init({ duration: 800, once: true, disable: 'mobile' });
  }, []);

  return (
    <section id="gallery" className="min-h-screen bg-gradient-to-br from-blue-50 to-white relative overflow-hidden">
      <WaterEffects variant="waves" />
      <div className="water-bubbles">
        <div className="water-bubble"></div>
        <div className="water-bubble"></div>
        <div className="water-bubble"></div>
      </div>
      {/* 3D Animation Section (Desktop viewports only for fast mobile performance) */}
      {show3DAnimation && (
        <div className="hidden md:flex fixed inset-0 z-50 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 items-center justify-center">
          <div className="w-full h-full">
            <Canvas
              shadows
              gl={{ antialias: true, alpha: true }}
              camera={{ position: [0, 2, 10], fov: 50 }}
              style={{ background: 'transparent' }}
            >
              <PerspectiveCamera makeDefault position={[0, 2, 10]} fov={50} />
              <ambientLight intensity={0.7} />
              <directionalLight position={[5, 5, 5]} intensity={1.2} castShadow />
              <pointLight position={[-5, 5, -5]} intensity={0.6} color="#3b82f6" />
              <pointLight position={[0, 5, 0]} intensity={0.5} color="#fbbf24" />

              <Suspense fallback={null}>
                <Animated3DScene onAnimationComplete={handleAnimationComplete} />
              </Suspense>

              <OrbitControls
                enableZoom={false}
                enablePan={false}
                autoRotate
                autoRotateSpeed={0.5}
              />
              <Environment preset="sunset" />
            </Canvas>

            {/* Loading Text */}
            <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 text-center z-10">
              <p className="text-white text-xl md:text-2xl font-semibold animate-pulse">
                Experience Our 3D Showcase
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Gallery Content */}
      <div className="gallery-page">

        {/* Header Section */}
        <div className="gallery-header" data-aos="fade-down">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600 mb-2">Our Portfolio</p>
          <h2 className='text-5xl font-bold mb-4'>Work In Action</h2>
          <p>Explore our latest drilling projects, machinery, and successful water solutions.</p>
        </div>

        {/* Dual-Row Infinite Marquee Showcase */}
        <div className="relative w-full overflow-hidden py-6 space-y-5">
          {/* Soft Edge Fade Masks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-12 sm:w-24 bg-gradient-to-r from-[#F4F8FF] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-12 sm:w-24 bg-gradient-to-l from-[#F4F8FF] to-transparent"
          />

          {/* Row 1: Right to Left */}
          <div className="flex flex-nowrap gap-5 w-max animate-[marquee-left_32s_linear_infinite] hover:[animation-play-state:paused]">
            {(filter === "all" ? [...filteredItems.slice(0, 5), ...filteredItems.slice(0, 5)] : [...filteredItems, ...filteredItems]).map(
              (item, idx) => (
                <div
                  key={`row1-${item.id}-${idx}`}
                  onClick={() => openLightbox(item)}
                  className="w-[260px] sm:w-[300px] lg:w-[330px] aspect-[16/10] rounded-2xl overflow-hidden bg-zinc-900/90 border border-zinc-800/80 shadow-md shrink-0 relative group cursor-pointer"
                >
                  <img
                    src={item.type === "video" ? item.thumbnail : item.src}
                    alt={item.title || 'Amidhara Borewell drilling project'}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {item.type === "video" && (
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-950/15">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-900/90/90 text-blue-700 text-base shadow-lg backdrop-blur-sm">
                        ▶
                      </div>
                    </div>
                  )}
                </div>
              )
            )}
          </div>

          {/* Row 2: Left to Right (shown in ALL WORK) */}
          {filter === "all" && (
            <div className="flex flex-nowrap gap-5 w-max animate-[marquee-right_32s_linear_infinite] hover:[animation-play-state:paused]">
              {[...filteredItems.slice(5), ...filteredItems.slice(5)].map((item, idx) => (
                <div
                  key={`row2-${item.id}-${idx}`}
                  onClick={() => openLightbox(item)}
                  className="w-[260px] sm:w-[300px] lg:w-[330px] aspect-[16/10] rounded-2xl overflow-hidden bg-zinc-900/90 border border-zinc-800/80 shadow-md shrink-0 relative group cursor-pointer"
                >
                  <img
                    src={item.type === "video" ? item.thumbnail : item.src}
                    alt={item.title || 'Amidhara Borewell drilling project'}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {item.type === "video" && (
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-950/15">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-900/90/90 text-blue-700 text-base shadow-lg backdrop-blur-sm">
                        ▶
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <style>{`
          @keyframes marquee-left {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          @keyframes marquee-right {
            0% { transform: translateX(-50%); }
            100% { transform: translateX(0%); }
          }
        `}</style>

        {/* Lightbox Modal */}
        {activeLightbox &&
          createPortal(
            <div
              className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/95 p-3 sm:p-6 backdrop-blur-sm"
              onClick={closeLightbox}
            >
              <div
                className="relative flex max-h-[94vh] max-w-[94vw] flex-col items-center"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  className="absolute -top-3 -right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900/90 text-xl font-bold text-white shadow-lg transition hover:bg-zinc-800"
                  onClick={closeLightbox}
                  aria-label="Close gallery modal"
                >
                  &times;
                </button>

                {activeLightbox.type === 'video' ? (
                  <video
                    controls
                    autoPlay
                    playsInline
                    className="max-h-[84vh] max-w-[92vw] rounded-2xl bg-black object-contain shadow-2xl"
                  >
                    <source src={activeLightbox.videoSrc} type="video/mp4" />
                    <track kind="captions" src="/captions/empty.vtt" srcLang="en" label="English" />
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <img
                    src={activeLightbox.src}
                    alt={activeLightbox.title}
                    className="max-h-[84vh] max-w-[92vw] rounded-2xl object-contain shadow-2xl"
                  />
                )}

                {(activeLightbox.title || activeLightbox.desc) && (
                  <div className="mt-3 text-center text-white">
                    {activeLightbox.title && (
                      <h3 className="text-base font-bold sm:text-lg">{activeLightbox.title}</h3>
                    )}
                    {activeLightbox.desc && (
                      <p className="text-xs text-slate-300 sm:text-sm">{activeLightbox.desc}</p>
                    )}
                  </div>
                )}
              </div>
            </div>,
            document.body
          )}
      </div>
    </section>
  )
}

export default Gallery

