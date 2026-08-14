// import React, { useState } from "react";
// import { ChevronDown, Menu, X } from "lucide-react";
// import logoImage from "../../public/logo for JJ.png";

// const navItems = [
//   { label: "Cake", hasChevron: true },
//   { label: "Bakery", hasChevron: true },
//   { label: "About Us" },
//   { label: "Cookies", hasChevron: true },
//   { label: "Contact" },
// ];

// export default function Navbar() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   return (
//     <header className="relative z-50 px-4 pt-3 sm:px-6 sm:pt-4 lg:px-8">
//       <div className="mx-auto max-w-[1280px]">
//         {/* =====================================================
//             NAVBAR
//             Mobile: white rounded navbar like reference
//             Desktop: existing design
//         ====================================================== */}
//         <div
//           className="
//             flex
//             min-h-[58px]
//             items-center
//             justify-between
//             rounded-[1.4rem]
//             bg-white
//             px-5
//             sm:min-h-[64px]
//             sm:px-7
//             lg:min-h-[68px]
//             lg:rounded-[1.5rem]
//             lg:bg-[#f7f0e9]
//             lg:px-9
//           "
//         >
//           {/* Logo */}
//           <a
//             href="#home"
//             className="flex shrink-0 items-center"
//             aria-label="ROLLIN. Home"
//           >
//             <img
//               src={logoImage}
//               alt="ROLLIN."
//               className="
//                 h-8
//                 w-auto
//                 object-contain
//                 sm:h-9
//                 lg:h-11
//               "
//             />
//           </a>

//           {/* =================================================
//               DESKTOP NAVIGATION
//           ================================================== */}
//           <nav className="hidden items-center gap-7 lg:flex xl:gap-8">
//             {navItems.map((item) => (
//               <a
//                 key={item.label}
//                 href="#"
//                 className="
//                   group
//                   inline-flex
//                   items-center
//                   gap-1.5
//                   text-[0.72rem]
//                   font-black
//                   uppercase
//                   tracking-[-0.02em]
//                   text-[#2d1d16]
//                   transition-opacity
//                   hover:opacity-60
//                 "
//               >
//                 <span>{item.label}</span>

//                 {item.hasChevron && (
//                   <ChevronDown
//                     className="
//                       h-3.5
//                       w-3.5
//                       stroke-[3]
//                       transition-transform
//                       group-hover:translate-y-0.5
//                     "
//                   />
//                 )}
//               </a>
//             ))}
//           </nav>

//           {/* =================================================
//               RIGHT SIDE
//           ================================================== */}
//           <div className="flex items-center gap-3">
//             {/* Desktop CTA */}
//             <button
//               type="button"
//               className="
//                 hidden
//                 rounded-full
//                 border-[2.5px]
//                 border-[#2d1d16]
//                 bg-[#f5d632]
//                 px-5
//                 py-2.5
//                 text-[0.72rem]
//                 font-black
//                 uppercase
//                 tracking-[-0.03em]
//                 text-[#2d1d16]
//                 shadow-[0_3px_0_#2d1d16]
//                 transition-all
//                 hover:-translate-y-0.5
//                 hover:shadow-[0_4px_0_#2d1d16]
//                 active:translate-y-0.5
//                 active:shadow-[0_1px_0_#2d1d16]
//                 lg:inline-flex
//               "
//             >
//               Start Baking
//             </button>

//             {/* Mobile Menu Button */}
//             <button
//               type="button"
//               aria-label={isMenuOpen ? "Close menu" : "Open menu"}
//               aria-expanded={isMenuOpen}
//               onClick={() => setIsMenuOpen((prev) => !prev)}
//               className="
//                 flex
//                 h-9
//                 w-9
//                 items-center
//                 justify-center
//                 rounded-full
//                 text-[#2d1d16]
//                 transition-transform
//                 hover:-translate-y-0.5
//                 sm:h-10
//                 sm:w-10
//                 lg:hidden
//               "
//             >
//               {isMenuOpen ? (
//                 <X className="h-5 w-5 stroke-[3]" />
//               ) : (
//                 <Menu className="h-5 w-5 stroke-[3]" />
//               )}
//             </button>
//           </div>
//         </div>

