import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronDown } from "react-icons/fa";
import WaterEffects from "./WaterEffects";

const faqsData = [
  {
    question: "What is the deepest borewell that can be drilled in Vadodara?",
    answer:
      "Using advanced rotary and DTH drilling machinery, we can drill borewells up to 1,500 feet deep depending on the soil structure and groundwater level in your area.",
  },
  {
    question: "Which borewell drilling techniques do you use?",
    answer:
      "We use modern Rotary and DTH (Down-The-Hole) drilling technology, which ensures faster drilling and greater precision for residential, commercial, and agricultural projects.",
  },
  {
    question: "How long does a borewell installation take in Vadodara?",
    answer:
      "Most borewell drilling and installation projects take around 3–7 days depending on depth and soil conditions.",
  },
  {
    question: "Do you provide water quality testing services?",
    answer:
      "Yes, we offer complete water testing including TDS, pH, hardness and safety checks to ensure the water is suitable for drinking or usage.",
  },
  {
    question: "Do you offer borewell maintenance and repair?",
    answer:
      "Yes, we provide repair, cleaning, pump servicing, borewell flushing, and troubleshooting for low water output or pump failure.",
  },
  {
    question: "Which locations do you cover?",
    answer:
      "We serve the entire Vadodara region including Tarsali, Manjalpur, Makarpura, Atladara, Gotri, Waghodia Road, Ajwa Road, and nearby areas across Gujarat.",
  },
  {
    question: "Do you provide emergency borewell services?",
    answer:
      "Yes, we offer 24/7 emergency borewell and submersible pump support for urgent breakdowns.",
  },
  {
    question: "What is the approximate cost of a borewell in Vadodara?",
    answer:
      "Borewell drilling cost depends on depth, diameter, soil, and pump type. Contact us for a free estimate.",
  },
  {
    question: "How do you check water availability before drilling?",
    answer:
      "We perform geological and geophysical groundwater surveys to ensure the most promising drilling point.",
  },
];

const FAQ_HERO_VIDEOS = [
  "/videos/faq-hero-1.mp4",
  "/videos/faq-hero-2.mp4",
  "/videos/faq-hero-3.mp4",
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [videoIndex, setVideoIndex] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const selectedFaq = activeIndex !== null ? faqsData[activeIndex] : faqsData[0];

  return (
    <section
      id="faq"
      className="pb-20 bg-gradient-to-br from-blue-50 to-blue-100 relative overflow-hidden"
    >
      {/* 1. Full-Width Looping Video Hero */}
      <div className="relative w-full h-[65vh] min-h-[440px] max-h-[620px] flex items-center justify-center overflow-hidden bg-slate-950 mb-14">
        <video
          key={FAQ_HERO_VIDEOS[videoIndex]}
          src={FAQ_HERO_VIDEOS[videoIndex]}
          autoPlay
          muted
          playsInline
          preload="none"
          poster="/images/faq-poster.webp"
          onEnded={() => setVideoIndex((prev) => (prev + 1) % FAQ_HERO_VIDEOS.length)}
          className="absolute inset-0 w-full h-full object-cover"
        >
          <track kind="captions" src="/captions/empty.vtt" srcLang="en" label="English" />
        </video>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-slate-950/55"
        />
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white mb-4 drop-shadow-md">
            Borewell FAQ – Common Questions Answered
          </h1>
          <p className="text-base sm:text-lg text-blue-100 max-w-2xl mx-auto drop-shadow">
            Helpful answers related to borewell drilling, maintenance, pumps, and water solutions in Vadodara.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">

        {/* Desktop Layout: Equal 50/50 Split-Panel Card */}
        <div className="hidden lg:grid max-w-5xl mx-auto rounded-[28px] p-6 bg-[#EAF1FF] border border-blue-100 shadow-lg lg:grid-cols-2 gap-6">
          {/* Left Panel: Scrollable Questions List */}
          <div className="bg-[#0B2D6B] text-white rounded-[22px] p-6 flex flex-col max-h-[520px]">
            <h3 className="text-xl font-semibold mb-4">Questions</h3>
            <div className="faq-thin-scrollbar overflow-y-auto pr-2 space-y-2">
              {faqsData.map((faq, index) => {
                const isActive = (activeIndex ?? 0) === index;
                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`w-full rounded-xl p-4 text-left text-sm transition-all ${
                      isActive
                        ? "bg-zinc-900/90/15 border border-white/25 text-white font-medium shadow-sm"
                        : "text-white/80 hover:text-white hover:bg-zinc-900/90/10 border border-transparent"
                    }`}
                  >
                    {faq.question}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Panel: Chat-Style Answer Display */}
          <div className="flex flex-col pt-6">
            <h3 className="text-xl font-semibold text-white">Answer</h3>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex ?? 0}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="flex flex-col gap-3 mt-4"
              >
                {/* User's Selected Question (Right-Aligned) */}
                <p className="self-end text-right max-w-[80%] text-sm sm:text-base text-zinc-300 font-medium">
                  {selectedFaq.question}
                </p>

                {/* Amidhara Answer Bubble (Left-Aligned, Compact) */}
                <div className="self-start w-fit max-w-[88%] bg-zinc-900/90 text-slate-800 rounded-2xl rounded-bl-sm px-6 py-4 shadow-sm border border-blue-100/80 leading-relaxed text-[15px]">
                  {selectedFaq.answer}
                </div>

                {/* Brand Avatar Icon Below Bubble */}
                <div className="self-start w-8 h-8 rounded-full bg-[#0B2D6B] text-white text-xs font-bold flex items-center justify-center shadow-sm mt-1">
                  AB
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile & Tablet Layout: Deep Royal-Blue Expandable Accordion */}
        <div className="block lg:hidden max-w-2xl mx-auto bg-[#0B2D6B] text-white rounded-[22px] p-4 sm:p-5 shadow-lg space-y-1">
          {faqsData.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <div
                key={index}
                className={`rounded-xl transition-colors ${
                  isOpen ? "bg-zinc-900/90/10 p-4 my-1" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className={`w-full flex items-center justify-between gap-4 text-left text-[15px] font-medium text-white rounded-xl transition-colors ${
                    isOpen ? "py-1" : "py-4 px-3 hover:bg-zinc-900/90/5"
                  }`}
                >
                  <span>{faq.question}</span>
                  <FaChevronDown
                    className={`h-3.5 w-3.5 shrink-0 text-white/80 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="text-sm text-white/85 leading-relaxed mt-3">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
      <style>{`
        .faq-thin-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .faq-thin-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .faq-thin-scrollbar::-webkit-scrollbar-thumb {
          background-color: rgba(255, 255, 255, 0.25);
          border-radius: 9999px;
        }
        .faq-thin-scrollbar::-webkit-scrollbar-thumb:hover {
          background-color: rgba(255, 255, 255, 0.4);
        }
      `}</style>
    </section>
  );
};

export default FAQ;
