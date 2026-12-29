import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaTools, FaWrench, FaCog, FaTint, FaTachometerAlt, FaPhoneAlt } from 'react-icons/fa';
import WaterEffects from './WaterEffects';
import service1 from "/service1.jpeg";
import service2 from "/service2.png";
import service3 from "/service3.webp";
import service4 from "/service4.jpg";
import service5 from "/service5.jpg";
import service6 from "/service6.jpeg";

const HEADING_TEXT = 'Best Borewell Drilling & Pump Installation Services in Vadodara';

function IlluminatedWord({ word, wordStartIndex, totalChars, scrollYProgress }) {
  return (
    <span className="inline-block whitespace-nowrap mr-[0.26em]">
      {word.split('').map((char, idx) => {
        const charIndex = wordStartIndex + idx;
        const start = (charIndex / totalChars) * 0.72;
        const end = Math.min(1, start + 0.12);
        return (
          <IlluminatedChar
            key={idx}
            char={char}
            start={start}
            end={end}
            scrollYProgress={scrollYProgress}
          />
        );
      })}
    </span>
  );
}

function IlluminatedChar({ char, start, end, scrollYProgress }) {
  const opacity = useTransform(scrollYProgress, [start, end], [0.18, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block text-slate-900">
      {char}
    </motion.span>
  );
}

const Services = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const headerRef = useRef(null);
  const serviceIcons = [FaTools, FaWrench, FaCog, FaTint, FaTachometerAlt, FaPhoneAlt];
  const { scrollYProgress } = useScroll({
    target: headerRef,
    offset: ['start 85%', 'start 45%'],
  });
  const paragraphOpacity = useTransform(scrollYProgress, [0.68, 0.92], [0, 1]);
  const paragraphY = useTransform(scrollYProgress, [0.68, 0.92], [20, 0]);

  const words = HEADING_TEXT.split(' ');
  const totalChars = HEADING_TEXT.replace(/\s+/g, '').length;
  let runningIndex = 0;
  const services = [
    {
      title: "Borewell Drilling",
      image: service1,
      description: "Professional borewell drilling services in Vadodara using advanced hydraulic tractor-mounted rigs. We provide accurate and fast drilling for residential, industrial and agricultural water needs with expert groundwater guidance."
    },
    {
      title: "Borewell Installation",
      image: service2,
      description: "Complete borewell installation services in Vadodara including submersible pump fitting, HDPE or PVC pipe setup, cable wiring and water connection with guaranteed performance and long-term reliability."
    },
    {
      title: "Maintenance & Repair",
      image: service3,
      description: "Expert borewell repair and maintenance services in Vadodara to fix low water flow, pump failure, pipe blockage and motor issues. Quick on-site diagnosis and same-day service available."
    },
    {
      title: "Water Testing",
      image: service4,
      description: "Professional water testing services in Vadodara to check drinking water quality, TDS levels, pH, impurities and suitability for domestic or industrial usage. Ensure safe and healthy water supply."
    },
    {
      title: "Pump Services",
      image: service5,
      description: "Specialized submersible pump installation, repair and replacement services in Vadodara for all brands and capacities. We handle wiring, control panels, starters and automatic water flow systems."
    },
    {
      title: "Emergency Services",
      image: service6,
      description: "24/7 emergency borewell and pump repair service across Vadodara. Immediate response for breakdowns, stuck motor issues, blocked pipes or sudden water loss — available day and night."
    }
  ];

  const equipmentFeatures = [
    "Modern tractor-mounted drilling rigs",
    "High-capacity drilling equipment",
    "Precision drilling technology",
    "Mobile and versatile operation",
    "Efficient and time-saving operations"
  ];

  return (
    <section id="services" className="py-20 bg-white relative overflow-hidden water-surface">

      {/* Water Effects */}
      <WaterEffects variant="waves" />

      <div className="container mx-auto px-4 relative z-10">
        <div ref={headerRef} className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            {words.map((word, wIdx) => {
              const startIdx = runningIndex;
              runningIndex += word.length;
              return (
                <IlluminatedWord
                  key={wIdx}
                  word={word}
                  wordStartIndex={startIdx}
                  totalChars={totalChars}
                  scrollYProgress={scrollYProgress}
                />
              );
            })}
          </h2>
          <motion.p
            style={{ opacity: paragraphOpacity, y: paragraphY }}
            className="text-gray-700 text-lg leading-relaxed max-w-3xl mx-auto mb-6"
          >
            Amidhara Borewell is one of the leading borewell drilling contractors in Vadodara, Gujarat providing professional borewell drilling, pump installation, borewell maintenance, water testing and 24/7 emergency borewell services. With modern hydraulic tractor-mounted drilling equipment, we deliver fast and reliable solutions for residential, industrial and agricultural water needs.
          </motion.p>
        </div>

      {/* Desktop Layout: Horizontal Expanding Pill Accordion */}
      <div className="hidden lg:flex max-w-7xl mx-auto gap-3 h-[440px] items-stretch mb-20">
        {services.map((service, index) => {
          const isActive = activeIndex === index;
          const Icon = serviceIcons[index] || FaTools;

          if (isActive) {
            return (
              <div
                key={index}
                className="flex-1 rounded-[32px] bg-white border border-blue-100 shadow-xl p-8 grid grid-cols-12 gap-6 items-center overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                <div className="col-span-6 flex flex-col justify-between h-full">
                  <div>
                    <span className="inline-block rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-extrabold text-blue-700 mb-3">
                      0{index + 1}
                    </span>
                    <h3 className="text-2xl font-bold text-slate-900">
                      {service.title}
                    </h3>
                    <p className="text-slate-600 text-[15px] leading-relaxed my-4">
                      {service.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const el = document.getElementById('contact');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="rounded-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 text-sm font-semibold inline-flex items-center gap-2 w-fit shadow-md transition-colors"
                    aria-label={`Book ${service.title} service in Vadodara`}
                  >
                    <span>Book Service</span>
                    <span>→</span>
                  </button>
                </div>

                <div className="col-span-6 h-full">
                  <div className="w-full h-full max-h-[370px] rounded-2xl overflow-hidden shadow-md bg-slate-100">
                    <img
                      src={service.image}
                      alt={`${service.title} in Vadodara`}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      width="640"
                      height="370"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            );
          }

          return (
            <button
              key={index}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="w-[72px] shrink-0 rounded-[36px] bg-white/90 hover:bg-blue-50 border border-slate-200/80 shadow-sm cursor-pointer flex flex-col items-center justify-between py-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              aria-label={`Expand ${service.title}`}
            >
              <span className="text-xs font-extrabold text-blue-700">
                0{index + 1}
              </span>
              <span className="[writing-mode:vertical-rl] rotate-180 text-sm font-semibold text-slate-700 whitespace-nowrap">
                {service.title}
              </span>
              <Icon className="h-4 w-4 text-blue-700" />
            </button>
          );
        })}
      </div>

      {/* Mobile & Tablet Layout: Vertical Pill Accordion */}
      <div className="flex flex-col gap-3 lg:hidden max-w-2xl mx-auto mb-16">
        {services.map((service, index) => {
          const isOpen = activeIndex === index;
          const Icon = serviceIcons[index] || FaTools;

          return (
            <div
              key={index}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                isOpen
                  ? 'bg-white border-blue-200 shadow-lg'
                  : 'bg-white/90 border-slate-200/80 shadow-sm'
              }`}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(isOpen ? null : index)}
                className="w-full flex items-center justify-between px-5 py-4 text-left"
              >
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-blue-50 border border-blue-200 px-2.5 py-0.5 text-xs font-extrabold text-blue-700">
                    0{index + 1}
                  </span>
                  <span className="text-base font-bold text-slate-900">
                    {service.title}
                  </span>
                </div>
                <Icon className="h-4 w-4 text-blue-700 shrink-0" />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 space-y-4">
                  <div className="h-48 w-full rounded-xl overflow-hidden shadow-sm bg-slate-100">
                    <img
                      src={service.image}
                      alt={`${service.title} in Vadodara`}
                      loading={index === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      width="640"
                      height="370"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      const el = document.getElementById('contact');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="rounded-full bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 text-sm font-semibold inline-flex items-center gap-2 shadow-md transition-colors"
                    aria-label={`Book ${service.title} service in Vadodara`}
                  >
                    <span>Book Service</span>
                    <span>→</span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

        {/* Section Navigation Footer Text */}
        <div className="text-center text-gray-600 max-w-3xl mx-auto">
          <p className="text-base">
            Want to see our real work results? View our successful projects in the{' '}
            <button 
              onClick={() => {
                const el = document.getElementById('gallery');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-blue-600 font-semibold underline hover:text-blue-800"
            >
              Gallery
            </button>
            . Need expert guidance? Visit our{' '}
            <button 
              onClick={() => {
                const el = document.getElementById('faq');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-blue-600 font-semibold underline hover:text-blue-800"
            >
              FAQ section
            </button>{' '}
            or{' '}
            <button 
              onClick={() => {
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-blue-600 font-semibold underline hover:text-blue-800"
            >
              Contact Us
            </button>.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Services;