//         {/* =====================================================
//             MOBILE MENU
//         ====================================================== */}
//         <div
//           className={`
//             overflow-hidden
//             transition-all
//             duration-300
//             lg:hidden
//             ${
//               isMenuOpen
//                 ? "mt-2 max-h-[500px] opacity-100"
//                 : "max-h-0 opacity-0"
//             }
//           `}
//         >
//           <div
//             className="
//               rounded-[1.4rem]
//               bg-white
//               p-5
//               shadow-[0_10px_25px_rgba(45,29,22,0.08)]
//             "
//           >
//             <nav className="flex flex-col">
//               {navItems.map((item) => (
//                 <a
//                   key={item.label}
//                   href="#"
//                   onClick={() => setIsMenuOpen(false)}
//                   className="
//                     flex
//                     items-center
//                     justify-between
//                     border-b
//                     border-[#2d1d16]/10
//                     py-4
//                     text-sm
//                     font-black
//                     uppercase
//                     tracking-[-0.02em]
//                     text-[#2d1d16]
//                     last:border-b-0
//                   "
//                 >
//                   <span>{item.label}</span>

//                   {item.hasChevron && (
//                     <ChevronDown className="h-4 w-4 stroke-[3]" />
//                   )}
//                 </a>
//               ))}
//             </nav>

//             <button
//               type="button"
//               className="
//                 mt-4
//                 w-full
//                 rounded-full
//                 border-[2.5px]
//                 border-[#2d1d16]
//                 bg-[#f5d632]
//                 px-5
//                 py-3
//                 text-sm
//                 font-black
//                 uppercase
//                 text-[#2d1d16]
//                 shadow-[0_3px_0_#2d1d16]
//               "
//             >
//               Start Baking
//             </button>
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// }
import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import logoImage from "../../public/logo for JJ.png";

const navItems = [
  { label: "Cake" },
  { label: "Bakery" },
  { label: "About Us" },
  { label: "Cookies" },
  { label: "Contact" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="relative z-50 px-4 pt-3 sm:px-6 sm:pt-4 lg:px-8">
      <div className="mx-auto max-w-[1280px]">
        <div
          className="
            flex
            min-h-[58px]
            items-center
            justify-between
            rounded-[1.4rem]
            bg-white
            px-5
            sm:min-h-[64px]
            sm:px-7
            lg:min-h-[68px]
            lg:rounded-[1.5rem]
            lg:bg-[#f7f0e9]
            lg:px-9
          "
        >
          {/* Logo */}
          <a
            href="#home"
            className="flex shrink-0 items-center"
            aria-label="ROLLIN. Home"
          >
            <img
              src={logoImage}
              alt="ROLLIN."
              className="
                h-8
                w-auto
                object-contain
                sm:h-9
                lg:h-11
              "
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 lg:flex xl:gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href="#"
                className="
                  group
                  inline-flex
                  items-center
                  text-[0.78rem]
                  font-black
                  uppercase
                  tracking-[-0.02em]
                  text-[#2d1d16]
                  transition-opacity
                  hover:opacity-60
                "
              >
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            {/* Desktop CTA */}
            <button
              type="button"
              className="
                hidden
                rounded-full
                border-[2.5px]
                border-[#2d1d16]
                bg-[#f5d632]
                px-5
                py-2.5
                text-[0.78rem]
                font-black
                uppercase
                tracking-[-0.03em]
                text-[#2d1d16]
                shadow-[0_3px_0_#2d1d16]
                transition-all
                hover:-translate-y-0.5
                hover:shadow-[0_4px_0_#2d1d16]
                active:translate-y-0.5
                active:shadow-[0_1px_0_#2d1d16]
                lg:inline-flex
              "
            >
              Start Baking
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-full
                text-[#2d1d16]
                transition-transform
                hover:-translate-y-0.5
                sm:h-10
                sm:w-10
                lg:hidden
              "
            >
              {isMenuOpen ? (
                <X className="h-5 w-5 stroke-[3]" />
              ) : (
                <Menu className="h-5 w-5 stroke-[3]" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`
            overflow-hidden
            transition-all
            duration-300
            lg:hidden
            ${
              isMenuOpen
                ? "mt-2 max-h-[500px] opacity-100"
                : "max-h-0 opacity-0"
            }
          `}
        >
          <div
            className="
              rounded-[1.4rem]
              bg-white
              p-5
              shadow-[0_10px_25px_rgba(45,29,22,0.08)]
            "
          >
            <nav className="flex flex-col">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href="#"
                  onClick={() => setIsMenuOpen(false)}
                  className="
                    flex
                    items-center
                    border-b
                    border-[#2d1d16]/10
                    py-4
                    text-[0.9rem]
                    font-black
                    uppercase
                    tracking-[-0.02em]
                    text-[#2d1d16]
                    last:border-b-0
                  "
                >
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>

            <button
              type="button"
              className="
                mt-4
                w-full
                rounded-full
                border-[2.5px]
                border-[#2d1d16]
                bg-[#f5d632]
                px-5
                py-3
                text-[0.9rem]
                font-black
                uppercase
                text-[#2d1d16]
                shadow-[0_3px_0_#2d1d16]
              "
            >
              Start Baking
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
