"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Gold Exploration",
    category: "Mineral Exploration",
    image: "/images/project-gold.jpg",
  },
  {
    number: "02",
    title: "Geological Surveying",
    category: "Geological Assessment",
    image: "/images/project-survey.jpg",
  },
  {
    number: "03",
    title: "Mineral Resources",
    category: "Resource Evaluation",
    image: "/images/project-mineral.jpg",
  },
];

export default function FeaturedProjects() {
  return (
    <section className="bg-[#F8F6F0] px-6 py-24 md:px-12 lg:px-20">

      <div className="mx-auto max-w-7xl">

        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[4px] text-[#C6A15B]">
              Our Work
            </p>

            <h2 className="max-w-xl font-[family-name:var(--font-playfair)] text-4xl text-[#102B23] md:text-5xl">
              Exploring Opportunities. Creating Value.
            </h2>
          </div>

          <Link
            href="/projects"
            className="flex w-fit items-center gap-2 border-b border-[#C6A15B] pb-2 text-sm font-semibold text-[#102B23] transition hover:text-[#C6A15B]"
          >
            View All Projects
            <ArrowUpRight size={18} />
          </Link>

        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

          {projects.map((project, index) => (
            <motion.div
              key={project.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group"
            >

              <div
                className="relative h-[350px] overflow-hidden bg-[#102B23] bg-cover bg-center"
                style={{ backgroundImage: `url(${project.image})` }}
              >

                <div className="absolute inset-0 bg-gradient-to-t from-[#102B23]/90 via-[#102B23]/10 to-transparent transition duration-500 group-hover:from-[#102B23]/70" />

                <span className="absolute left-6 top-6 text-sm text-white/80">
                  {project.number}
                </span>

                <div className="absolute bottom-7 left-6 right-6 flex items-end justify-between">

                  <div>
                    <p className="mb-2 text-xs uppercase tracking-[2px] text-[#C6A15B]">
                      {project.category}
                    </p>

                    <h3 className="font-[family-name:var(--font-playfair)] text-2xl text-white">
                      {project.title}
                    </h3>
                  </div>

                  <Link
                    href="/projects"
                    aria-label={`Explore ${project.title}`}
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C6A15B] text-[#102B23] transition duration-300 group-hover:rotate-45"
                  >
                    <ArrowUpRight size={20} />
                  </Link>

                </div>
              </div>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}