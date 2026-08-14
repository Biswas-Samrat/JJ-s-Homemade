// import React from "react";
// import heroImage from "../../public/Hero Photo Of JJ.png";

// export default function Hero() {
//   return (
//     <section id="home" className="px-4 pb-8 pt-3 sm:px-6 lg:px-8">
//       <div className="mx-auto max-w-[1280px] rounded-[2.4rem] bg-white px-5 pb-10 pt-8 sm:px-8 lg:px-10">
//         {/* =========================
//             MAIN HEADLINE
//         ========================== */}
//         <div className="relative">
//           <h1
//             className="
//               whitespace-nowrap
//               font-black
//               uppercase
//               leading-[0.9]
//               tracking-[-0.035em]
//               text-[#2d1d16]
//               text-[2.35rem]
//               sm:text-[3.5rem]
//               md:text-[4.5rem]
//               lg:text-[5.6rem]
//               xl:text-[6.2rem]
//             "
//           >
//             {/* BAKE */}
//             <span className="relative inline-block">
//               BAKE
//               {/* TASTY */}
//               <span
//                 className="
//                   absolute
//                   left-[42%]
//                   top-[48%]
//                   z-10
//                   -translate-y-1/2
//                   rotate-[-3deg]
//                   rounded-full
//                   border-[2px]
//                   border-[#2d1d16]
//                   bg-[#2e8b61]
//                   px-2.5
//                   py-1
//                   text-[0.5rem]
//                   font-black
//                   leading-none
//                   tracking-[-0.02em]
//                   text-white
//                   shadow-[0_2px_0_#2d1d16]
//                   sm:px-3
//                   sm:py-1
//                   sm:text-[0.65rem]
//                   lg:text-[0.75rem]
//                 "
//               >
//                 TASTY
//               </span>
//             </span>

//             {/* THE */}
//             <span className="ml-2 sm:ml-3"> THE </span>

//             {/* COOKIES */}
//             <span className="relative ml-2 inline-block sm:ml-3">
//               COOKIES
//               {/* CRUNCHY */}
//               <span
//                 className="
//                   absolute
//                   right-[3%]
//                   top-[27%]
//                   z-10
//                   rotate-[1deg]
//                   rounded-full
//                   border-[2px]
//                   border-[#2d1d16]
//                   bg-[#f47c38]
//                   px-2.5
//                   py-1
//                   text-[0.48rem]
//                   font-black
//                   leading-none
//                   tracking-[-0.02em]
//                   text-white
//                   shadow-[0_2px_0_#2d1d16]
//                   sm:px-3
//                   sm:py-1
//                   sm:text-[0.6rem]
//                   lg:text-[0.7rem]
//                 "
//               >
//                 CRUNCHY
//               </span>
//             </span>
//           </h1>
//         </div>

//         {/* =========================
//             CONTENT + IMAGE
//         ========================== */}
//         <div
//           className="
//             mt-3
//             grid
//             gap-6
//             lg:grid-cols-[0.72fr_1.28fr]
//             lg:gap-4
//           "
//         >
//           {/* =========================
//               LEFT CONTENT
//           ========================== */}
//           <div className="relative z-20 pt-0 lg:pt-1">
//             <h2
//               className="
//                 mt-8
//                 max-w-[420px]
//                 font-black
//                 uppercase
//                 leading-[0.88]
//                 tracking-[-0.045em]
//                 text-[#2d1d16]
//                 text-[1.75rem]
//                 sm:text-[2.15rem]
//                 md:text-[2.45rem]
//                 lg:text-[2.55rem]
//               "
//             >
//               PREMIUM BREAD
//               <br />
//               AND COOKIES MADE
//               <br />
//               FROM SCRATCH
//             </h2>

//             <p
//               className="
//                 mt-8
//                 max-w-[350px]
//                 text-sm
//                 font-bold
//                 leading-[1.3]
//                 tracking-[-0.02em]
//                 text-[#2d1d16]
//                 sm:text-base
//               "
//             >
//               We're literally obsessed with giving more of what you love!
//             </p>

//             {/* ORDER NOW */}
//             <button
//               type="button"
//               className="
//                 mt-6
//                 inline-flex
//                 items-center
//                 justify-center
//                 rounded-full
//                 border-[2.5px]
//                 border-[#2d1d16]
//                 bg-[#f5d632]
//                 px-6
//                 py-3
//                 text-sm
//                 font-black
//                 uppercase
//                 tracking-[-0.03em]
//                 text-[#2d1d16]
//                 shadow-[0_4px_0_#2d1d16]
//                 transition-transform
//                 hover:-translate-y-0.5
//                 sm:px-7
//                 sm:py-3.5
//                 sm:text-base
//               "
//             >
//               ORDER NOW
//             </button>
//           </div>

