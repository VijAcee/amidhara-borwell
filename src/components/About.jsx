import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaCompass, FaShieldAlt, FaRupeeSign, FaTruckMonster } from 'react-icons/fa'

const CHECKLIST_ITEMS = [
  'Experienced and certified professionals',
  'Modern equipment and technology',
  'Transparent pricing with no hidden costs',
  '24/7 customer support and emergency services',
  '100% customer satisfaction guarantee',
]

const WHY_CARDS = [
  {
    icon: FaCompass,
    title: 'Accurate Water Survey',
    desc: 'Geophysical resistivity checks to pinpoint the strongest underground water source before drilling.',
  },
  {
    icon: FaShieldAlt,
    title: 'Quality Casing & Pipes',
    desc: 'Heavy-duty ISI-grade PVC & HDPE casing pipes that protect your borewell for decades.',
  },
  {
    icon: FaRupeeSign,
    title: 'Transparent Per-Foot Pricing',
    desc: 'Clear upfront estimates with zero hidden charges for residential, farm, and industrial sites.',
  },
  {
    icon: FaTruckMonster,
    title: 'Fast Modern Drilling Rigs',
    desc: 'High-capacity tractor-mounted DTH and rotary rigs that complete most bores in 3–7 days.',
  },
]

const FLEET_ITEMS = [
  {
    img: '/service1.jpeg',
    title: 'Tractor-Mounted Hydraulic Rig',
    caption: 'Compact, high-torque rig ideal for residential plots and narrow city lanes.',
  },
  {
    img: '/service2.png',
    title: 'Heavy-Duty Rotary & DTH Rig',
    caption: 'Deep-rock drilling power built for agricultural farms and industrial estates.',
  },
  {
    img: '/gallery1.jpg',
    title: 'Support & Flushing Unit',
    caption: 'High-pressure air compressor unit for bore cleaning, flushing, and yield testing.',
  },
]

const VADODARA_AREAS = [
  'Tarsali',
  'Waghodia Road',
  'Gotri',
  'Alkapuri',
  'Makarpura GIDC',
  'Manjalpur',
  'Savli',
  'Padra',
  'Por',
]

