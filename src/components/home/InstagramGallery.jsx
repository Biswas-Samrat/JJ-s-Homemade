import React from "react";
import { Instagram, ArrowUpRight } from "lucide-react";

const imgs = [
  "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGJha2VyeXxlbnwwfHwwfHx8MA%3D%3D",
  "https://images.unsplash.com/photo-1483695028939-5bb13f8648b0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGJha2VyeXxlbnwwfHwwfHx8MA%3D%3D",
  "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8YmFrZXJ5fGVufDB8fDB8fHww",
  "https://plus.unsplash.com/premium_photo-1713447395823-2e0b40b75a89?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmFrZXJ5fGVufDB8fDB8fHww",
];

export default function InstagramGallery() {
  return (
    <section className="bg-[#d7a58d] px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-[1536px]">
        {/* Main Card */}
        <div className="relative overflow-hidden rounded-[34px] border-[3px] border-[#2d1b16] bg-[#f8f3ed] px-5 py-10 sm:px-8 md:px-12 lg:px-16 lg:py-14">
          {/* Decorative Background Shapes */}
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#ffda32]" />

          <div className="absolute -bottom-12 -left-12 h-36 w-36 rounded-full bg-[#f47c32]" />

          {/* Header */}
          <div className="relative z-10 mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              {/* Small Label */}
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border-[3px] border-[#2d1b16] bg-[#ffda32] px-4 py-2">
                <Instagram size={16} strokeWidth={3} />
                <span className="text-xs font-black uppercase tracking-wide">
                  From Our Kitchen
                </span>
              </div>

              {/* Main Heading */}
              <h2 className="max-w-3xl text-4xl font-black uppercase leading-[0.9] tracking-[-0.04em] text-[#2d1b16] sm:text-5xl md:text-6xl">
                SEE WHAT'S
                <br />
                <span className="relative inline-block">
                  BAKING
                  <span className="absolute -right-3 top-0 h-3 w-3 rounded-full bg-[#f47c32] sm:h-4 sm:w-4" />
                </span>
              </h2>

              <p className="mt-5 max-w-lg text-base font-semibold leading-relaxed text-[#2d1b16]/70">
                Fresh bakes, behind-the-scenes moments and all the delicious
                things happening at JJ's Homemades Bakes.
              </p>
            </div>

            {/* Instagram Handle */}
            <div className="relative z-10 shrink-0">
              <p className="mb-2 text-xs font-black uppercase tracking-widest text-[#2d1b16]/50">
                Follow along
              </p>

              <a
                href="#"
                className="group inline-flex items-center gap-2 text-xl font-black text-[#2d1b16] transition-colors hover:text-[#f47c32] sm:text-2xl"
              >
                @jjshomemadebakes
                <ArrowUpRight
                  size={21}
                  strokeWidth={3}
                  className="transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>

          {/* Instagram Grid */}
          <div className="relative z-10 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {imgs.map((src, index) => (
              <a
                href="#"
                key={index}
                className="group relative overflow-hidden rounded-[22px] border-[3px] border-[#2d1b16] bg-[#ffda32]"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={src}
                    alt={`JJ's Homemades Bakes Instagram post ${index + 1}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-[#2d1b16]/0 transition-all duration-300 group-hover:bg-[#2d1b16]/45">
                  <div className="flex h-12 w-12 scale-75 items-center justify-center rounded-full bg-[#ffda32] opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                    <Instagram
                      size={21}
                      strokeWidth={3}
                      className="text-[#2d1b16]"
                    />
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="relative z-10 mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="h-3 w-3 rounded-full bg-[#f47c32]" />

              <p className="text-sm font-black uppercase tracking-wide text-[#2d1b16]">
                Fresh from the feed
              </p>
            </div>

            <a
              href="#"
              className="inline-flex w-fit items-center gap-3 rounded-full border-[3px] border-[#2d1b16] bg-[#ffda32] px-6 py-3.5 text-sm font-black uppercase text-[#2d1b16] shadow-[0_5px_0_#2d1b16] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_8px_0_#2d1b16]"
            >
              Follow on Instagram
              <Instagram size={18} strokeWidth={3} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