//           {/* =========================
//               HERO IMAGE
//               ORIGINAL ASPECT RATIO
//           ========================== */}
//           <div
//             className="
//               flex
//               items-end
//               justify-center
//               lg:justify-end
//               lg:self-end
//             "
//           >
//             <img
//               src={heroImage}
//               alt="Fresh artisan bread and cookies from JJ's Homemades Bakes"
//               className="
//                 block
//                 h-auto
//                 w-auto
//                 max-w-full
//               "
//             />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import React from "react";
import heroImage from "../../public/Hero Photo Of JJ.png";

export default function Hero() {
  return (
    <section
      id="home"
      className="
        px-4
        pb-8
        pt-4
        sm:px-6
        sm:pt-5
        lg:px-8
        lg:pb-8
        lg:pt-3
      "
    >
      <div
        className="
          mx-auto
          max-w-[1280px]

          /* ============================
             MOBILE
          ============================= */
          rounded-[2rem]
          bg-[#f7f0e9]
          px-3
          pb-8
          pt-7

          sm:px-6
          sm:pt-8

          /* ============================
             DESKTOP - KEEP CURRENT STYLE
          ============================= */
          lg:rounded-[2.4rem]
          lg:bg-white
          lg:px-10
          lg:pb-10
          lg:pt-8
        "
      >
        {/* =====================================================
            MOBILE HEADLINE
        ====================================================== */}
        <div className="relative lg:hidden">
          {/* Steam */}
          <div
            className="
              mb-2
              flex
              justify-center
              text-[#f47c38]
            "
          >
            <span
              className="
                text-[2rem]
                font-black
                leading-none
                tracking-[-0.25em]
              "
            >
              ≋≋≋
            </span>
          </div>

          <h1
            className="
              text-center
              font-black
              uppercase
              leading-[0.83]
              tracking-[-0.055em]
              text-[#2d1d16]
              text-[3.1rem]
              xs:text-[3.4rem]
              sm:text-[4.2rem]
            "
          >
            <span className="block">BAKE THE</span>
            <span className="block">COOKIES</span>
          </h1>
        </div>

        {/* =====================================================
            MOBILE HERO IMAGE
        ====================================================== */}
        <div
          className="
            relative
            mt-6
            lg:hidden
          "
        >
          {/* TASTY badge */}
          <span
            className="
              absolute
              left-[-5px]
              top-[8%]
              z-20
              rotate-[-2deg]
              rounded-full
              bg-[#2e8b61]
              px-3
              py-1.5
              text-[0.72rem]
              font-black
              uppercase
              leading-none
              tracking-[-0.03em]
              text-white
              shadow-[0_2px_0_rgba(45,29,22,0.15)]
              sm:left-2
              sm:px-4
              sm:py-2
              sm:text-sm
            "
          >
            TASTY
          </span>

          {/* FRESH badge */}
          <span
            className="
              absolute
              right-[-5px]
              top-[13%]
              z-20
              rotate-[2deg]
              rounded-full
              bg-[#21a9df]
              px-3
              py-1.5
              text-[0.72rem]
              font-black
              uppercase
              leading-none
              tracking-[-0.03em]
              text-white
              shadow-[0_2px_0_rgba(45,29,22,0.12)]
              sm:right-2
              sm:px-4
              sm:py-2
              sm:text-sm
            "
          >
            • FRESH
          </span>

          {/* Image */}
          <div className="relative mx-auto max-w-[370px]">
            <img
              src={heroImage}
              alt="Fresh artisan bread and cookies from JJ's Homemades Bakes"
              className="
                mx-auto
                block
                h-auto
                w-full
                object-contain
              "
            />
          </div>

          {/* CRUNCHY badge */}
          <span
            className="
              absolute
              bottom-[-3%]
              right-[12%]
              z-20
              rotate-[-1deg]
              rounded-full
              bg-[#f47c38]
              px-4
              py-2
              text-[0.72rem]
              font-black
              uppercase
              leading-none
              tracking-[-0.03em]
              text-white
              shadow-[0_2px_0_rgba(45,29,22,0.15)]
              sm:right-[15%]
              sm:px-5
              sm:py-2.5
              sm:text-sm
            "
          >
            CRUNCHY
          </span>
        </div>

        {/* =====================================================
            MOBILE CONTENT
        ====================================================== */}
        <div
          className="
            relative
            z-20
            mt-10
            px-2
            sm:mt-12
            lg:hidden
          "
        >
          <h2
            className="
              max-w-[360px]
              font-black
              uppercase
              leading-[0.9]
              tracking-[-0.045em]
              text-[#2d1d16]
              text-[1.65rem]
              sm:text-[2rem]
            "
          >
            PREMIUM COOKIES MADE
            <br />
            FROM SCRATCH
          </h2>

          <p
            className="
              mt-5
              max-w-[340px]
              text-[0.9rem]
              font-bold
              leading-[1.35]
              tracking-[-0.02em]
              text-[#2d1d16]
              sm:text-base
            "
          >
            We're literally obsessed with giving more of what you love!
          </p>

          {/* =================================================
              MOBILE CTA ROW
          ================================================= */}
          <div className="mt-7 flex items-center justify-between gap-4">
            {/* Down arrow */}
            <button
              type="button"
              aria-label="Scroll down"
              className="
                flex
                h-14
                w-14
                shrink-0
                items-center
                justify-center
                rounded-full
                bg-white
                text-[#2d1d16]
                shadow-[0_5px_18px_rgba(45,29,22,0.07)]
              "
            >
              <span className="text-2xl leading-none">↓</span>
            </button>

            {/* Order Now */}
            <button
              type="button"
              className="
                relative
                flex-1
                rounded-full
                border-[2.5px]
                border-[#2d1d16]
                bg-[#f5d632]
                px-5
                py-3.5
                text-sm
                font-black
                uppercase
                tracking-[-0.03em]
                text-[#2d1d16]
                shadow-[0_4px_0_#2d1d16]
                transition-transform
                hover:-translate-y-0.5
                active:translate-y-0.5
                sm:max-w-[220px]
                sm:py-4
                sm:text-base
              "
            >
              <span className="mr-2 text-[0.65rem]">●</span>
              ORDER NOW
            </button>
          </div>
        </div>

        {/* =====================================================
            DESKTOP EXISTING DESIGN
            This section is hidden on mobile.
        ====================================================== */}
        <div className="hidden lg:block">
          {/* =========================
              MAIN HEADLINE
          ========================== */}
          <div className="relative">
            <h1
              className="
                whitespace-nowrap
                font-black
                uppercase
                leading-[0.9]
                tracking-[-0.035em]
                text-[#2d1d16]
                text-[5.6rem]
                xl:text-[6.2rem]
              "
            >
              {/* BAKE */}
              <span className="relative inline-block">
                BAKE
                {/* TASTY */}
                <span
                  className="
                    absolute
                    left-[42%]
                    top-[48%]
                    z-10
                    -translate-y-1/2
                    rotate-[-3deg]
                    rounded-full
                    border-[2px]
                    border-[#2d1d16]
                    bg-[#2e8b61]
                    px-3
                    py-1
                    text-[0.75rem]
                    font-black
                    leading-none
                    tracking-[-0.02em]
                    text-white
                    shadow-[0_2px_0_#2d1d16]
                  "
                >
                  TASTY
                </span>
              </span>

              {/* THE */}
              <span className="ml-3"> THE </span>

              {/* COOKIES */}
              <span className="relative ml-3 inline-block">
                COOKIES
                {/* CRUNCHY */}
                <span
                  className="
                    absolute
                    right-[3%]
                    top-[27%]
                    z-10
                    rotate-[1deg]
                    rounded-full
                    border-[2px]
                    border-[#2d1d16]
                    bg-[#f47c38]
                    px-3
                    py-1
                    text-[0.7rem]
                    font-black
                    leading-none
                    tracking-[-0.02em]
                    text-white
                    shadow-[0_2px_0_#2d1d16]
                  "
                >
                  CRUNCHY
                </span>
              </span>
            </h1>
          </div>

          {/* =========================
              CONTENT + IMAGE
          ========================== */}
          <div
            className="
              mt-3
              grid
              gap-4
              lg:grid-cols-[0.72fr_1.28fr]
            "
          >
            {/* LEFT CONTENT */}
            <div className="relative z-20 pt-1">
              <h2
                className="
                  mt-8
                  max-w-[420px]
                  font-black
                  uppercase
                  leading-[0.88]
                  tracking-[-0.045em]
                  text-[#2d1d16]
                  text-[2.55rem]
                "
              >
                PREMIUM BREAD
                <br />
                AND COOKIES MADE
                <br />
                FROM SCRATCH
              </h2>

              <p
                className="
                  mt-8
                  max-w-[350px]
                  text-base
                  font-bold
                  leading-[1.3]
                  tracking-[-0.02em]
                  text-[#2d1d16]
                "
              >
                We're literally obsessed with giving more of what you love!
              </p>

              {/* ORDER NOW */}
              <button
                type="button"
                className="
                  mt-6
                  inline-flex
                  items-center
                  justify-center
                  rounded-full
                  border-[2.5px]
                  border-[#2d1d16]
                  bg-[#f5d632]
                  px-7
                  py-3.5
                  text-base
                  font-black
                  uppercase
                  tracking-[-0.03em]
                  text-[#2d1d16]
                  shadow-[0_4px_0_#2d1d16]
                  transition-transform
                  hover:-translate-y-0.5
                "
              >
                ORDER NOW
              </button>
            </div>

            {/* HERO IMAGE */}
            <div
              className="
                flex
                items-end
                justify-end
                self-end
              "
            >
              <img
                src={heroImage}
                alt="Fresh artisan bread and cookies from JJ's Homemades Bakes"
                className="
                  block
                  h-auto
                  w-auto
                  max-w-full
                "
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