const About = () => {
  const navigate = useNavigate()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const goToContact = () => {
    navigate('/contact')
    window.scrollTo(0, 0)
  }

  return (
    <section id="about" className="bg-zinc-900/90">
      {/* 1. Top Hero Banner (Deep Royal-Blue Band) */}
      <div className="bg-[#0B2D6B] text-white pt-32 pb-14 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            About Amidhara Borewell
          </h1>
          <p className="text-white/80 max-w-2xl mt-3 text-base sm:text-lg">
            Reliable groundwater surveys, precision borewell drilling, and submersible pump solutions across Vadodara and Gujarat.
          </p>
        </div>
      </div>

      {/* 2. Overlapping Two-Photo Story Section (Clean White Band) */}
      <div className="max-w-6xl mx-auto py-20 px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Overlapping Two-Photo Collage */}
        <div className="lg:col-span-6">
          <img
            src="/images/faq-poster.webp"
            alt="Tractor-Mounted Hydraulic Rig"
            loading="eager"
            fetchPriority="high"
            className="rounded-2xl shadow-md object-cover aspect-[3/4] w-[58%]"
          />
          <img
            src="/gallery1.jpg"
            alt="Amidhara Borewell Yellow Drilling Rig"
            loading="lazy"
            className="border-4 border-white rounded-2xl shadow-xl object-cover aspect-[3/4] w-[58%] ml-auto -mt-36 sm:-mt-44 relative z-10"
          />
        </div>

        {/* Right Side: Story & Checklist */}
        <div className="lg:col-span-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0B2D6B] leading-tight">
            Expert Borewell Contractors With 18+ Years Experience
          </h2>

          <p className="text-zinc-300 mt-5 leading-relaxed">
            With years of experience in the industry, Amidhara Borewell has established itself as a leading provider of borewell services. We combine technical expertise with a commitment to quality and customer satisfaction.
          </p>
          <p className="text-zinc-300 mt-4 leading-relaxed">
            Our team of skilled professionals uses state-of-the-art equipment and follows industry best practices to deliver reliable and efficient water solutions for both residential and commercial clients.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-6">
            {CHECKLIST_ITEMS.map((item) => (
              <div key={item} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[11px] font-bold text-white">
                  ✓
                </span>
                <span className="text-sm font-medium text-zinc-200">{item}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B2D6B] text-xs font-extrabold text-white">
                AB
              </span>
              <span className="text-sm font-bold text-white">Amidhara Borewell</span>
            </div>

            <button
              type="button"
              onClick={goToContact}
              className="bg-[#0B2D6B] hover:bg-blue-800 text-white rounded-lg px-6 py-2.5 text-sm font-medium transition"
            >
              Contact Us →
            </button>
          </div>
        </div>
      </div>

      {/* 3. Clean 4-Column Stats Row (Borderless Minimalist Strip) */}
      <div className="max-w-6xl mx-auto pb-16 px-6 border-b border-zinc-800 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {[
          { value: '1,500+', label: 'Happy Customers' },
          { value: '100%', label: 'Water Success Rate' },
          { value: '4.9★', label: 'Google Rating' },
          { value: '24/7', label: 'Emergency Support' },
        ].map((stat) => (
          <div key={stat.label}>
            <div className="text-3xl sm:text-4xl font-extrabold text-[#0B2D6B]">{stat.value}</div>
            <div className="text-sm text-zinc-300 mt-1 font-medium">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* 4. "Why Choose Amidhara Borewell" Band (Soft Ice-Blue Background) */}
      <div className="bg-[#F0F6FF] py-20 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4">
            <h3 className="text-3xl font-bold text-[#0B2D6B]">
              Why Choose Amidhara Borewell
            </h3>
            <p className="text-zinc-300 text-sm sm:text-base mt-3 mb-6 leading-relaxed">
              Accurate groundwater surveys, ISI-grade casing, and honest per-foot pricing across Vadodara.
            </p>
            <button
              type="button"
              onClick={goToContact}
              className="bg-[#0B2D6B] hover:bg-blue-800 text-white rounded-lg px-6 py-3 text-sm font-semibold transition shadow-sm"
            >
              Get Free Quote
            </button>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {WHY_CARDS.map((card, idx) => {
              const Icon = card.icon
              return (
                <div
                  key={card.title}
                  className={`rounded-2xl p-6 transition-all ${idx === 0
                    ? 'bg-zinc-900/90 shadow-sm border border-blue-100'
                    : 'bg-zinc-900/90/70 hover:bg-zinc-900/90 hover:shadow-sm border border-transparent hover:border-blue-100'
                    }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-[#F0F6FF] text-[#1D4ED8] flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-white mb-1.5">{card.title}</h4>
                  <p className="text-sm text-zinc-300 leading-relaxed">{card.desc}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Subtle Link Strip */}
        <div className="max-w-4xl mx-auto mt-12 bg-blue-50/70 border border-blue-100 rounded-2xl py-4 px-6 text-center text-sm text-zinc-200">
          Explore our{' '}
          <button
            type="button"
            onClick={() => navigate('/#services')}
            className="text-[#1D4ED8] font-semibold underline hover:text-[#0B2D6B]"
          >
            Services
          </button>
          , view our{' '}
          <button
            type="button"
            onClick={() => navigate('/#gallery')}
            className="text-[#1D4ED8] font-semibold underline hover:text-[#0B2D6B]"
          >
            Gallery
          </button>
          , or{' '}
          <button
            type="button"
            onClick={goToContact}
            className="text-[#1D4ED8] font-semibold underline hover:text-[#0B2D6B]"
          >
            Contact Us Today
          </button>
          .
        </div>
      </div>

      {/* 5. "Our Machinery Fleet" 3-Column Showcase (White Band) */}
      <div className="max-w-6xl mx-auto py-20 px-6">
        <h3 className="text-3xl font-bold text-[#0B2D6B] text-center mb-10">
          Our Machinery Fleet
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FLEET_ITEMS.map((item) => (
            <div key={item.title} className="group flex flex-col">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-t-2xl bg-zinc-800">
                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="bg-zinc-900/90 p-5 rounded-b-2xl shadow-sm border border-zinc-800 text-center flex-1">
                <h4 className="text-base font-bold text-white">{item.title}</h4>
                <p className="text-sm text-zinc-300 mt-1">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>

        {/* 6. Bottom CTA */}

      </div>
    </section>
  )
}

export default About
