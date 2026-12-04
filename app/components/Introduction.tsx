"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowUpRight,
  Mountain,
  Compass,
  Layers3,
} from "lucide-react";

const capabilities = [
  {
    icon: Mountain,
    title: "Mineral Exploration",
    description: "Discovering valuable mineral deposits beneath the earth.",
  },
  {
    icon: Compass,
    title: "Geological Surveying",
    description: "Professional geological assessment and site mapping.",
  },
  {
    icon: Layers3,
    title: "Mining Consultancy",
    description: "Supporting informed and responsible mining decisions.",
  },
];

export default function Introduction() {
  return (
    <section className="bg-[#F8F6F0] py-24 md:py-32">

      <div className="max-w-[1500px] mx-auto px-6 lg:px-20">

        {/* MAIN INTRODUCTION */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >

            <div className="flex items-center gap-4 mb-8">

              <div className="w-12 h-[1px] bg-[#C6A15B]" />

              <span className="text-[#A17B39] text-xs tracking-[5px] uppercase">
                Who We Are
              </span>

            </div>

            <h2 className="font-[family-name:var(--font-playfair)] text-[#102B23] text-4xl md:text-5xl lg:text-6xl leading-[1.15]">

              Grounded in Science.

              <br />

              <span className="italic text-[#B18B49]">
                Driven by Discovery.
              </span>

            </h2>

            <p className="text-[#626B65] leading-8 text-sm md:text-base mt-8 max-w-xl">

              At Aurum Ridge Minerals, we are dedicated to exploring
              the earth's mineral potential through geological
              expertise, professional surveying and responsible
              mineral development.

            </p>

            <p className="text-[#626B65] leading-8 text-sm md:text-base mt-5 max-w-xl">

              Our approach combines geological knowledge,
              technical assessment and a commitment to
              understanding the resources beneath our feet.

            </p>

            <Link
              href="/about"
              className="group inline-flex items-center gap-4 mt-10 text-[#102B23] border-b border-[#C6A15B] pb-3 text-xs tracking-[2px] font-semibold"
            >

              DISCOVER OUR STORY

              <ArrowUpRight
                size={18}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
              />

            </Link>

          </motion.div>


          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >

            <div className="relative h-[450px] md:h-[580px] overflow-hidden">

              <img
                src="/images/geological-exploration.jpg"
                alt="Geological exploration and field assessment"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#102B23]/40 to-transparent" />

            </div>

            {/* FLOATING BRAND CARD */}
            <div className="absolute -bottom-8 -left-5 md:-left-10 bg-[#102B23] p-7 md:p-10 max-w-[270px] shadow-2xl">

              <p className="text-[#C6A15B] text-[10px] tracking-[4px] uppercase mb-4">
                Our Philosophy
              </p>

              <h3 className="font-[family-name:var(--font-playfair)] text-white text-2xl italic leading-snug">
                Understanding the earth. Unlocking its potential.
              </h3>

            </div>

            {/* GOLD DECORATION */}
            <div className="absolute -top-5 -right-5 w-24 h-24 border-t border-r border-[#C6A15B]" />

          </motion.div>

        </div>


        {/* CAPABILITIES */}
        <div className="grid md:grid-cols-3 gap-8 mt-32 border-t border-[#D9D5CA] pt-12">

          {capabilities.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                className="group"
              >

                <Icon
                  size={30}
                  strokeWidth={1.2}
                  className="text-[#B18B49] mb-6"
                />

                <h3 className="font-[family-name:var(--font-playfair)] text-[#102B23] text-2xl mb-4">
                  {item.title}
                </h3>

                <p className="text-[#737A74] text-sm leading-7 max-w-xs">
                  {item.description}
                </p>

                <div className="w-10 h-[1px] bg-[#C6A15B] mt-7 group-hover:w-20 transition-all duration-500" />

              </motion.div>
            );
          })}

        </div>

      </div>

    </section>
  );
}