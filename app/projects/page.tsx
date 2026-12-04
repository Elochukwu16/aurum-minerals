"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Gold Exploration",
    category: "Mineral Exploration",
    description:
      "Geological investigation focused on understanding potential gold-bearing environments.",
    image: "/images/project-gold.jpg",
    size: "large",
  },
  {
    number: "02",
    title: "Geological Surveying",
    category: "Geological Assessment",
    description:
      "Examining geological formations and structures to support exploration activities.",
    image: "/images/project-survey.jpg",
    size: "small",
  },
  {
    number: "03",
    title: "Mineral Resource Assessment",
    category: "Resource Evaluation",
    description:
      "Evaluating mineral occurrences and available geological information.",
    image: "/images/project-mineral.jpg",
    size: "small",
  },
  {
    number: "04",
    title: "Exploration Research",
    category: "Geological Research",
    description:
      "Studying geological data and mineral characteristics to support exploration planning.",
    image: "/images/project-research.jpg",
    size: "large",
  },
];

export default function ProjectsPage() {
  return (
    <main className="bg-[#F8F6F0]">

      {/* HERO */}
      <section
        className="relative flex min-h-[85vh] items-center bg-cover bg-center px-6 pt-32 md:px-16 lg:px-24"
        style={{
          backgroundImage: "url('/images/projects-hero.jpg')",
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
            Our Portfolio
          </p>

          <h1 className="font-[family-name:var(--font-playfair)] text-5xl leading-tight text-white md:text-7xl">
            Exploring the
            <span className="block text-[#C6A15B]">Possibilities.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-white/75 md:text-lg">
            Discover the areas of geological exploration, mineral assessment
            and research that define our project interests.
          </p>
        </motion.div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-6 py-20 md:px-16 lg:px-24">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-7 md:flex-row md:items-end">

          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[4px] text-[#C6A15B]">
              Areas of Focus
            </p>

            <h2 className="max-w-2xl font-[family-name:var(--font-playfair)] text-4xl leading-tight text-[#102B23] md:text-5xl">
              A Closer Look at Our Exploration Interests.
            </h2>
          </div>

          <p className="max-w-md leading-8 text-[#4B554F]">
            Our portfolio showcases the different areas of geological
            investigation and mineral exploration that shape our work.
          </p>

        </div>
      </section>

      {/* PROJECT GRID */}
      <section className="px-6 pb-24 md:px-16 lg:px-24">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">

          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              className="group"
            >

              <div className="relative h-[320px] overflow-hidden bg-[#102B23] md:h-[420px]">

                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#102B23]/80 via-transparent to-transparent" />

                <span className="absolute left-6 top-6 text-sm text-white">
                  PROJECT {project.number}
                </span>

                <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between">

                  <div>
                    <p className="mb-2 text-xs uppercase tracking-[3px] text-[#C6A15B]">
                      {project.category}
                    </p>

                    <h3 className="font-[family-name:var(--font-playfair)] text-2xl text-white md:text-3xl">
                      {project.title}
                    </h3>
                  </div>

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#C6A15B] text-[#102B23] transition duration-300 group-hover:rotate-45">
                    <ArrowUpRight size={22} />
                  </div>

                </div>
              </div>

              <p className="mt-5 max-w-lg leading-7 text-[#4B554F]">
                {project.description}
              </p>

            </motion.article>
          ))}

        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#102B23] px-6 py-24 text-center md:px-16">
        <p className="mb-5 text-sm uppercase tracking-[4px] text-[#C6A15B]">
          Work With Us
        </p>

        <h2 className="mx-auto max-w-3xl font-[family-name:var(--font-playfair)] text-4xl leading-tight text-white md:text-5xl">
          Have a Project or Exploration Opportunity?
        </h2>

        <p className="mx-auto mt-6 max-w-xl leading-8 text-white/65">
          Let's start a conversation about your geological and mineral
          exploration interests.
        </p>

        <Link
          href="/contact"
          className="mt-9 inline-flex items-center gap-3 bg-[#C6A15B] px-8 py-4 text-sm font-semibold text-[#102B23] transition hover:bg-white"
        >
          Discuss a Project
          <ArrowRight size={18} />
        </Link>
      </section>

    </main>
  );
}