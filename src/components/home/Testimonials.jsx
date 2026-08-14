import React from "react";
import { ArrowUpRight, Star } from "lucide-react";

const cards = [
  {
    quote: "Small batch, homemade and made with care.",
    meta: "100% Recommend • 43 reviews",
    name: "Happy Customer",
    type: "Customer Review",
    bg: "bg-[#ffda32]",
  },
  {
    quote: "Delicious savoury rolls — perfect for events.",
    meta: "Local favourite",
    name: "Happy Customer",
    type: "Customer Review",
    bg: "bg-[#f47c32]",
  },
  {
    quote: "Celiac-friendly bakes that actually taste great.",
    meta: "Trusted by customers",
    name: "Happy Customer",
    type: "Customer Review",
    bg: "bg-[#f8f3ed]",
  },
];

export default function Testimonials() {
  return (
    <section
      id="reviews"
      className="bg-[#d7a58d] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-[1536px]">
        {/* Main Container */}
        <div className="overflow-hidden rounded-[34px] border-[3px] border-[#2d1b16] bg-[#f8f3ed] px-6 py-10 sm:px-10 md:px-14 md:py-14 lg:px-16">
          {/* Header */}
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              {/* Small Label */}
              <div className="mb-5 inline-flex items-center rounded-full border-[3px] border-[#2d1b16] bg-[#ffda32] px-5 py-2">
                <span className="text-xs font-black uppercase tracking-wider text-[#2d1b16]">
                  Customer Love
                </span>
              </div>

              {/* Main Heading */}
              <h2 className="text-5xl font-black uppercase leading-[0.88] tracking-[-0.05em] text-[#2d1b16] sm:text-6xl md:text-7xl lg:text-8xl">
                PEOPLE
                <br />
                <span className="relative inline-block">
                  LOVE
                  <span className="ml-3 inline-block text-[#f47c32]">OUR</span>
                </span>
                <br />
                BAKES.
              </h2>
            </div>

            {/* Description */}
            <div className="max-w-sm lg:pb-2">
              <p className="text-base font-bold leading-relaxed text-[#2d1b16]/75 sm:text-lg">
                From homemade treats to delicious savoury bakes, here's what our
                customers have to say about JJ's Homemades Bakes.
              </p>
            </div>
          </div>

          {/* Reviews */}
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {cards.map((card, index) => (
              <article
                key={index}
                className={`group relative overflow-hidden rounded-[26px] border-[3px] border-[#2d1b16] ${card.bg} p-6 shadow-[0_6px_0_#2d1b16] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_12px_0_#2d1b16] sm:p-7`}
              >
                {/* Decorative Quote */}
                <div className="absolute right-5 top-1 text-[100px] font-black leading-none text-[#2d1b16]/10">
                  “
                </div>

                {/* Stars */}
                <div className="relative z-10 flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={17}
                      fill="currentColor"
                      strokeWidth={2.5}
                      className="text-[#2d1b16]"
                    />
                  ))}
                </div>

                {/* Quote */}
                <div className="relative z-10 mt-8 min-h-[150px]">
                  <p className="text-2xl font-black leading-[1.05] tracking-[-0.02em] text-[#2d1b16] sm:text-[27px]">
                    “{card.quote}”
                  </p>
                </div>

                {/* Bottom */}
                <div className="relative z-10 mt-7 border-t-[2px] border-[#2d1b16]/30 pt-5">
                  <p className="text-xs font-black uppercase tracking-wider text-[#2d1b16]/60">
                    {card.type}
                  </p>

                  <p className="mt-1 text-sm font-black text-[#2d1b16]">
                    {card.name}
                  </p>

                  <p className="mt-2 text-sm font-bold text-[#2d1b16]/70">
                    {card.meta}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-10 flex flex-col gap-5 border-t-[3px] border-[#2d1b16] pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-2xl font-black uppercase tracking-[-0.02em] text-[#2d1b16]">
                Want to see more?
              </p>

              <p className="mt-1 text-sm font-semibold text-[#2d1b16]/65">
                Check out what our customers are saying on Facebook.
              </p>
            </div>

            <a
              href="#"
              className="group inline-flex w-fit items-center gap-3 rounded-full border-[3px] border-[#2d1b16] bg-[#ffda32] px-6 py-3.5 text-sm font-black uppercase text-[#2d1b16] shadow-[0_5px_0_#2d1b16] transition-all duration-200 hover:-translate-y-1 hover:bg-[#f47c32] hover:shadow-[0_8px_0_#2d1b16]"
            >
              See More Reviews
              <ArrowUpRight
                size={18}
                strokeWidth={3}
                className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
