"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    number: "01",
    title: "Gold Exploration",
    description:
      "Identifying and evaluating gold-bearing deposits through geological investigation and exploration.",
    image: "/images/gold-exploration.jpg",
  },
  {
    number: "02",
    title: "Geological Surveying",
    description:
      "Professional geological mapping, field investigations and comprehensive site assessments.",
    image: "/images/geological-surveying.jpg",
  },
  {
    number: "03",
    title: "Mineral Resources",
    description:
      "Mineral resource evaluation and technical consultancy supporting informed mining decisions.",
    image: "/images/mineral-resources.jpg",
  },
];

export default function Expertise() {
  return (
    <section className="bg-[#102B23] py-24 md:py-32">

      <div className="max-w-[1500px] mx-auto px-6 lg:px-20">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16"
        >

          <div>

            <div className="flex items-center gap-4 mb-7">
              <div className="w-12 h-[1px] bg-[#C6A15B]" />

              <span className="text-[#C6A15B] text-xs tracking-[5px] uppercase">
                What We Do
              </span>
            </div>

            <h2 className="font-[family-name:var(--font-playfair)] text-white text-4xl md:text-5xl lg:text-6xl leading-tight">

              Our Areas of

              <span className="block italic text-[#C6A15B]">
                Expertise.
              </span>

            </h2>

          </div>

          <p className="text-white/60 text-sm leading-8 max-w-md">

            Combining geological knowledge, technical expertise
            and a commitment to responsible mineral exploration
            and development.

          </p>

        </motion.div>


        {/* SERVICE CARDS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {services.map((service, index) => (

            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: index * 0.15,
              }}
              className="group relative h-[480px] md:h-[520px] overflow-hidden"
            >

              {/* IMAGE */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                style={{
                  backgroundImage: `url(${service.image})`,
                }}
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#07140F] via-[#102B23]/30 to-black/10" />

              {/* GOLD BORDER */}
              <div className="absolute inset-4 border border-white/20 group-hover:border-[#C6A15B]/70 transition-colors duration-500" />

              {/* CONTENT */}
              <div className="absolute inset-x-0 bottom-0 p-9 z-10">

                <div className="flex justify-between items-center mb-6">

                  <span className="text-[#C6A15B] text-xs tracking-[3px]">
                    {service.number}
                  </span>

                  <ArrowUpRight
                    size={22}
                    className="text-[#C6A15B] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
                  />

                </div>

                <h3 className="font-[family-name:var(--font-playfair)] text-white text-3xl mb-5">
                  {service.title}
                </h3>

                <p className="text-white/65 text-sm leading-7 max-w-sm">
                  {service.description}
                </p>

                <div className="w-12 h-[1px] bg-[#C6A15B] mt-7 group-hover:w-full transition-all duration-700" />

              </div>

            </motion.div>

          ))}

        </div>


        {/* BOTTOM CTA */}
        <div className="flex justify-center mt-16">

          <Link
            href="/services"
            className="group flex items-center gap-5 border border-[#C6A15B]/60 text-[#C6A15B] px-9 py-5 text-xs tracking-[3px] hover:bg-[#C6A15B] hover:text-[#102B23] transition-all duration-500"
          >

            EXPLORE ALL SERVICES

            <ArrowUpRight
              size={18}
              className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
            />

          </Link>

        </div>

      </div>

    </section>
  );
}