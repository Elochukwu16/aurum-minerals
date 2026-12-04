"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Mountain,
  Pickaxe,
  Microscope,
  Layers3,
} from "lucide-react";

const process = [
  {
    number: "01",
    title: "Geological Assessment",
    description:
      "Studying rock formations, geological structures and available data to understand potential mineral deposits.",
    icon: Microscope,
  },
  {
    number: "02",
    title: "Mineral Exploration",
    description:
      "Investigating promising areas through appropriate geological exploration and field assessment methods.",
    icon: Mountain,
  },
  {
    number: "03",
    title: "Resource Evaluation",
    description:
      "Examining exploration findings to better understand mineral occurrences and their potential.",
    icon: Layers3,
  },
  {
    number: "04",
    title: "Mining Planning",
    description:
      "Using geological information to support responsible planning and informed mining-related decisions.",
    icon: Pickaxe,
  },
];

export default function GoldMiningPage() {
  return (
    <main className="bg-[#F8F6F0]">

      {/* HERO */}
      <section
        className="relative flex min-h-[85vh] items-center bg-cover bg-center px-6 pt-32 md:px-16 lg:px-24"
        style={{
          backgroundImage: "url('/images/gold-mining-hero.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#102B23]/95 via-[#102B23]/65 to-transparent" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="relative z-10 max-w-3xl"
        >
          <p className="mb-6 text-sm uppercase tracking-[5px] text-[#C6A15B]">
            Gold Mining & Exploration
          </p>

          <h1 className="font-[family-name:var(--font-playfair)] text-5xl leading-tight text-white md:text-7xl">
            Beneath The Surface.
            <span className="block text-[#C6A15B]">
              Beyond Expectations.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-white/75 md:text-lg">
            Exploring the geological potential of gold and understanding
            the opportunities within the earth's natural resources.
          </p>

          <Link
            href="/contact"
            className="mt-9 inline-flex items-center gap-3 bg-[#C6A15B] px-8 py-4 text-sm font-semibold text-[#102B23] transition hover:bg-white"
          >
            Discuss an Opportunity
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[4px] text-[#C6A15B]">
              Understanding Gold
            </p>

            <h2 className="font-[family-name:var(--font-playfair)] text-4xl leading-tight text-[#102B23] md:text-5xl">
              Every Discovery Begins With Exploration.
            </h2>

            <p className="mt-7 leading-8 text-[#4B554F]">
              Gold exploration involves understanding geological environments,
              examining mineral occurrences and identifying areas that may
              contain economically significant gold deposits.
            </p>

            <p className="mt-5 leading-8 text-[#4B554F]">
              Through geological investigation and careful evaluation,
              exploration provides the information needed to assess mineral
              potential and guide future decisions.
            </p>
          </div>

          <div className="relative">
            <img
              src="/images/gold-exploration.jpg"
              alt="Gold mineral exploration"
              className="h-[450px] w-full object-cover"
            />

            <div className="absolute -bottom-5 -left-5 bg-[#102B23] p-7 text-white">
              <Mountain size={34} className="text-[#C6A15B]" />
              <p className="mt-3 font-[family-name:var(--font-playfair)] text-xl">
                Driven by Discovery
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-[#102B23] px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-7xl">

          <div className="max-w-2xl">
            <p className="mb-4 text-sm uppercase tracking-[4px] text-[#C6A15B]">
              Our Approach
            </p>

            <h2 className="font-[family-name:var(--font-playfair)] text-4xl text-white md:text-5xl">
              Understanding the Journey of Gold Exploration.
            </h2>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">

            {process.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.12 }}
                  className="border-t border-white/20 pt-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[#C6A15B]">
                      {item.number}
                    </span>

                    <Icon size={29} className="text-[#C6A15B]" />
                  </div>

                  <h3 className="mt-8 font-[family-name:var(--font-playfair)] text-2xl text-white">
                    {item.title}
                  </h3>

                  <p className="mt-5 text-sm leading-7 text-white/60">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}

          </div>
        </div>
      </section>

      {/* RESPONSIBLE EXPLORATION */}
      <section className="px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">

          <div className="relative">
            <img
              src="/images/responsible-mining.jpg"
              alt="Mining landscape and natural environment"
              className="h-[400px] w-full object-cover"
            />
          </div>

          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[4px] text-[#C6A15B]">
              A Responsible Perspective
            </p>

            <h2 className="font-[family-name:var(--font-playfair)] text-4xl leading-tight text-[#102B23] md:text-5xl">
              Progress With Respect for the Earth.
            </h2>

            <p className="mt-7 leading-8 text-[#4B554F]">
              Mineral exploration and mining should consider the environment,
              surrounding communities and the long-term effects of resource
              development.
            </p>

            <p className="mt-5 leading-8 text-[#4B554F]">
              Responsible planning, environmental awareness and informed
              decision-making are important considerations throughout the
              exploration journey.
            </p>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#C6A15B] px-6 py-24 text-center">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[4px] text-[#102B23]">
          Explore With Us
        </p>

        <h2 className="mx-auto max-w-3xl font-[family-name:var(--font-playfair)] text-4xl leading-tight text-[#102B23] md:text-5xl">
          The Next Discovery Starts With a Conversation.
        </h2>

        <Link
          href="/contact"
          className="mt-9 inline-flex items-center gap-3 bg-[#102B23] px-8 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#102B23]"
        >
          Get in Touch
          <ArrowRight size={18} />
        </Link>
      </section>

    </main>
  );
}