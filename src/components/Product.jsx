import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import pump05 from "/product.webp";
import pump1 from "/product.webp";
import pump15 from "/product.webp";

const productList = [
  {
    name: "0.5 HP Submersible Pump",
    desc: "Ideal for domestic use and small water requirements",
    price: "₹5,500",
    gst: "*Price inclusive of GST",
    power: "0.5 HP",
    phase: "Single Phase",
    head: "Up to 30 meters",
    flow: "Up to 1800 LPH",
    features: [
      "Power: 0.5 HP",
      "Energy efficient motor",
      "Corrosion-resistant body",
      "Built-in thermal overload protection",
      "Easy installation and maintenance",
      "1-year warranty",
    ],
    img: pump05,
  },
  {
    name: "1 HP Submersible Pump",
    desc: "Perfect for medium-sized homes and agricultural needs",
    price: "₹6,500",
    gst: "*Price inclusive of GST",
    power: "1 HP",
    phase: "Single Phase",
    head: "Up to 45 meters",
    flow: "Up to 3600 LPH",
    features: [
      "Power: 1 HP",
      "High-performance motor",
      "Stainless steel construction",
      "Thermal protection",
      "Low maintenance design",
      "1-year warranty",
    ],
    img: pump1,
  },
  {
    name: "1.5 HP Submersible Pump",
    desc: "Suitable for farms and larger residential applications",
    price: "₹9,000",
    gst: "*Price inclusive of GST",
    power: "1.5 HP",
    phase: "Single/Three Phase",
    head: "Up to 60 meters",
    flow: "Up to 5400 LPH",
    features: [
      "Power: 1.5 HP",
      "Heavy-duty motor",
      "Superior build quality",
      "Enhanced protection features",
      "Efficient water delivery",
      "1-year warranty",
    ],
    img: pump15,
  },
];

const Product = () => {
  const [activeIndex, setActiveIndex] = useState(1);
  const navigate = useNavigate();

  const goToContact = (e) => {
    e.stopPropagation();
    navigate("/contact");
    window.scrollTo(0, 0);
  };

  return (
    <section id="product" className="py-20 bg-[#F4F7FC] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-10 text-center">
          <span className="inline-block rounded-full bg-blue-50 border border-blue-200 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-blue-700 mb-3">
            Catalog • Vadodara
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Borewell Pumps, Pipes &amp; Accessories
          </h2>
        </div>

        {/* Horizontal Focus Carousel */}
        <div className="relative flex items-center justify-center overflow-hidden min-h-[660px] sm:min-h-[720px]">
          {productList.map((product, index) => {
            const total = productList.length;
            let offset = index - activeIndex;
            if (offset > 1) offset -= total;
            if (offset < -1) offset += total;

            const isCenter = offset === 0;
            const xPos = offset === 0 ? "0%" : offset < 0 ? "-88%" : "88%";

            return (
              <motion.div
                key={product.name}
                onClick={() => {
                  if (!isCenter) setActiveIndex(index);
                }}
                animate={{
                  x: xPos,
                  scale: isCenter ? 1 : 0.84,
                  opacity: isCenter ? 1 : 0.55,
                }}
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
                style={{ zIndex: isCenter ? 20 : 10 }}
                className={`absolute bg-white rounded-[28px] p-5 sm:p-7 flex flex-col justify-between shadow-[0_20px_50px_rgba(11,45,107,0.08)] border border-slate-100 w-[86vw] max-w-[330px] sm:max-w-[390px] ${
                  isCenter ? "cursor-default" : "cursor-pointer"
                }`}
              >
                {/* Top Image */}
                <div className="h-44 flex items-center justify-center mb-4 overflow-hidden">
                  <img
                    src={product.img}
                    alt={product.name}
                    loading="lazy"
                    decoding="async"
                    className="max-h-full w-auto object-contain"
                  />
                </div>

                {/* Original Card Content */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-[#0B2D6B]">
                      {product.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      {product.desc}
                    </p>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-2xl font-extrabold text-[#1D4ED8]">
                        {product.price}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {product.gst}
                      </span>
                    </div>

                    <div className="mt-3 rounded-xl bg-slate-50 border border-slate-100 p-3 text-xs space-y-1">
                      <div className="flex justify-between">
                        <span className="font-semibold text-slate-600">Power:</span>
                        <span className="text-slate-900 font-medium">{product.power}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold text-slate-600">Phase:</span>
                        <span className="text-slate-900 font-medium">{product.phase}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold text-slate-600">Max Head:</span>
                        <span className="text-slate-900 font-medium">{product.head}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold text-slate-600">Flow Rate:</span>
                        <span className="text-slate-900 font-medium">{product.flow}</span>
                      </div>
                    </div>

                    <ul className="mt-3 space-y-1 text-xs text-slate-600">
                      {product.features.map((f, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <span className="text-blue-600 font-bold">✓</span>
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={goToContact}
                    className="mt-5 w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white py-3 px-5 text-sm font-bold transition shadow-md"
                  >
                    Get Free Quote
                  </button>
                </div>
              </motion.div>
            );
          })}

          {/* Previous / Next Arrow Buttons */}
          <button
            type="button"
            onClick={() =>
              setActiveIndex((prev) => (prev - 1 + productList.length) % productList.length)
            }
            aria-label="Previous pump product"
            className="absolute left-1 sm:left-4 z-30 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-[#0B2D6B] text-xl font-bold shadow-lg backdrop-blur-md transition hover:bg-[#0B2D6B] hover:text-white"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev + 1) % productList.length)}
            aria-label="Next pump product"
            className="absolute right-1 sm:right-4 z-30 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-slate-200 bg-white/95 text-[#0B2D6B] text-xl font-bold shadow-lg backdrop-blur-md transition hover:bg-[#0B2D6B] hover:text-white"
          >
            ›
          </button>
        </div>

        {/* Minimal Pagination Dots */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {productList.map((product, index) => (
            <button
              key={product.name}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Select ${product.name}`}
              className={`h-2 rounded-full transition-all ${
                activeIndex === index
                  ? "w-6 bg-[#0B2D6B]"
                  : "w-2 bg-slate-300 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Product;
