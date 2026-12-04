"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#102B23] flex items-center font-[family-name:var(--font-playfair)]">

      {/* BACKGROUND VIDEO */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/images/hero-poster.jpg"
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/videos/hero-video.mp4" type="video/mp4" />
      </video>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/55" />

      <div className="absolute inset-0 bg-gradient-to-r from-[#07140F]/90 via-[#102B23]/50 to-transparent" />

      {/* HERO CONTENT */}
      <div className="relative z-10 max-w-[1500px] mx-auto w-full px-6 lg:px-20 pt-32 pb-24">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >

          {/* SMALL LABEL */}
          <div className="flex items-center gap-4 mb-8">

            <div className="w-12 h-[1px] bg-[#C6A15B]" />

            <p className="text-[#C6A15B] uppercase tracking-[5px] text-[10px] md:text-xs">
              Geological Excellence Since Inception
            </p>

          </div>

          {/* MAIN HEADING */}
          <h1 className="font-serif text-white text-5xl sm:text-6xl md:text-7xl lg:text-[100px] leading-[1.05] max-w-5xl">

            Discovering Value

            <br />

            <span className="italic text-[#C6A15B]">
              Beneath The Earth.
            </span>

          </h1>

          {/* DESCRIPTION */}
          <p className="text-white/75 text-sm md:text-base leading-8 max-w-xl mt-8">

            Unlocking the earth's hidden potential through
            professional geological exploration, mineral
            surveying and responsible gold mining.

          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap items-center gap-5 mt-10">

            <Link
              href="/services"
              className="group flex items-center gap-4 bg-[#C6A15B] text-[#102B23] px-8 py-5 text-xs tracking-[2px] font-semibold hover:bg-white transition-all duration-500"
            >

              EXPLORE OUR SERVICES

              <ArrowRight
                size={17}
                className="group-hover:translate-x-2 transition-transform duration-300"
              />

            </Link>

            <Link
              href="/about"
              className="text-white text-xs tracking-[2px] border-b border-[#C6A15B] pb-2 hover:text-[#C6A15B] transition-colors"
            >

              DISCOVER OUR COMPANY

            </Link>

          </div>

        </motion.div>

      </div>

      {/* BOTTOM INFORMATION */}
      <div className="absolute bottom-0 left-0 w-full px-6 lg:px-20 py-8 border-t border-white/20 flex justify-between items-center z-10">

        <p className="hidden md:block text-white/50 text-[10px] tracking-[3px]">
          EXPLORATION • DISCOVERY • DEVELOPMENT
        </p>

        <div className="flex items-center gap-3 text-[#C6A15B]">

          <span className="text-[10px] tracking-[3px]">
            SCROLL TO EXPLORE
          </span>

          <ChevronDown size={17} />

        </div>

      </div>

    </section>
  );
}