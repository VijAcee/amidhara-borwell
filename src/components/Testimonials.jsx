import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { FaStar, FaStarHalfAlt, FaMapMarkerAlt, FaCheckCircle } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

const testimonialsData = [
  {
    id: 1,
    name: "Drashti gevariya",
    location: "Vadodara",
    role: "Verified Google Customer",
    service: "Borewell Drilling & Water Service",
    rating: 5,
    comment:
      "I recently used the service of Amidhara Borewell and I am very satisfied with their work. The team arrived on time and completed the work in a professional manner. They checked the location carefully before starting and used good equipment. Their Borewell Service is reliable and the Water Drilling work was done smoothly",
    initials: "DG",
    bgGradient: "from-blue-600 to-indigo-700"
  },
  {
    id: 2,
    name: "Mayur Karmur",
    location: "Vadodara",
    role: "Verified Google Customer",
    service: "Borewell Drilling Work",
    rating: 5,
    comment:
      "Best for drilling, and working good, and the owner is Gentle-natured i full fill my request , and requirements, so i highly recommend working with them",
    initials: "MK",
    bgGradient: "from-emerald-600 to-teal-700"
  },
  {
    id: 3,
    name: "Komil Sharda",
    location: "Vadodara",
    role: "Verified Google Customer",
    service: "Borewell Drilling & Service",
    rating: 4.5,
    comment:
      "I recently contacted Amidhara Borewell for borewell drilling work and I am satisfied with their service. The team arrived on time and handled the work in a professional manner. They explained the drilling process clearly and used proper equipment during the work. The job was completed within the promised time without any issues. Overall, a reliable and trustworthy borewell service with reasonable pricing",
    initials: "KS",
    bgGradient: "from-sky-600 to-blue-700"
  },
  {
    id: 4,
    name: "Meetrajsinh Rathod",
    location: "Vadodara",
    role: "Verified Google Customer",
    service: "Borewell Support & Drilling",
    rating: 5,
    comment:
      "Amidhara Borewell provides very good customer support and quality work. The staff is experienced and cooperative, and they explained the entire drilling process clearly. The work was completed efficiently and without any problems. I recommend them to anyone looking for dependable Borewell Service and professional Water Drilling",
    initials: "MR",
    bgGradient: "from-indigo-600 to-purple-700"
  },
  {
    id: 5,
    name: "Solanki Harshit",
    location: "Tarsali, Vadodara",
    role: "Verified Google Customer",
    service: "Borewell Service & Equipment",
    rating: 4,
    comment:
      "AMIDHARA Borewell in Tarsali, Vadodara provides excellent service with skilled staff and modern equipment. Their team handled the entire drilling process smoothly and maintained good professionalism throughout. The work quality is impressive, and the overall experience was satisfying. A reliable option for anyone needing borewell services in the area",
    initials: "SH",
    bgGradient: "from-teal-600 to-cyan-700"
  },
  {
    id: 6,
    name: "Henish Rana",
    location: "Vadodara",
    role: "Verified Google Customer",
    service: "Borewell Drilling Contractor",
    rating: 5,
    comment:
      "Good experience with Amidhara Borewell. The staff was cooperative and handled the drilling work very efficiently. Their drilling service and knowledge about borewell work is very good. They completed the work within the expected time and maintained proper communication during the process. If anyone needs a dependable borewell contractor, this is a good option.",
    initials: "HR",
    bgGradient: "from-blue-700 to-slate-800"
  }
];

function renderStars(rating) {
  const full = Math.floor(rating);
  const hasHalf = rating % 1 !== 0;
  return (
    <div className="flex items-center gap-1 text-amber-400">
      {Array.from({ length: full }).map((_, i) => (
        <FaStar key={`f-${i}`} className="h-4 w-4" />
      ))}
      {hasHalf && <FaStarHalfAlt className="h-4 w-4" />}
    </div>
  );
}

