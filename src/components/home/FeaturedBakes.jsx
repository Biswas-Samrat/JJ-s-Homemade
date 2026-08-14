import React from "react";
import { ArrowUpRight } from "lucide-react";
import { categories } from "../../data/products";

function Card({ cat, index }) {
  const accents = [
    "bg-[#ffda32]",
    "bg-[#f47c32]",
    "bg-[#e7c5b2]",
    "bg-[#ffda32]",
  ];

  return (
    <article
      className={`group relative overflow-hidden rounded-[28px] border-[3px] border-[#2d1b16] ${accents[index % accents.length]} p-6 transition-all duration-300 hover:-translate-y-2`}
    >
      {/* Card Number */}
      <div className="flex items-start justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-[#2d1b16] bg-[#f8f3ed] text-sm font-black text-[#2d1b16]">
          {String(index + 1).padStart(2, "0")}
        </span>

        <ArrowUpRight
          size={25}
          strokeWidth={3}
          className="text-[#2d1b16] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </div>

      {/* Category */}
      <h3 className="mt-8 max-w-[220px] text-3xl font-black uppercase leading-[0.9] tracking-[-0.04em] text-[#2d1b16]">
        {cat.title}
      </h3>

      {/* Items */}
      <ul className="mt-6 space-y-2.5">
        {cat.items.slice(0, 4).map((item) => (
          <li
            key={item}
            className="flex items-start gap-2 text-sm font-bold leading-snug text-[#2d1b16]/80"
          >
            <span className="mt-[6px] h-2 w-2 shrink-0 rounded-full bg-[#2d1b16]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      {/* Bottom CTA */}
      <div className="mt-8">
        <a
          href="#prices"
          className="inline-flex items-center gap-2 rounded-full border-[3px] border-[#2d1b16] bg-[#f8f3ed] px-4 py-2.5 text-xs font-black uppercase tracking-wide text-[#2d1b16] transition-all duration-200 group-hover:bg-[#2d1b16] group-hover:text-[#f8f3ed]"
        >
          See Price List
          <ArrowUpRight size={15} strokeWidth={3} />
        </a>
      </div>

      {/* Decorative Shape */}
      <div className="pointer-events-none absolute -bottom-12 -right-12 h-28 w-28 rounded-full border-[3px] border-[#2d1b16]/10" />
    </article>
  );
}

export default function FeaturedBakes() {
  return (
    <section
      id="bakes"
      className="bg-[#d7a58d] px-4 py-12 sm:px-6 md:py-16 lg:px-8"
    >
      <div className="mx-auto max-w-[1536px]">
        {/* Main Section Container */}
        <div className="overflow-hidden rounded-[34px] border-[3px] border-[#2d1b16] bg-[#f8f3ed] px-5 py-10 sm:px-8 md:px-12 md:py-14 lg:px-16">
          {/* Heading */}
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="mb-4 inline-flex items-center rounded-full border-[3px] border-[#2d1b16] bg-[#ffda32] px-4 py-2">
                <span className="text-xs font-black uppercase tracking-wider text-[#2d1b16]">
                  Fresh From The Oven
                </span>
              </div>

              <h2 className="text-5xl font-black uppercase leading-[0.88] tracking-[-0.05em] text-[#2d1b16] sm:text-6xl md:text-7xl">
                SOMETHING
                <br />
                <span className="relative inline-block">
                  DELICIOUS
                  <span className="absolute -right-3 top-0 h-3 w-3 rounded-full bg-[#f47c32] sm:h-4 sm:w-4" />
                </span>
                <br />
                IS BAKING
              </h2>
            </div>

            <p className="max-w-md text-base font-semibold leading-relaxed text-[#2d1b16]/70 lg:pb-2">
              From classic cakes to savoury favourites, there’s a little
              something for everyone. Everything is homemade with care.
            </p>
          </div>

          {/* Category Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category, index) => (
              <Card key={category.id} cat={category} index={index} />
            ))}
          </div>

          {/* Bottom Statement */}
          <div className="mt-8 flex flex-col gap-4 rounded-[24px] border-[3px] border-[#2d1b16] bg-[#2d1b16] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-lg font-black uppercase leading-tight text-[#f8f3ed]">
              Homemade. Gluten Free. Made With Care.
            </p>

            <a
              href="#contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border-[3px] border-[#2d1b16] bg-[#ffda32] px-5 py-2.5 text-sm font-black uppercase text-[#2d1b16] transition-transform duration-200 hover:-translate-y-1"
            >
              Order Now
              <ArrowUpRight size={17} strokeWidth={3} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
