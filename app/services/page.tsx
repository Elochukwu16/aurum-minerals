"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  Mountain,
  Layers3,
  Pickaxe,
  Microscope,
  ChartNoAxesCombined,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Geological Surveying",
    description:
      "Understanding geological structures and formations through systematic field investigation and assessment.",
    image: "/images/geological-surveying.jpg",
    icon: Compass,
  },
  {
    number: "02",
    title: "Gold Exploration",
    description:
      "Investigating geological environments and identifying areas with potential gold mineralisation.",
    image: "/images/gold-exploration.jpg",
    icon: Mountain,
  },
  {
    number: "03",
    title: "Mineral Resource Evaluation",
    description:
      "Assessing mineral occurrences and geological information to support informed exploration decisions.",
    image: "/images/mineral-resources.jpg",
    icon: Layers3,
  },
  {
    number: "04",
    title: "Mining Consultancy",
    description:
      "Providing technical guidance and exploration insights to support mining-related planning and decisions.",
    image: "/images/mining-consultancy.jpg",
    icon: Pickaxe,
  },
  {
    number: "05",
    title: "Geological Research",
    description:
      "Examining geological data, rock formations and mineral characteristics to improve exploration understanding.",
    image: "/images/geological-research.jpg",
    icon: Microscope,
  },
  {
    number: "06",
    title: "Exploration Planning",
    description:
      "Supporting the development of structured exploration approaches based on geological observations and available data.",
    image: "/images/exploration-planning.jpg",
    icon: ChartNoAxesCombined,
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-[#F8F6F0]">

      {/* HERO */}
      <section
        className="relative flex min-h-[90vh] items-center bg-cover bg-center px-6 pt-32 md:px-16 lg:px-24"
        style={{
          backgroundImage: "url('/images/services-hero.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-[#102B23]/80" />

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-3xl"
        >
          <p className="mb-6 text-sm uppercase tracking-[5px] text-[#C6A15B]">
            What We Do
          </p>

          <h1 className="font-[family-name:var(--font-playfair)] text-5xl leading-tight text-white md:text-7xl">
            Expertise Beneath
            <span className="block text-[#C6A15B]">The Surface.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-white/75 md:text-lg">
            From geological surveying to mineral exploration, discover
            the services that shape our approach to natural resources.
          </p>
        </motion.div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-20 md:px-16 lg:px-24">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-end">

          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[4px] text-[#C6A15B]">
              Our Capabilities
            </p>

            <h2 className="font-[family-name:var(--font-playfair)] text-4xl leading-tight text-[#102B23] md:text-5xl">
              A Thoughtful Approach to Mineral Exploration.
            </h2>
          </div>

          <p className="leading-8 text-[#4B554F]">
            Every successful exploration journey begins with understanding
            the ground beneath us. Our service areas bring together geological
            knowledge, research and practical exploration planning.
          </p>

        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="px-6 pb-24 md:px-16 lg:px-24">
        <div className="mx-auto grid max-w-7xl gap-7 md:grid-cols-2 lg:grid-cols-3">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white"
              >
                <div className="relative h-[250px] overflow-hidden bg-[#102B23]">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-[#102B23]/30 transition group-hover:bg-[#102B23]/10" />

                  <span className="absolute left-6 top-6 text-sm text-white">
                    {service.number}
                  </span>

                  <div className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center bg-[#C6A15B] text-[#102B23]">
                    <Icon size={23} />
                  </div>
                </div>

                <div className="p-7">
                  <h3 className="font-[family-name:var(--font-playfair)] text-2xl text-[#102B23]">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#4B554F]">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}

        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-[#102B23] px-6 py-24 text-center md:px-16">
        <p className="mb-5 text-sm uppercase tracking-[4px] text-[#C6A15B]">
          Start a Conversation
        </p>

        <h2 className="mx-auto max-w-3xl font-[family-name:var(--font-playfair)] text-4xl leading-tight text-white md:text-5xl">
          Have an Exploration Project in Mind?
        </h2>

        <p className="mx-auto mt-6 max-w-xl leading-8 text-white/65">
          Let's discuss your interests, objectives and potential opportunities
          in geological exploration and mineral resources.
        </p>

        <Link
          href="/contact"
          className="mt-9 inline-flex items-center gap-3 bg-[#C6A15B] px-8 py-4 text-sm font-semibold text-[#102B23] transition hover:bg-white"
        >
          Contact Our Team
          <ArrowRight size={18} />
        </Link>
      </section>

    </main>
  );
}