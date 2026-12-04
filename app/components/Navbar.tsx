"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Gold Mining", href: "/gold-mining" },
  { name: "Projects", href: "/projects" },
  { name: "Gallery", href: "/gallery" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="absolute top-0 left-0 w-full z-50 border-b border-white/15">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-16 h-24 flex items-center justify-between">

        {/* LOGO */}
        <Link href="/" className="flex items-center gap-3">
          <div className="w-11 h-11 border border-[#C6A15B] flex items-center justify-center">
            <span className="text-[#C6A15B] text-2xl font-serif">A</span>
          </div>

          <div>
            <h1 className="text-white text-lg md:text-xl tracking-[3px] font-serif">
              AURUM RIDGE
            </h1>
            <p className="text-[#C6A15B] text-[9px] tracking-[5px]">
              MINERALS
            </p>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-white/80 text-xs tracking-wider hover:text-[#C6A15B] transition-colors duration-300"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* CONTACT BUTTON */}
        <Link
          href="/contact"
          className="hidden lg:flex items-center gap-3 bg-[#C6A15B] text-[#102B23] px-6 py-4 text-xs tracking-widest hover:bg-white transition-colors duration-300"
        >
          GET IN TOUCH
          <ArrowUpRight size={16} />
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-white"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <div
        className={`lg:hidden absolute top-24 left-0 w-full bg-[#102B23] transition-all duration-300 ${
          isOpen
            ? "opacity-100 visible translate-y-0"
            : "opacity-0 invisible -translate-y-3"
        }`}
      >
        <div className="flex flex-col px-8 py-8 gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-white text-sm tracking-widest hover:text-[#C6A15B]"
            >
              {link.name}
            </Link>
          ))}

          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="bg-[#C6A15B] text-[#102B23] p-4 text-center text-xs tracking-widest"
          >
            GET IN TOUCH
          </Link>
        </div>
      </div>
    </nav>
  );
}