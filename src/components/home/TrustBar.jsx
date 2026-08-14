// import React from "react";
// import { Cookie } from "lucide-react";

// const categories = [
//   {
//     name: "COOKIES",
//     count: "12",
//     bg: "#e9dfdb",
//     countBg: "#2d1d16",
//     text: "#5a2923",
//   },
//   {
//     name: "PRETZEL",
//     count: "8",
//     bg: "#d8c4f5",
//     countBg: "#2d1d16",
//     text: "#43285f",
//   },
//   {
//     name: "CAKE",
//     count: "27",
//     bg: "#a9d6dc",
//     countBg: "#07515c",
//     text: "#14616b",
//   },
//   {
//     name: "PASTRIES",
//     count: "23",
//     bg: "#e7e7e7",
//     countBg: "#2d1d16",
//     text: "#454545",
//   },
//   {
//     name: "CROISSANT",
//     count: "21",
//     bg: "#f5d51f",
//     countBg: "#2d1d16",
//     text: "#4a3210",
//   },
//   {
//     name: "BAGEL",
//     count: "13",
//     bg: "#f3cdb7",
//     countBg: "#8c3218",
//     text: "#743218",
//   },
// ];

// const CategoryPill = ({ name, count, bg, countBg, text }) => {
//   return (
//     <button
//       type="button"
//       className="
//         flex
//         h-[50px]
//         w-full
//         items-center
//         justify-between
//         rounded-full
//         px-5
//         transition-transform
//         hover:-translate-y-0.5
//         sm:h-[52px]
//       "
//       style={{
//         backgroundColor: bg,
//       }}
//     >
//       <span
//         className="
//           text-[0.78rem]
//           font-black
//           uppercase
//           tracking-[-0.035em]
//           sm:text-[0.85rem]
//         "
//         style={{
//           color: text,
//         }}
//       >
//         {name}
//       </span>

//       <span
//         className="
//           flex
//           h-7
//           min-w-7
//           items-center
//           justify-center
//           rounded-full
//           px-2
//           text-[0.7rem]
//           font-black
//           text-white
//           sm:h-8
//           sm:min-w-8
//           sm:text-[0.75rem]
//         "
//         style={{
//           backgroundColor: countBg,
//         }}
//       >
//         {count}
//       </span>
//     </button>
//   );
// };

// export default function TrustBar() {
//   return (
//     <section className="px-4 py-4 sm:px-6 sm:py-5 lg:px-8 lg:py-6">
//       <div
//         className="
//           mx-auto
//           max-w-[1280px]
//           rounded-[2.4rem]
//           bg-white
//           px-5
//           py-8
//           sm:px-8
//           sm:py-9
//           lg:px-10
//           lg:py-10
//         "
//       >
//         <div
//           className="
//             flex
//             flex-col
//             gap-8
//             lg:flex-row
//             lg:items-center
//             lg:justify-between
//             lg:gap-12
//           "
//         >
//           {/* LEFT TITLE */}
//           <div className="flex shrink-0 items-center gap-3">
//             <h2
//               className="
//                 font-black
//                 uppercase
//                 leading-[0.85]
//                 tracking-[-0.055em]
//                 text-[#2d1d16]
//                 text-[2.7rem]
//                 sm:text-[3.4rem]
//                 md:text-[4rem]
//                 lg:text-[3.5rem]
//                 xl:text-[4rem]
//               "
//             >
//               PRODUCT WE BAKE
//               <br />
//               HERE DAILY
//             </h2>

//             <div
//               className="
//                 flex
//                 h-11
//                 w-11
//                 shrink-0
//                 items-center
//                 justify-center
//                 rounded-full
//                 bg-[#f47735]
//                 sm:h-12
//                 sm:w-12
//               "
//             >
//               <Cookie
//                 className="h-7 w-7 text-white sm:h-8 sm:w-8"
//                 strokeWidth={1.8}
//               />
//             </div>
//           </div>

//           {/* CATEGORY GRID */}
//           <div
//             className="
//               grid
//               w-full
//               max-w-[560px]
//               grid-cols-1
//               gap-3
//               sm:grid-cols-2
//               lg:grid-cols-3
//             "
//           >
//             {categories.map((category) => (
//               <CategoryPill
//                 key={category.name}
//                 name={category.name}
//                 count={category.count}
//                 bg={category.bg}
//                 countBg={category.countBg}
//                 text={category.text}
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
import React from "react";
import { Cookie, ArrowUpRight } from "lucide-react";

const categories = [
  {
    name: "COOKIES",
    count: "12",
    bg: "#ffda32",
    text: "#2d1d16",
  },
  {
    name: "PRETZEL",
    count: "8",
    bg: "#f47c35",
    text: "#ffffff",
  },
  {
    name: "CAKE",
    count: "27",
    bg: "#9bcfd3",
    text: "#2d1d16",
  },
  {
    name: "PASTRIES",
    count: "23",
    bg: "#e8ddd5",
    text: "#2d1d16",
  },
  {
    name: "CROISSANT",
    count: "21",
    bg: "#ffda32",
    text: "#2d1d16",
  },
  {
    name: "BAGEL",
    count: "13",
    bg: "#d9a58c",
    text: "#2d1d16",
  },
];

