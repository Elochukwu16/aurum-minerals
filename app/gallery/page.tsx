"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const galleryImages = [
  {
    title: "Gold Mining Landscape",
    category: "Mining",
    image: "/images/gallery-1.jpg",
  },
  {
    title: "Geological Exploration",
    category: "Exploration",
    image: "/images/gallery-2.jpg",
  },
  {
    title: "Natural Gold Formation",
    category: "Minerals",
    image: "/images/gallery-3.jpg",
  },
  {
    title: "Mining Operations",
    category: "Mining",
    image: "/images/gallery-4.jpg",
  },
  {
    title: "Rock Formation",
    category: "Geology",
    image: "/images/gallery-5.jpg",
  },
  {
    title: "Mineral Investigation",
    category: "Exploration",
    image: "/images/gallery-6.jpg",
  },
  {
    title: "Earth's Natural Resources",
    category: "Minerals",
    image: "/images/gallery-7.jpg",
  },
  {
    title: "Geological Landscape",
    category: "Geology",
    image: "/images/gallery-8.jpg",
  },
];

const categories = ["All", "Mining", "Exploration", "Minerals", "Geology"];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredImages =
    activeCategory === "All"
      ? galleryImages
      : galleryImages.filter(
          (item) => item.category === activeCategory
        );

  return (
    <main className="bg-[#F8F6F0]">

      {/* HERO */}
      <section
        className="relative flex min-h-[85vh] items-center bg-cover bg-center px-6 pt-32 md:px-16 lg:px-24"
        style={{
          backgroundImage: "url('/images/gallery-hero.jpg')",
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
            Visual Stories
          </p>

          <h1 className="font-[family-name:var(--font-playfair)] text-5xl leading-tight text-white md:text-7xl">
            A World Beneath
            <span className="block text-[#C6A15B]">Our Feet.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-white/75 md:text-lg">
            Explore the beauty of geological landscapes, mineral formations
            and the world of exploration through our visual gallery.
          </p>
        </motion.div>
      </section>

      {/* GALLERY INTRO */}
      <section className="px-6 pb-12 pt-24 md:px-16 lg:px-24">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[4px] text-[#C6A15B]">
            The Gallery
          </p>

          <h2 className="font-[family-name:var(--font-playfair)] text-4xl text-[#102B23] md:text-5xl">
            Discover Through Images.
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-[#4B554F]">
            A visual collection inspired by mineral exploration, geological
            formations and the natural resources beneath the earth.
          </p>
        </div>
      </section>

      {/* CATEGORY FILTER */}
      <section className="px-6 pb-12 md:px-16 lg:px-24">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-3">

          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 text-sm font-medium transition ${
                activeCategory === category
                  ? "bg-[#102B23] text-white"
                  : "border border-[#102B23]/20 text-[#102B23] hover:bg-[#102B23] hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}

        </div>
      </section>

      {/* IMAGE GRID */}
      <section className="px-6 pb-24 md:px-16 lg:px-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {filteredImages.map((item, index) => (
            <motion.div
              key={item.image}
              layout
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group relative h-[320px] overflow-hidden bg-[#102B23]"
            >

              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#102B23]/90 via-transparent to-transparent opacity-80 transition group-hover:opacity-100" />

              <div className="absolute bottom-7 left-7">
                <p className="mb-2 text-xs uppercase tracking-[3px] text-[#C6A15B]">
                  {item.category}
                </p>

                <h3 className="font-[family-name:var(--font-playfair)] text-2xl text-white">
                  {item.title}
                </h3>
              </div>

            </motion.div>
          ))}

        </div>

        {filteredImages.length === 0 && (
          <p className="py-16 text-center text-[#4B554F]">
            No images found in this category.
          </p>
        )}
      </section>

      {/* BOTTOM SECTION */}
      <section className="bg-[#102B23] px-6 py-20 text-center md:px-16">
        <p className="mb-4 text-sm uppercase tracking-[4px] text-[#C6A15B]">
          Aurum Ridge Minerals
        </p>

        <h2 className="mx-auto max-w-2xl font-[family-name:var(--font-playfair)] text-4xl text-white md:text-5xl">
          Discovering Value Beneath the Earth.
        </h2>

      </section>

    </main>
  );
}