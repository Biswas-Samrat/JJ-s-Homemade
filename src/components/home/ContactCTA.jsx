import React from "react";
import { ArrowUpRight, Phone, Mail, Facebook } from "lucide-react";

export default function ContactCTA() {
  return (
    <section id="contact" className="bg-[#d7a58d] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1536px]">
        <div className="relative overflow-hidden rounded-[34px] border-[3px] border-[#2d1b16] bg-[#ffda32] px-6 py-10 sm:px-10 md:px-14 md:py-14 lg:px-16">
          {/* Decorative Shapes */}
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full border-[3px] border-[#2d1b16] bg-[#f47c32]" />

          <div className="absolute -bottom-20 left-[-40px] h-48 w-48 rounded-full border-[3px] border-[#2d1b16] bg-[#f8f3ed]" />

          {/* Content */}
          <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.3fr_0.7fr]">
            {/* Left */}
            <div>
              <div className="mb-5 inline-flex items-center rounded-full border-[3px] border-[#2d1b16] bg-[#f8f3ed] px-4 py-2">
                <span className="text-xs font-black uppercase tracking-wider text-[#2d1b16]">
                  Let's Bake Something
                </span>
              </div>

              <h2 className="max-w-3xl text-5xl font-black uppercase leading-[0.88] tracking-[-0.04em] text-[#2d1b16] sm:text-6xl md:text-7xl lg:text-8xl">
                FANCY
                <br />
                SOMETHING
                <br />
                <span className="relative inline-block">
                  HOMEMADE?
                  <span className="absolute -right-4 top-0 h-3 w-3 rounded-full bg-[#f47c32] sm:h-4 sm:w-4" />
                </span>
              </h2>

              <p className="mt-7 max-w-xl text-base font-bold leading-relaxed text-[#2d1b16] sm:text-lg">
                Get in touch with JJ’s Homemades Bakes and let’s make your next
                bake something deliciously special.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <div className="rounded-full border-[3px] border-[#2d1b16] bg-[#f8f3ed] px-5 py-2.5 text-sm font-black uppercase text-[#2d1b16]">
                  100% Gluten Free
                </div>

                <div className="rounded-full border-[3px] border-[#2d1b16] bg-[#f47c32] px-5 py-2.5 text-sm font-black uppercase text-[#2d1b16]">
                  Homemade With Care
                </div>
              </div>
            </div>

            {/* Right */}
            <div className="relative z-10">
              <div className="rounded-[28px] border-[3px] border-[#2d1b16] bg-[#f8f3ed] p-5 shadow-[8px_8px_0_#2d1b16] sm:p-7">
                <p className="mb-5 text-sm font-black uppercase tracking-wider text-[#2d1b16]/60">
                  Get In Touch
                </p>

                <div className="space-y-3">
                  {/* Phone */}
                  <a
                    href="tel:+447858142803"
                    className="group flex items-center gap-4 rounded-2xl border-[3px] border-[#2d1b16] bg-[#ffda32] p-4 transition-all duration-200 hover:-translate-y-1"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[2px] border-[#2d1b16] bg-[#f8f3ed]">
                      <Phone size={18} strokeWidth={3} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-black uppercase text-[#2d1b16]/60">
                        Call Us
                      </p>
                      <p className="truncate text-sm font-black text-[#2d1b16]">
                        +44 7858 142803
                      </p>
                    </div>

                    <ArrowUpRight
                      size={20}
                      strokeWidth={3}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </a>

                  {/* Email */}
                  <a
                    href="mailto:jjglutenfreebakes@yahoo.com"
                    className="group flex items-center gap-4 rounded-2xl border-[3px] border-[#2d1b16] bg-white p-4 transition-all duration-200 hover:-translate-y-1"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[2px] border-[#2d1b16] bg-[#f47c32]">
                      <Mail size={18} strokeWidth={3} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-black uppercase text-[#2d1b16]/60">
                        Email Us
                      </p>
                      <p className="truncate text-sm font-black text-[#2d1b16]">
                        jjglutenfreebakes@yahoo.com
                      </p>
                    </div>

                    <ArrowUpRight
                      size={20}
                      strokeWidth={3}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </a>

                  {/* Facebook */}
                  <a
                    href="#"
                    className="group flex items-center gap-4 rounded-2xl border-[3px] border-[#2d1b16] bg-[#f47c32] p-4 transition-all duration-200 hover:-translate-y-1"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-[2px] border-[#2d1b16] bg-[#f8f3ed]">
                      <Facebook size={18} strokeWidth={3} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-black uppercase text-[#2d1b16]/60">
                        Social
                      </p>
                      <p className="text-sm font-black text-[#2d1b16]">
                        Message on Facebook
                      </p>
                    </div>

                    <ArrowUpRight
                      size={20}
                      strokeWidth={3}
                      className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </a>
                </div>

                {/* Location */}
                <div className="mt-5 border-t-[3px] border-[#2d1b16] pt-5">
                  <p className="text-xs font-black uppercase tracking-wider text-[#2d1b16]/50">
                    Based In
                  </p>

                  <p className="mt-1 text-sm font-black uppercase text-[#2d1b16]">
                    Lakenheath, United Kingdom
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
