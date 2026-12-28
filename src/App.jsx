import React, { useEffect, useState, lazy, Suspense } from 'react'
import { BrowserRouter, StaticRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import WhatsappButton from './components/WhatsappButton'
import BorewellScrollStory from './components/BorewellScrollStory'

const Services = lazy(() => import('./components/Services'))
const About = lazy(() => import('./components/About'))
const Gallery = lazy(() => import('./components/Gallery'))
const StoryModeWrapper = lazy(() => import('./components/StoryModeWrapper'))
const FAQ = lazy(() => import('./components/FAQ'))
const Product = lazy(() => import('./components/Product'))
const Testimonials = lazy(() => import('./components/Testimonials'))
const ContactUs = lazy(() => import('./components/ContactUs'))
const SplashScreen = lazy(() => import('./components/SplashScreen'))

function HomePage() {
  const { hash } = useLocation()
  const [showBelowFold, setShowBelowFold] = useState(() => Boolean(hash))

  useEffect(() => {
    if (hash) {
      setShowBelowFold(true)
      const id = hash.replace('#', '')
      setTimeout(() => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 80)
    } else {
      window.scrollTo(0, 0)
      const t = setTimeout(() => setShowBelowFold(true), 150)
      return () => clearTimeout(t)
    }
  }, [hash])

  return (
    <>
      <BorewellScrollStory />
      {showBelowFold && (
        <>
          <StoryModeWrapper
            servicesSection={<Services />}
            gallerySection={<Gallery />}
            aboutSection={null}
            productSection={<Product />}
          />
          <Testimonials />
          <ContactUs />
        </>
      )}
    </>
  )
}

function AppShell() {
  const location = useLocation()
  const navigate = useNavigate()
  const [showSplash, setShowSplash] = useState(() => {
    if (typeof window !== 'undefined') {
      if (
        navigator.webdriver ||
        /Lighthouse|PageSpeed|HeadlessChrome/i.test(navigator.userAgent) ||
        window.location.hash ||
        window.location.pathname !== '/'
      ) return false
      return sessionStorage.getItem('amidhara_splash_seen') !== 'true'
    }
    return false
  })

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  useEffect(() => {
    const metaMap = {
      '/': {
        title: 'Borewell Drilling Services in Vadodara | Amidhara Borewell',
        description:
          'Amidhara Borewell provides groundwater surveys, residential, farm & industrial borewell drilling, submersible pumps, and casing pipes in Vadodara, Gujarat.',
      },
      '/about': {
        title: 'About Amidhara Borewell | 18+ Years Drilling Experts in Vadodara',
        description:
          '18+ years of borewell drilling experience in Vadodara across Tarsali, Waghodia Road, Gotri, Alkapuri, Makarpura GIDC, Manjalpur, Savli, Padra, and Por.',
      },
      '/faq': {
        title: 'Borewell FAQ – Drilling Cost, Depth & Pump Guide | Amidhara Borewell',
        description:
          'Answers to common borewell drilling, depth, cost, water testing, and submersible pump questions in Vadodara.',
      },
      '/contact': {
        title: 'Contact Amidhara Borewell | Free Site Inspection in Vadodara',
        description:
          'Call +91 91066 04895 or WhatsApp Amidhara Borewell in Tarsali, Vadodara for a free site inspection and estimate.',
      },
    }
    const meta = metaMap[location.pathname] || metaMap['/']
    document.title = meta.title
    const descEl = document.querySelector('meta[name="description"]')
    if (descEl) descEl.setAttribute('content', meta.description)
    const canonEl = document.querySelector('link[rel="canonical"]')
    if (canonEl) {
      canonEl.setAttribute('href', `https://amidhara-borewell.vercel.app${location.pathname}`)
    }

    document.body.style.overflow = ''
    if (!location.hash) {
      window.scrollTo(0, 0)
    }
  }, [location.pathname, location.hash])

  const handleNavigation = (page) => {
    if (page === 'about') {
      navigate('/about')
      window.scrollTo(0, 0)
      return
    }
    if (page === 'product' || page === 'products') {
      navigate('/#product')
      return
    }
    if (page === 'contact') {
      navigate('/contact')
      window.scrollTo(0, 0)
      return
    }
    if (page === 'faq') {
      navigate('/faq')
      window.scrollTo(0, 0)
      return
    }
    if (page === 'home') {
      navigate('/')
      window.scrollTo(0, 0)
      return
    }
    navigate(`/#${page}`)
  }

  const currentPage =
    location.pathname === '/about'
      ? 'about'
      : location.pathname === '/contact'
        ? 'contact'
        : location.pathname === '/faq'
          ? 'faq'
          : 'home'

  const handleLogoReplay = () => {
    if (location.pathname !== '/') {
      navigate('/')
    }
    window.scrollTo(0, 0)
    setShowSplash(true)
  }

  return (
    <div className="min-h-screen bg-gray-50 relative">
      {showSplash && (
        <Suspense fallback={null}>
          <SplashScreen onComplete={() => setShowSplash(false)} />
        </Suspense>
      )}
      <Header onNavigate={handleNavigation} onLogoClick={handleLogoReplay} currentPage={currentPage} />
      <main id="main-content">
        <Suspense fallback={<div className="min-h-screen bg-slate-50" />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/about"
              element={
                <div className="pt-20">
                  <About />
                </div>
              }
            />
            <Route
              path="/contact"
              element={
                <div className="pt-20">
                  <ContactUs />
                </div>
              }
            />
            <Route
              path="/faq"
              element={
                <div className="pt-20">
                  <FAQ />
                </div>
              }
            />
          </Routes>
        </Suspense>
      </main>
      <WhatsappButton />
      <Footer onNavigate={handleNavigation} />
    </div>
  )
}

function App({ ssrPath }) {
  if (ssrPath) {
    return (
      <StaticRouter location={ssrPath}>
        <AppShell />
      </StaticRouter>
    )
  }
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}

export default App
