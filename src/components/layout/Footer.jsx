// import React from "react";
// import { Facebook, Instagram } from "lucide-react";

// export default function Footer() {
//   return (
//     <footer className="bg-cream mt-12">
//       <div className="container py-10">
//         <div className="flex flex-col md:flex-row md:justify-between gap-6">
//           <div>
//             <div className="text-lg font-semibold">JJ’s Homemades Bakes</div>
//             <div className="text-sm text-slate-700">
//               100% Gluten Free • Homemade With Care
//             </div>
//             <div className="mt-3 text-sm">+44 7858 142803</div>
//             <div className="text-sm">
//               <a
//                 href="mailto:jjglutenfreebakes@yahoo.com"
//                 className="text-teal"
//               >
//                 jjglutenfreebakes@yahoo.com
//               </a>
//             </div>
//             <div className="text-sm mt-2">Lakenheath, United Kingdom</div>
//           </div>
//           <div className="flex gap-8">
//             <div>
//               <div className="font-medium">Links</div>
//               <ul className="mt-2 space-y-1 text-sm">
//                 <li>
//                   <a href="#home" className="hover:text-teal">
//                     Home
//                   </a>
//                 </li>
//                 <li>
//                   <a href="#bakes" className="hover:text-teal">
//                     Our Bakes
//                   </a>
//                 </li>
//                 <li>
//                   <a href="#prices" className="hover:text-teal">
//                     Price List
//                   </a>
//                 </li>
//                 <li>
//                   <a href="#reviews" className="hover:text-teal">
//                     Reviews
//                   </a>
//                 </li>
//                 <li>
//                   <a href="#contact" className="hover:text-teal">
//                     Contact
//                   </a>
//                 </li>
//               </ul>
//             </div>
//             <div>
//               <div className="font-medium">Social</div>
//               <div className="mt-2 flex gap-3">
//                 <a href="#" aria-label="facebook">
//                   <Facebook />
//                 </a>
//                 <a href="#" aria-label="instagram">
//                   <Instagram />
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="text-center text-sm text-slate-600 mt-6">
//           © 2026 JJ’s Homemades Bakes. All rights reserved.
//         </div>
//       </div>
//     </footer>
//   );
// }
import React from "react";
import { Facebook, Instagram, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#d7a58d] px-4 sm:px-6 lg:px-8 pt-10 pb-5">
      <div className="mx-auto max-w-[1536px]">
        {/* Main Footer Card */}
        <div className="relative overflow-hidden rounded-[34px] border-[3px] border-[#2d1b16] bg-[#f8f3ed] px-6 py-10 sm:px-10 md:px-14 md:py-14 lg:px-16">
          {/* Decorative Circle */}
          <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#ffda32] opacity-80" />

          {/* Decorative Small Circle */}
          <div className="absolute bottom-[-35px] left-[-35px] h-28 w-28 rounded-full bg-[#f47c32]" />

          {/* Top Section */}
          <div className="relative z-10 grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr]">
            {/* Brand */}
            <div>
              <div className="mb-5 inline-flex items-center rounded-full border-[3px] border-[#2d1b16] bg-[#ffda32] px-5 py-2">
                <span className="text-sm font-black uppercase tracking-wide text-[#2d1b16]">
                  JJ's Homemades Bakes
                </span>
              </div>

              <h2 className="max-w-xl text-4xl font-black uppercase leading-[0.9] tracking-[-0.04em] text-[#2d1b16] sm:text-5xl md:text-6xl">
                BAKED WITH
                <br />
                <span className="relative inline-block">
                  LOVE.
                  <span className="absolute -right-2 top-1/2 h-2 w-2 rounded-full bg-[#f47c32]" />
                </span>
              </h2>

              <p className="mt-6 max-w-md text-base font-semibold leading-relaxed text-[#2d1b16]/75">
                100% gluten-free homemade bakes, made from scratch with care,
                passion and plenty of deliciousness.
              </p>

              {/* CTA */}
              <a
                href="#contact"
                className="mt-7 inline-flex items-center gap-3 rounded-full border-[3px] border-[#2d1b16] bg-[#ffda32] px-6 py-3.5 text-sm font-black uppercase text-[#2d1b16] shadow-[0_5px_0_#2d1b16] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_8px_0_#2d1b16]"
              >
                Start Baking
                <ArrowUpRight size={18} strokeWidth={3} />
              </a>
            </div>

            {/* Navigation */}
            <div>
              <h3 className="mb-5 text-sm font-black uppercase tracking-wider text-[#2d1b16]">
                Explore
              </h3>

              <ul className="space-y-3">
                {[
                  ["Home", "#home"],
                  ["Our Bakes", "#bakes"],
                  ["Price List", "#prices"],
                  ["Reviews", "#reviews"],
                  ["Contact", "#contact"],
                ].map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="group inline-flex items-center gap-2 text-lg font-black uppercase text-[#2d1b16] transition-colors hover:text-[#f47c32]"
                    >
                      {label}
                      <ArrowUpRight
                        size={15}
                        strokeWidth={3}
                        className="opacity-0 transition-all duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="mb-5 text-sm font-black uppercase tracking-wider text-[#2d1b16]">
                Say Hello
              </h3>

              <div className="space-y-4">
                <div>
                  <p className="mb-1 text-xs font-black uppercase tracking-wide text-[#2d1b16]/50">
                    Phone
                  </p>

                  <a
                    href="tel:+447858142803"
                    className="text-lg font-black text-[#2d1b16] hover:text-[#f47c32]"
                  >
                    +44 7858 142803
                  </a>
                </div>

                <div>
                  <p className="mb-1 text-xs font-black uppercase tracking-wide text-[#2d1b16]/50">
                    Email
                  </p>

                  <a
                    href="mailto:jjglutenfreebakes@yahoo.com"
                    className="break-all text-base font-bold text-[#2d1b16] hover:text-[#f47c32]"
                  >
                    jjglutenfreebakes@yahoo.com
                  </a>
                </div>

                <div>
                  <p className="mb-1 text-xs font-black uppercase tracking-wide text-[#2d1b16]/50">
                    Based In
                  </p>

                  <p className="text-base font-bold text-[#2d1b16]">
                    Lakenheath,
                    <br />
                    United Kingdom
                  </p>
                </div>
              </div>

              {/* Social Icons */}
              <div className="mt-7 flex gap-3">
                <a
                  href="#"
                  aria-label="Facebook"
                  className="flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-[#2d1b16] bg-[#ffda32] text-[#2d1b16] transition-all duration-200 hover:-translate-y-1 hover:bg-[#f47c32]"
                >
                  <Facebook size={19} strokeWidth={2.5} />
                </a>

                <a
                  href="#"
                  aria-label="Instagram"
                  className="flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-[#2d1b16] bg-[#ffda32] text-[#2d1b16] transition-all duration-200 hover:-translate-y-1 hover:bg-[#f47c32]"
                >
                  <Instagram size={19} strokeWidth={2.5} />
                </a>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="relative z-10 my-10 border-t-[3px] border-[#2d1b16]" />

          {/* Bottom */}
          <div className="relative z-10 flex flex-col gap-4 text-sm font-bold text-[#2d1b16] sm:flex-row sm:items-center sm:justify-between">
            <p>
              © 2026 JJ's Homemades Bakes.
              <span className="hidden sm:inline"> </span>
              All rights reserved.
            </p>

            <div className="flex flex-wrap gap-5 uppercase tracking-wide">
              <a href="#" className="hover:text-[#f47c32]">
                Privacy
              </a>
              <a href="#" className="hover:text-[#f47c32]">
                Terms
              </a>
            </div>
          </div>
        </div>

        {/* Tiny Brand Line */}
        <div className="px-2 pt-5 text-center">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#2d1b16]/70">
            Homemade • Gluten Free • Made With Care
          </p>
        </div>
      </div>
    </footer>
  );
}