const CategoryPill = ({ name, count, bg, text }) => {
  return (
    <button
      type="button"
      className="
        group
        flex
        h-[58px]
        w-full
        items-center
        justify-between
        rounded-full
        border-[3px]
        border-[#2d1d16]
        px-4
        transition-all
        duration-200
        hover:-translate-y-1
        hover:shadow-[0_5px_0_#2d1d16]
        sm:h-[62px]
        sm:px-5
      "
      style={{
        backgroundColor: bg,
        color: text,
      }}
    >
      <span
        className="
          text-[0.82rem]
          font-black
          uppercase
          tracking-[-0.035em]
          sm:text-[0.9rem]
        "
      >
        {name}
      </span>

      <span
        className="
          flex
          h-8
          min-w-8
          items-center
          justify-center
          rounded-full
          border-2
          border-[#2d1d16]
          bg-[#2d1d16]
          px-2
          text-[0.7rem]
          font-black
          text-white
          sm:h-9
          sm:min-w-9
          sm:text-[0.75rem]
        "
      >
        {count}
      </span>
    </button>
  );
};

export default function TrustBar() {
  return (
    <section className="bg-[#d7a58d] px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      <div
        className="
          relative
          mx-auto
          max-w-[1536px]
          overflow-hidden
          rounded-[32px]
          border-[3px]
          border-[#2d1d16]
          bg-[#f8f3ed]
          px-5
          py-8
          sm:rounded-[38px]
          sm:px-8
          sm:py-10
          lg:px-12
          lg:py-12
        "
      >
        {/* Decorative Circle */}
        <div
          className="
            pointer-events-none
            absolute
            -right-16
            -top-16
            h-40
            w-40
            rounded-full
            bg-[#ffda32]
            opacity-70
            sm:h-52
            sm:w-52
          "
        />

        <div
          className="
            pointer-events-none
            absolute
            -bottom-10
            -left-10
            h-24
            w-24
            rounded-full
            bg-[#f47c35]
            opacity-80
          "
        />

        <div
          className="
            relative
            z-10
            flex
            flex-col
            gap-8
            lg:flex-row
            lg:items-center
            lg:justify-between
            lg:gap-12
          "
        >
          {/* LEFT CONTENT */}
          <div className="max-w-[520px] shrink-0">
            {/* Small Label */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border-[3px] border-[#2d1d16] bg-[#ffda32] px-4 py-2">
              <Cookie className="h-4 w-4 text-[#2d1d16]" strokeWidth={2.5} />

              <span className="text-[0.7rem] font-black uppercase tracking-wide text-[#2d1d16]">
                Fresh Every Day
              </span>
            </div>

            {/* Heading */}
            <div className="flex items-end gap-3">
              <h2
                className="
                  text-[2.7rem]
                  font-black
                  uppercase
                  leading-[0.82]
                  tracking-[-0.06em]
                  text-[#2d1d16]
                  sm:text-[3.6rem]
                  md:text-[4.2rem]
                  lg:text-[4rem]
                  xl:text-[4.6rem]
                "
              >
                PRODUCT
                <br />
                WE BAKE
                <br />
                <span className="relative inline-block">
                  DAILY
                  <span
                    className="
                      absolute
                      -right-2
                      bottom-0
                      h-2
                      w-2
                      rounded-full
                      bg-[#f47c35]
                      sm:h-3
                      sm:w-3
                    "
                  />
                </span>
              </h2>

              {/* Orange Cookie Circle */}
              <div
                className="
                  mb-1
                  flex
                  h-12
                  w-12
                  shrink-0
                  items-center
                  justify-center
                  rounded-full
                  border-[3px]
                  border-[#2d1d16]
                  bg-[#f47c35]
                  sm:h-14
                  sm:w-14
                "
              >
                <Cookie
                  className="h-7 w-7 text-white sm:h-8 sm:w-8"
                  strokeWidth={2}
                />
              </div>
            </div>

            <p className="mt-6 max-w-md text-sm font-bold leading-relaxed text-[#2d1d16]/70 sm:text-base">
              From crunchy cookies to buttery croissants, discover our homemade
              favourites baked fresh with care.
            </p>
          </div>

          {/* CATEGORY GRID */}
          <div
            className="
              grid
              w-full
              max-w-[650px]
              grid-cols-1
              gap-3
              sm:grid-cols-2
              xl:grid-cols-3
            "
          >
            {categories.map((category) => (
              <CategoryPill
                key={category.name}
                name={category.name}
                count={category.count}
                bg={category.bg}
                text={category.text}
              />
            ))}
          </div>
        </div>

        {/* Bottom Accent */}
        <div className="relative z-10 mt-8 flex items-center justify-between border-t-[3px] border-[#2d1d16] pt-5">
          <span className="text-[0.68rem] font-black uppercase tracking-[0.16em] text-[#2d1d16]/60 sm:text-xs">
            Homemade • Gluten Free • Made With Care
          </span>

          <a
            href="#bakes"
            className="
              hidden
              items-center
              gap-1
              text-xs
              font-black
              uppercase
              text-[#2d1d16]
              transition-colors
              hover:text-[#f47c35]
              sm:flex
            "
          >
            View All
            <ArrowUpRight size={15} strokeWidth={3} />
          </a>
        </div>
      </div>
    </section>
  );
}
