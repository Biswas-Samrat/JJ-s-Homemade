import React, { useState } from "react";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import { prices } from "../../data/prices";

function Category({ number, title, items, minimum }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`group overflow-hidden rounded-[24px] border-[3px] border-[#2d1b16] bg-[#f8f3ed] transition-all duration-300 ${
        open
          ? "shadow-[6px_6px_0_#2d1b16]"
          : "hover:-translate-y-1 hover:shadow-[5px_5px_0_#2d1b16]"
      }`}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center gap-4 px-5 py-5 text-left sm:px-6"
      >
        {/* Number */}
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[3px] border-[#2d1b16] text-sm font-black transition-colors ${
            open ? "bg-[#f47c32]" : "bg-[#ffda32]"
          }`}
        >
          {String(number).padStart(2, "0")}
        </div>

        {/* Title */}
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-black uppercase leading-tight tracking-[-0.02em] text-[#2d1b16] sm:text-xl">
            {title}
          </h3>

          {minimum && (
            <span className="mt-1 inline-block text-xs font-black uppercase tracking-wide text-[#2d1b16]/50">
              {minimum}
            </span>
          )}
        </div>

        {/* Chevron */}
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[3px] border-[#2d1b16] transition-all duration-300 ${
            open
              ? "rotate-180 bg-[#2d1b16] text-[#f8f3ed]"
              : "bg-white text-[#2d1b16]"
          }`}
        >
          <ChevronDown size={19} strokeWidth={3} />
        </div>
      </button>

      {/* Items */}
      <div
        className={`grid transition-[grid-template-rows] duration-300 ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t-[3px] border-[#2d1b16] px-5 pb-5 pt-3 sm:px-6">
            <div className="space-y-0">
              {items.map((item, index) => (
                <div
                  key={item.name}
                  className={`flex items-center justify-between gap-4 py-4 ${
                    index !== items.length - 1
                      ? "border-b-2 border-[#2d1b16]/10"
                      : ""
                  }`}
                >
                  <span className="pr-4 text-sm font-bold leading-snug text-[#2d1b16] sm:text-base">
                    {item.name}
                  </span>

                  <span className="shrink-0 rounded-full bg-[#ffda32] px-3 py-1.5 text-sm font-black text-[#2d1b16]">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PriceList() {
  return (
    <section
      id="prices"
      className="bg-[#d7a58d] px-4 py-16 sm:px-6 md:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-[1536px]">
        {/* Main Cream Container */}
        <div className="relative overflow-hidden rounded-[34px] border-[3px] border-[#2d1b16] bg-[#f8f3ed] px-5 py-10 sm:px-8 md:px-12 md:py-14 lg:px-16">
          {/* Decorative Background Shape */}
          <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#ffda32]" />

          <div className="absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-[#f47c32]" />

          {/* Header */}
          <div className="relative z-10 mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              {/* Eyebrow */}
              <div className="mb-4 inline-flex items-center rounded-full border-[3px] border-[#2d1b16] bg-[#ffda32] px-4 py-2">
                <span className="text-xs font-black uppercase tracking-[0.15em] text-[#2d1b16]">
                  Sweet things ahead
                </span>
              </div>

              {/* Heading */}
              <h2 className="text-5xl font-black uppercase leading-[0.88] tracking-[-0.05em] text-[#2d1b16] sm:text-6xl md:text-7xl lg:text-8xl">
                PRICE
                <br />
                <span className="relative inline-block">
                  LIST
                  <span className="absolute -right-5 top-1/2 hidden h-3 w-3 rounded-full bg-[#f47c32] sm:block" />
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-base font-semibold leading-relaxed text-[#2d1b16]/70 sm:text-lg">
                From celebration cakes to homemade treats, choose your
                favourites and let JJ take care of the baking.
              </p>
            </div>

            {/* Side Badge */}
            <div className="relative z-10 shrink-0">
              <div className="rotate-2 rounded-[20px] border-[3px] border-[#2d1b16] bg-[#f47c32] px-5 py-4 shadow-[5px_5px_0_#2d1b16]">
                <p className="text-xs font-black uppercase tracking-wide text-[#2d1b16]/70">
                  Homemade
                </p>
                <p className="text-xl font-black uppercase text-[#2d1b16]">
                  100% Gluten Free
                </p>
              </div>
            </div>
          </div>

          {/* Price Categories */}
          <div className="relative z-10 grid gap-5 md:grid-cols-2">
            <Category
              number={1}
              title="Large Cakes"
              items={prices.largeCakes}
            />

            <Category
              number={2}
              title="Traybake 10 × 8"
              items={prices.traybakes}
            />

            <Category
              number={3}
              title="Mini Loaves"
              minimum="Minimum order: 4"
              items={prices.miniLoaves}
            />

            <Category
              number={4}
              title="Individual Sweet"
              minimum="Minimum order: 4"
              items={prices.individualSweet}
            />

            <Category
              number={5}
              title="Individual Savoury"
              minimum="Minimum order: 2"
              items={prices.individualSavoury}
            />

            <Category
              number={6}
              title="Individual Pies"
              minimum="Minimum order: 2"
              items={prices.pies}
            />
          </div>

          {/* Bottom CTA / Note */}
          <div className="relative z-10 mt-8 flex flex-col gap-5 rounded-[22px] border-[3px] border-[#2d1b16] bg-[#2d1b16] p-5 text-[#f8f3ed] sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <p className="text-sm font-black uppercase tracking-wide text-[#ffda32]">
                Good to know
              </p>

              <p className="mt-1 max-w-2xl text-sm font-semibold leading-relaxed text-[#f8f3ed]/80">
                Minimum order quantities apply. For full bespoke orders or
                anything a little different, contact JJ directly.
              </p>
            </div>

            <a
              href="#contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border-[3px] border-[#2d1b16] bg-[#ffda32] px-5 py-3 text-sm font-black uppercase text-[#2d1b16] shadow-[4px_4px_0_#f47c32] transition-all duration-200 hover:-translate-y-1"
            >
              Contact JJ
              <ArrowUpRight size={17} strokeWidth={3} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
