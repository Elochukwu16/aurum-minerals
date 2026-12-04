"use client";

import { motion } from "framer-motion";
import {
  Microscope,
  Compass,
  ShieldCheck,
  Handshake,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";

const reasons = [
  {
    number: "01",
    icon: Microscope,
    title: "Technical Excellence",
    description:
      "We approach mineral exploration and geological assessment with scientific precision and professional expertise.",
  },
  {
    number: "02",
    icon: Compass,
    title: "Geological Expertise",
    description:
      "Our focus on geological investigation and professional surveying supports informed mineral development decisions.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Responsible Practices",
    description:
      "We believe in responsible mineral exploration, environmental awareness and sustainable resource development.",
  },
  {
    number: "04",
    icon: Handshake,
    title: "Client Partnership",
    description:
      "We value transparency, professional collaboration and long-term relationships with our clients and partners.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#F8F6F0] py-24 md:py-32">

      <div className="max-w-[1500px] mx-auto px-6 lg:px-20">

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">

          {/* LEFT SIDE */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >

            <div className="flex items-center gap-4 mb-8">

              <div className="w-12 h-[1px] bg-[#C6A15B]" />

              <span className="text-[#A17B39] text-xs tracking-[5px] uppercase">
                The Aurum Difference
              </span>

            </div>

            <h2 className="font-[family-name:var(--font-playfair)] text-[#102B23] text-4xl md:text-5xl lg:text-6xl leading-[1.15]">

              Built on Knowledge.

              <span className="block italic text-[#B18B49]">
                Defined by Excellence.
              </span>

            </h2>

            <p className="text-[#4B554F] leading-8 text-sm md:text-base mt-8 max-w-lg">

              At Aurum Ridge Minerals, we believe that successful
              mineral development begins with knowledge,
              precision and responsible decision-making.

            </p>

            <p className="text-[#4B554F] leading-8 text-sm md:text-base mt-5 max-w-lg">

              From geological investigation to mineral resource
              evaluation, our approach is guided by technical
              understanding and a commitment to professional
              standards.

            </p>

            <Link
              href="/about"
              className="group inline-flex items-center gap-4 mt-10 text-[#102B23] border-b border-[#C6A15B] pb-3 text-xs tracking-[2px] font-semibold"
            >

              LEARN MORE ABOUT US

              <ArrowUpRight
                size={18}
                className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
              />

            </Link>

          </motion.div>


          {/* RIGHT SIDE */}

          <div className="grid sm:grid-cols-2 gap-x-10">

            {reasons.map((reason, index) => {

              const Icon = reason.icon;

              return (

                <motion.div
                  key={reason.number}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.15,
                  }}
                  className="border-t border-[#D8D3C8] py-9 group"
                >

                  <div className="flex justify-between items-center mb-7">

                    <span className="text-[#B18B49] text-xs tracking-[3px]">
                      {reason.number}
                    </span>

                    <Icon
                      size={28}
                      strokeWidth={1.2}
                      className="text-[#B18B49] group-hover:scale-110 transition-transform duration-500"
                    />

                  </div>

                  <h3 className="font-[family-name:var(--font-playfair)] text-[#102B23] text-2xl mb-4">
                    {reason.title}
                  </h3>

                  <p className="text-[#68716B] text-sm leading-7">
                    {reason.description}
                  </p>

                  <div className="w-10 h-[1px] bg-[#C6A15B] mt-7 group-hover:w-full transition-all duration-500" />

                </motion.div>

              );

            })}

          </div>

        </div>


        {/* BOTTOM BRAND STATEMENT */}

        <div className="mt-24 bg-[#102B23] px-8 py-12 md:p-16 text-center relative overflow-hidden">

          <div className="absolute top-0 left-0 w-32 h-32 border-t border-l border-[#C6A15B]/40" />

          <div className="absolute bottom-0 right-0 w-32 h-32 border-b border-r border-[#C6A15B]/40" />

          <p className="text-[#C6A15B] text-[10px] tracking-[5px] uppercase mb-6">
            Our Commitment
          </p>

          <h3 className="font-[family-name:var(--font-playfair)] text-white text-3xl md:text-4xl lg:text-5xl italic leading-tight max-w-4xl mx-auto">

            Discovering Earth's Potential.
            <span className="text-[#C6A15B]"> Responsibly.</span>

          </h3>

        </div>

      </div>

    </section>
  );
}