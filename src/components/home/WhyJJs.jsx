// import React from "react";
// import SectionHeading from "../ui/SectionHeading";
// import { Check } from "lucide-react";

// export default function WhyJJs() {
//   return (
//     <section id="why" className="container py-12">
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
//         <div>
//           <img
//             src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3&s=2c2b5e6d7fb9f5c4c6b0c9f7a9f8e3a1"
//             alt="Baked goods"
//             className="rounded-lg shadow-md object-cover w-full h-72"
//             loading="lazy"
//           />
//         </div>
//         <div>
//           <SectionHeading title="Baked at Home. Made With Care." subtitle="" />
//           <p className="mt-4 text-slate-700">
//             JJ’s Homemades Bakes is a small, home-based bakery in Lakenheath
//             focused on 100% gluten-free baking. We create small-batch savoury
//             and sweet bakes with attention to detail and celiac-conscious
//             preparation.
//           </p>
//           <ul className="mt-4 space-y-2">
//             {[
//               "100% gluten-free",
//               "Small-batch homemade baking",
//               "Savoury & sweet options",
//               "Local Lakenheath bakery",
//               "Made with care",
//             ].map((i) => (
//               <li key={i} className="flex items-start gap-3">
//                 <Check className="text-teal mt-1" size={18} />
//                 <span className="text-slate-700">{i}</span>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </div>
//     </section>
//   );
// }
import React from "react";
import { Check, ArrowUpRight } from "lucide-react";

export default function WhyJJs() {
  const features = [
    "100% gluten-free",
    "Small-batch homemade baking",
    "Savoury & sweet options",
    "Local Lakenheath bakery",
    "Made with care",
  ];

  return (
    <section
      id="why"
      className="bg-[#d7a58d] px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-[1536px]">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          {/* ================= IMAGE SIDE ================= */}
          <div className="relative">
            {/* Yellow decorative shape */}
            <div className="absolute -right-3 -top-3 z-0 h-24 w-24 rounded-full bg-[#ffda32] sm:-right-5 sm:-top-5 sm:h-32 sm:w-32" />

            {/* Orange decorative shape */}
            <div className="absolute -bottom-4 -left-4 z-0 h-20 w-20 rounded-full bg-[#f47c32] sm:-bottom-6 sm:-left-6 sm:h-28 sm:w-28" />

            {/* Image Card */}
            <div className="relative z-10 overflow-hidden rounded-[32px] border-[3px] border-[#2d1b16] bg-[#f8f3ed] shadow-[8px_8px_0_#2d1b16]">
              <img
                src="https://plus.unsplash.com/premium_photo-1720070416636-0e5ef67d3862?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGJha2VyeXxlbnwwfHwwfHx8MA%3D%3D"
                alt="Fresh homemade baked goods"
                className="h-[420px] w-full object-cover sm:h-[500px] lg:h-[560px]"
                loading="lazy"
              />

              {/* Image Badge */}
              <div className="absolute left-5 top-5 rounded-full border-[3px] border-[#2d1b16] bg-[#ffda32] px-4 py-2 sm:left-7 sm:top-7">
                <span className="text-xs font-black uppercase tracking-wide text-[#2d1b16]">
                  100% Gluten Free
                </span>
              </div>

              {/* Bottom Image Label */}
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border-[3px] border-[#2d1b16] bg-[#f8f3ed] p-4 sm:bottom-7 sm:left-7 sm:right-7 sm:p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-black uppercase tracking-wider text-[#2d1b16]/50">
                      Homemade
                    </p>
                    <p className="mt-1 text-lg font-black uppercase text-[#2d1b16] sm:text-xl">
                      Made With Care
                    </p>
                  </div>

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f47c32] text-[#2d1b16]">
                    <ArrowUpRight size={20} strokeWidth={3} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ================= CONTENT SIDE ================= */}
          <div className="relative">
            {/* Eyebrow */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border-[3px] border-[#2d1b16] bg-[#ffda32] px-4 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#f47c32]" />

              <span className="text-xs font-black uppercase tracking-wider text-[#2d1b16]">
                Why JJ's?
              </span>
            </div>

            {/* Heading */}
            <h2 className="max-w-2xl text-5xl font-black uppercase leading-[0.88] tracking-[-0.045em] text-[#2d1b16] sm:text-6xl lg:text-7xl">
              BAKED AT HOME.
              <br />
              <span className="text-[#f47c32]">MADE WITH CARE.</span>
            </h2>

            {/* Description */}
            <p className="mt-7 max-w-xl text-base font-semibold leading-relaxed text-[#2d1b16]/75 sm:text-lg">
              JJ’s Homemades Bakes is a small, home-based bakery in Lakenheath
              focused on delicious 100% gluten-free baking.
            </p>

            <p className="mt-4 max-w-xl text-base font-semibold leading-relaxed text-[#2d1b16]/75 sm:text-lg">
              Every bake is made in small batches, with attention to detail and
              plenty of care — from savoury favourites to sweet treats.
            </p>

            {/* Features */}
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {features.map((item, index) => (
                <div
                  key={item}
                  className={`group flex items-center gap-3 rounded-2xl border-[3px] border-[#2d1b16] px-4 py-3.5 transition-all duration-200 hover:-translate-y-1 ${
                    index === 0
                      ? "bg-[#ffda32] shadow-[4px_4px_0_#2d1b16]"
                      : "bg-[#f8f3ed]"
                  }`}
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2d1b16] text-[#ffda32]">
                    <Check size={17} strokeWidth={3.5} />
                  </div>

                  <span className="text-sm font-black uppercase leading-tight text-[#2d1b16]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#bakes"
                className="inline-flex items-center gap-3 rounded-full border-[3px] border-[#2d1b16] bg-[#2d1b16] px-6 py-3.5 text-sm font-black uppercase text-[#f8f3ed] transition-all duration-200 hover:-translate-y-1 hover:bg-[#f47c32]"
              >
                Discover Our Bakes
                <ArrowUpRight size={18} strokeWidth={3} />
              </a>

              <span className="text-xs font-black uppercase tracking-wider text-[#2d1b16]/60">
                Homemade • Small Batch
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
