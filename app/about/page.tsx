"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Compass, Mountain, ShieldCheck } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="bg-[#F8F6F0]">

      {/* ABOUT HERO */}
      <section
        className="relative flex min-h-[75vh] bg-[#102B23] items-center bg-cover bg-center px-6 pt-32 md:px-16 lg:px-24"
        style={{
          backgroundImage: "url('/images/about-hero.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-[#102B23]/75" />

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-3xl"
        >
          <p className="mb-6 text-sm uppercase tracking-[5px] text-[#C6A15B]">
            About Aurum Ridge Minerals
          </p>

          <h1 className="font-[family-name:var(--font-playfair)] text-5xl leading-tight text-white md:text-7xl">
            Understanding the Earth.
            <span className="block text-[#C6A15B]">
              Unlocking Its Value.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-white/80 md:text-lg">
            We are focused on geological exploration, mineral resource
            discovery and responsible approaches to mining.
          </p>
        </motion.div>
      </section>

      {/* OUR STORY */}
      <section className="px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[4px] text-[#C6A15B]">
              Who We Are
            </p>

            <h2 className="font-[family-name:var(--font-playfair)] text-4xl leading-tight text-[#102B23] md:text-5xl">
              A Deeper Understanding of Mineral Resources
            </h2>

            <p className="mt-7 leading-8 text-[#4B554F]">
              Aurum Ridge Minerals is built around the possibilities beneath
              the earth's surface. Our focus is on geological surveying,
              mineral exploration and the evaluation of natural resources.
            </p>

            <p className="mt-5 leading-8 text-[#4B554F]">
              We believe that successful exploration begins with knowledge,
              careful assessment and a clear understanding of the geological
              environment.
            </p>

            <Link
              href="/services"
              className="mt-9 inline-flex items-center gap-3 bg-[#102B23] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#C6A15B] hover:text-[#102B23]"
            >
              Explore Our Services
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="relative">
            <img
              src="/images/about-geology.jpg"
              alt="Geological landscape"
              className="h-[450px] w-full object-cover"
            />

            <div className="absolute -bottom-6 -left-6 hidden bg-[#C6A15B] p-8 md:block">
              <Mountain size={38} className="text-[#102B23]" />
              <p className="mt-3 font-[family-name:var(--font-playfair)] text-xl text-[#102B23]">
                Driven by Discovery
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* OUR PURPOSE */}
      <section className="bg-[#102B23] px-6 py-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-7xl">

          <div className="max-w-2xl">
            <p className="mb-4 text-sm uppercase tracking-[4px] text-[#C6A15B]">
              Our Purpose
            </p>

            <h2 className="font-[family-name:var(--font-playfair)] text-4xl text-white md:text-5xl">
              Guided by Knowledge. Grounded in Responsibility.
            </h2>
          </div>

          <div className="mt-16 grid gap-12 md:grid-cols-3">

            <div className="border-t border-white/20 pt-8">
              <Compass size={35} className="text-[#C6A15B]" />

              <h3 className="mt-6 font-[family-name:var(--font-playfair)] text-2xl text-white">
                Our Mission
              </h3>

              <p className="mt-4 leading-7 text-white/65">
                To support mineral exploration through informed geological
                assessment, thoughtful planning and technical understanding.
              </p>
            </div>

            <div className="border-t border-white/20 pt-8">
              <Mountain size={35} className="text-[#C6A15B]" />

              <h3 className="mt-6 font-[family-name:var(--font-playfair)] text-2xl text-white">
                Our Vision
              </h3>

              <p className="mt-4 leading-7 text-white/65">
                To represent a forward-looking approach to mineral discovery
                and the responsible development of natural resources.
              </p>
            </div>

            <div className="border-t border-white/20 pt-8">
              <ShieldCheck size={35} className="text-[#C6A15B]" />

              <h3 className="mt-6 font-[family-name:var(--font-playfair)] text-2xl text-white">
                Our Values
              </h3>

              <p className="mt-4 leading-7 text-white/65">
                We value integrity, careful assessment, environmental
                responsibility and meaningful professional collaboration.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 py-24 text-center md:px-16">
        <p className="mb-4 text-sm uppercase tracking-[4px] text-[#C6A15B]">
          Let's Connect
        </p>

        <h2 className="mx-auto max-w-2xl font-[family-name:var(--font-playfair)] text-4xl text-[#102B23] md:text-5xl">
          Discover What Lies Beneath.
        </h2>

        <p className="mx-auto mt-6 max-w-xl leading-7 text-[#4B554F]">
          Have a question or want to discuss an exploration opportunity?
          We'd be glad to hear from you.
        </p>

        <Link
          href="/contact"
          className="mt-8 inline-flex items-center gap-3 bg-[#102B23] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#C6A15B] hover:text-[#102B23]"
        >
          Contact Us
          <ArrowRight size={18} />
        </Link>
      </section>

    </main>
  );
}