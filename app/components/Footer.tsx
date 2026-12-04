import Link from "next/link";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Gold Mining", href: "/gold-mining" },
  { name: "Projects", href: "/projects" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact Us", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#102B23] text-[#F8F6F0]">

      {/* Main Footer */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 md:grid-cols-2 lg:grid-cols-4 lg:px-16">

        {/* Brand */}
        <div className="lg:col-span-2">
          <Link href="/" className="inline-block">
            <h2 className="font-serif text-3xl font-bold tracking-wide">
              AURUM RIDGE
              <span className="block text-[#C6A15B]">
                MINERALS
              </span>
            </h2>
          </Link>

          <p className="mt-6 max-w-md text-sm leading-8 text-white/60">
            Discovering Value Beneath the Earth. Driven by geological
            knowledge, mineral exploration and responsible resource
            development.
          </p>

          <div className="mt-8 flex gap-4">
  {["f", "ig", "in"].map((social, index) => (
    <a
      key={index}
      href="#"
      aria-label={["Facebook", "Instagram", "LinkedIn"][index]}
      className="flex h-11 w-11 items-center justify-center border border-white/20 text-sm font-bold text-[#C6A15B] transition duration-300 hover:border-[#C6A15B] hover:bg-[#C6A15B] hover:text-[#102B23]"
    >
      {social}
    </a>
  ))}
</div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-8 text-sm font-bold uppercase tracking-[3px] text-[#C6A15B]">
            Quick Links
          </h3>

          <ul className="space-y-5">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="group flex items-center gap-2 text-sm text-white/60 transition hover:text-[#C6A15B]"
                >
                  {link.name}
                  <ArrowUpRight
                    size={14}
                    className="opacity-0 transition group-hover:opacity-100"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="mb-8 text-sm font-bold uppercase tracking-[3px] text-[#C6A15B]">
            Get In Touch
          </h3>

          <div className="space-y-6">

            <div className="flex items-start gap-4">
              <Mail className="mt-1 shrink-0 text-[#C6A15B]" size={19} />
              <p className="text-sm leading-7 text-white/60">
                Company Email
              </p>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="mt-1 shrink-0 text-[#C6A15B]" size={19} />
              <p className="text-sm leading-7 text-white/60">
                Business Phone
              </p>
            </div>

            <div className="flex items-start gap-4">
              <MapPin className="mt-1 shrink-0 text-[#C6A15B]" size={19} />
              <p className="text-sm leading-7 text-white/60">
                Office Location
              </p>
            </div>

          </div>

          <Link
            href="/contact"
            className="mt-9 inline-flex items-center gap-3 border-b border-[#C6A15B] pb-2 text-sm font-semibold text-[#C6A15B] transition-all hover:gap-5"
          >
            Contact Our Team
            <ArrowUpRight size={17} />
          </Link>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-6 py-7 text-center md:flex-row md:items-center md:px-16 md:text-left">

          <p className="text-xs text-white/40">
           © 2026 Aurum Ridge Minerals.
            All rights reserved.
          </p>

          <p className="text-xs tracking-widest text-white/40">
            DISCOVERING VALUE BENEATH THE EARTH.
          </p>

        </div>
      </div>

    </footer>
  );
}