function DiagonalReviewCard({ item, index, total, progress, isMobile }) {
  const step = 1 / total;
  const center = index * step + step * 0.5;
  const start = Math.max(0, center - step * 0.95);
  const end = Math.min(1, center + step * 0.95);

  const xRange = isMobile ? ["-90vw", "0vw", "90vw"] : ["-65vw", "0vw", "65vw"];
  const yRange = isMobile ? ["28vh", "0vh", "-28vh"] : ["45vh", "0vh", "-45vh"];

  const x = useTransform(progress, [start, center, end], xRange);
  const y = useTransform(progress, [start, center, end], yRange);
  const rotate = useTransform(progress, [start, center, end], [-3, 0, 3]);
  const scale = useTransform(progress, [start, center, end], [0.92, 1, 0.92]);
  const opacity = useTransform(
    progress,
    [start, start + 0.05, center, end - 0.05, end],
    [0, 0.9, 1, 0.9, 0]
  );

  const isAlt = index % 2 === 1;

  return (
    <motion.article
      style={{
        x,
        y,
        rotate,
        scale,
        opacity,
        backgroundColor: isAlt ? "#F0F6FF" : "#FFFFFF",
      }}
      className="absolute w-[90vw] max-w-[600px] rounded-3xl border border-zinc-800/80 p-5 sm:p-9 shadow-xl"
    >
      {/* Top Row: Stars + Google Review Badge */}
      <div className="flex items-center justify-between gap-3">
        {renderStars(item.rating)}
        <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900/90 px-3 py-1 text-xs font-semibold text-zinc-200 shadow-sm">
          <FcGoogle className="h-4 w-4" />
          <span>Google Review</span>
        </div>
      </div>

      {/* Service Tag Pill */}
      <div className="mt-3">
        <span className="inline-block rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          {item.service}
        </span>
      </div>

      {/* Quote */}
      <p className="my-3.5 text-sm leading-relaxed text-zinc-200 sm:my-5 sm:text-lg">
        &ldquo;{item.comment}&rdquo;
      </p>

      {/* Bottom Row: Avatar + Name + Location + Score */}
      <div className="flex items-center justify-between gap-3 border-t border-zinc-800/70 pt-4">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${item.bgGradient} text-sm font-bold text-white shadow-sm`}
          >
            {item.initials}
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-sm font-bold text-white sm:text-base">
              <span>{item.name}</span>
              <FaCheckCircle className="h-3.5 w-3.5 text-blue-600" />
            </div>
            <div className="flex items-center gap-1 text-xs text-zinc-400">
              <FaMapMarkerAlt className="h-3 w-3 text-blue-500" />
              <span>{item.location}</span>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-1 text-sm font-extrabold text-amber-700">
          {item.rating}★
        </div>
      </div>
    </motion.article>
  );
}

const Testimonials = () => {
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <section
      id="testimonials"
      ref={containerRef}
      style={{ height: `${testimonialsData.length * 65}vh` }}
      className="relative bg-zinc-900"
    >
      <div className="sticky top-0 flex h-screen flex-col items-center justify-between overflow-hidden pt-20 pb-8 sm:pt-24">
        {/* Pinned Header */}
        <div className="relative z-20 mx-auto max-w-4xl px-4 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-zinc-900/90 px-4 py-1.5 text-xs font-bold text-blue-700 shadow-sm">
            <FcGoogle className="h-4 w-4" />
            <span>Google Reviews &amp; Ratings</span>
          </div>

          <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            What Our Clients Say About Amidhara Borewell
          </h2>

          <p className="mx-auto mt-2 max-w-2xl text-xs text-zinc-300 sm:text-base">
            Real customer reviews for borewell drilling, pump installation, and water services across Vadodara.
          </p>

          {/* Summary Bar */}
          <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-zinc-800 bg-zinc-900/90 px-4 py-2 text-xs font-semibold text-zinc-200 shadow-sm sm:gap-4 sm:text-sm">
            <span className="font-bold text-blue-700">4.9 Google Verified Rating</span>
            <span className="hidden text-slate-300 sm:inline">|</span>
            <span>1,500+ Happy Customers Vadodara, Gujarat</span>
            <span className="hidden text-slate-300 sm:inline">|</span>
            <span className="font-bold text-emerald-700">100% Water Success Rate</span>
          </div>
        </div>

        {/* Diagonal Scroll-Driven Card Stage */}
        <div className="relative flex w-full flex-1 items-center justify-center">
          {testimonialsData.map((item, index) => (
            <DiagonalReviewCard
              key={item.id}
              item={item}
              index={index}
              total={testimonialsData.length}
              progress={smoothProgress}
              isMobile={isMobile}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
