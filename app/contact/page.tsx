"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowUpRight,
  Send,
} from "lucide-react";

export default function ContactPage() {
  return (
    <main className="bg-[#F8F6F0]">

      {/* HERO SECTION */}
      <section className="relative flex min-h-[65vh] items-center overflow-hidden bg-[#102B23] px-6 pt-32 md:px-16">

        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{
              backgroundImage: "url('/images/contact-hero.jpg')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#102B23] via-[#102B23]/80 to-transparent" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-3xl"
        >
          <p className="mb-5 text-sm font-semibold uppercase tracking-[5px] text-[#C6A15B]">
            Get In Touch
          </p>

          <h1 className="font-serif text-5xl leading-tight text-[#F8F6F0] md:text-7xl">
            Let's Start a
            <span className="block text-[#C6A15B]">
              Conversation.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-white/70 md:text-lg">
            Have a project in mind or interested in exploring opportunities
            with us? We'd be glad to hear from you.
          </p>
        </motion.div>
      </section>

      {/* CONTACT SECTION */}
      <section className="px-6 py-24 md:px-16 lg:px-24">

        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-4 text-sm font-semibold uppercase tracking-[4px] text-[#C6A15B]">
              Contact Information
            </p>

            <h2 className="font-serif text-4xl leading-tight text-[#102B23] md:text-5xl">
              We're Here to
              <span className="block">Connect With You.</span>
            </h2>

            <p className="mt-6 max-w-lg leading-8 text-[#4B554F]">
              Whether you have questions about our geological services,
              mineral exploration or potential partnerships, our team
              welcomes your enquiry.
            </p>

            <div className="mt-12 space-y-8">

              {/* EMAIL */}
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#102B23] text-[#C6A15B]">
                  <Mail size={23} />
                </div>

                <div>
                  <h3 className="font-semibold text-[#102B23]">Email Us</h3>
                  <p className="mt-2 text-sm text-[#4B554F]">
                    Your company email address
                  </p>
                </div>
              </div>

              {/* PHONE */}
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#102B23] text-[#C6A15B]">
                  <Phone size={23} />
                </div>

                <div>
                  <h3 className="font-semibold text-[#102B23]">Call Us</h3>
                  <p className="mt-2 text-sm text-[#4B554F]">
                    Your business phone number
                  </p>
                </div>
              </div>

              {/* LOCATION */}
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#102B23] text-[#C6A15B]">
                  <MapPin size={23} />
                </div>

                <div>
                  <h3 className="font-semibold text-[#102B23]">Our Location</h3>
                  <p className="mt-2 text-sm text-[#4B554F]">
                    Company office address
                  </p>
                </div>
              </div>

              {/* HOURS */}
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#102B23] text-[#C6A15B]">
                  <Clock size={23} />
                </div>

                <div>
                  <h3 className="font-semibold text-[#102B23]">Working Hours</h3>
                  <p className="mt-2 text-sm text-[#4B554F]">
                    Monday – Friday
                  </p>
                </div>
              </div>

            </div>
          </motion.div>

          {/* RIGHT SIDE - CONTACT FORM */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-sm bg-white p-8 shadow-xl md:p-12"
          >
            <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-[#C6A15B]">
              Send an Enquiry
            </p>

            <h2 className="font-serif text-3xl text-[#102B23] md:text-4xl">
              How Can We Help?
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#4B554F]">
              Fill out the form below and tell us a little about what
              you're looking for.
            </p>

            <form className="mt-10 space-y-6">

              <div>
                <label className="mb-2 block text-sm font-medium text-[#202522]">
                  Full Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full border border-gray-200 bg-[#F8F6F0] px-4 py-4 text-sm outline-none transition focus:border-[#C6A15B]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#202522]">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="w-full border border-gray-200 bg-[#F8F6F0] px-4 py-4 text-sm outline-none transition focus:border-[#C6A15B]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#202522]">
                  Subject
                </label>

                <input
                  type="text"
                  placeholder="What is your enquiry about?"
                  className="w-full border border-gray-200 bg-[#F8F6F0] px-4 py-4 text-sm outline-none transition focus:border-[#C6A15B]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-[#202522]">
                  Your Message
                </label>

                <textarea
                  rows={5}
                  placeholder="Write your message here..."
                  className="w-full resize-none border border-gray-200 bg-[#F8F6F0] px-4 py-4 text-sm outline-none transition focus:border-[#C6A15B]"
                />
              </div>

              <button
                type="button"
                className="flex w-full items-center justify-center gap-3 bg-[#102B23] px-6 py-5 text-sm font-semibold uppercase tracking-widest text-white transition hover:bg-[#C6A15B] hover:text-[#102B23]"
              >
                Send Message
                <Send size={17} />
              </button>

            </form>
          </motion.div>

        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-[#102B23] px-6 py-20 text-center md:px-16">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[4px] text-[#C6A15B]">
          Aurum Ridge Minerals
        </p>

        <h2 className="mx-auto max-w-3xl font-serif text-3xl leading-tight text-white md:text-5xl">
          Discovering Value Beneath the Earth.
        </h2>

        <p className="mx-auto mt-5 max-w-xl leading-8 text-white/60">
          Building connections through geological knowledge,
          exploration and responsible mineral development.
        </p>

        <Link
          href="/services"
          className="mt-9 inline-flex items-center gap-3 border border-[#C6A15B] px-8 py-4 text-sm font-semibold uppercase tracking-widest text-[#C6A15B] transition hover:bg-[#C6A15B] hover:text-[#102B23]"
        >
          Explore Our Services
          <ArrowUpRight size={18} />
        </Link>
      </section>

    </main>
  );
}