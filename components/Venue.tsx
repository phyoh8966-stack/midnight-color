"use client";

import { motion } from "framer-motion";
import { Clock, MapPin, Navigation, Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export default function Venue() {
  const { lang } = useLanguage();

  const mapUrl =
    "https://www.google.com/maps/search/?api=1&query=Ceremon+Ballroom+Chanayethazan+Mandalay";

  return (
    <section
      id="venue"
      className="relative overflow-hidden bg-[#0E1728] px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Background Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-[#243B61]/40 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-1/4 h-72 w-72 rounded-full bg-[#1F3559]/40 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-2xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 text-center"
        >
          <p className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.3em] text-[#C0CAD8]">
            <Sparkles className="h-3.5 w-3.5 text-[#D6E0EE]" />
            <span>Wedding Ceremony &amp; Location</span>
          </p>
          <h2 className="font-display mt-3 text-3xl font-light tracking-wide text-[#F4F6F9] sm:text-5xl">
            {lang === "mm" ? "မင်္ဂလာအခမ်းအနားနှင့် တည်နေရာ" : "Ceremony & Location"}
          </h2>
          <div className="mx-auto mt-4 flex items-center justify-center gap-3">
            <span className="h-[1px] w-12 bg-[#C0CAD8]/40" />
            <span className="text-[10px] text-[#C0CAD8]">◆</span>
            <span className="h-[1px] w-12 bg-[#C0CAD8]/40" />
          </div>
        </motion.div>

        {/* Main Luxury Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl border border-[#C0CAD8]/45 bg-[#152238]/90 shadow-[0_28px_70px_rgba(0,0,0,0.55)] backdrop-blur-md"
        >
          {/* Vintage Double-Border Frame */}
          <div className="pointer-events-none absolute inset-3 rounded-2xl border border-[#C0CAD8]/30" />
          <div className="pointer-events-none absolute inset-4 rounded-xl border border-[#C0CAD8]/15" />

          {/* Top Visual Banner */}
          <div className="relative h-44 overflow-hidden sm:h-52">
            <img
              src="/gallery-2.jpg"
              alt="Ceremon Ballroom Mandalay"
              className="h-full w-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#152238] via-[#152238]/55 to-[#0B1628]/40" />

            <div className="absolute inset-x-0 bottom-5 flex flex-col items-center text-center">
              <span className="mb-1 text-sm text-[#C0CAD8]">❦</span>
              <span className="rounded-full border border-[#C0CAD8]/50 bg-[#0F1B30]/75 px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#F4F6F9] backdrop-blur-sm">
                Save The Date • 07 . 12 . 2026
              </span>
            </div>
          </div>

          {/* Content Body */}
          <div className="relative z-10 px-7 pb-10 pt-4 sm:px-12 sm:pb-12">
            {/* 2-Column Date Badge + Time & Venue */}
            <div className="grid gap-6 sm:grid-cols-[150px_1fr] sm:items-center sm:gap-8">
              {/* Left: Luxury Date Block */}
              <div className="mx-auto flex w-36 flex-col items-center justify-center rounded-2xl border border-[#C0CAD8]/40 bg-gradient-to-b from-[#1D2F4D] to-[#111C30] py-5 text-center shadow-inner sm:w-full">
                <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C0CAD8]">
                  {lang === "mm" ? "တနင်္လာနေ့" : "MONDAY"}
                </span>
                <span className="font-display my-1 text-5xl font-light leading-none text-[#FFFDF7]">
                  07
                </span>
                <span className="text-xs font-medium uppercase tracking-[0.22em] text-[#D6E0EE]">
                  {lang === "mm" ? "ဒီဇင်ဘာ" : "DEC"}
                </span>
                <span className="mt-1 h-[1px] w-8 bg-[#C0CAD8]/35" />
                <span className="mt-1 text-[11px] tracking-[0.2em] text-[#98A8BE]">
                  2026
                </span>
              </div>

              {/* Right: Time & Venue Details */}
              <div className="space-y-5 text-center sm:text-left">
                {/* Time */}
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C0CAD8]">
                    <Clock className="h-4 w-4 text-[#FFFDF7]" />
                    <span>{lang === "mm" ? "အခမ်းအနား အချိန်" : "Time"}</span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-[#F4F6F9] sm:text-base">
                    {lang === "mm"
                      ? "နံနက် (၀၉:၀၀) နာရီ မှ နေ့လယ် (၁၂:၀၀) နာရီ အထိ"
                      : "9:00 AM – 12:00 PM"}
                  </p>
                </div>

                <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#C0CAD8]/25 to-transparent sm:from-[#C0CAD8]/25" />

                {/* Venue */}
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#C0CAD8]">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#C0CAD8]/40 bg-[#1D2F4D]">
                      <MapPin className="h-3.5 w-3.5 text-[#FFFDF7]" />
                    </span>
                    <span>{lang === "mm" ? "ကျင်းပမည့် နေရာ" : "Venue"}</span>
                  </div>
                  <h3 className="font-display mt-1.5 text-2xl font-semibold tracking-wide text-[#FFFDF7]">
                    Ceremon Ballroom
                  </h3>
                  <p className="mt-0.5 text-xs text-[#98A8BE] sm:text-sm">
                    {lang === "mm"
                      ? "ချမ်းအေးသာစံမြို့နယ်၊ မန္တလေးမြို့။"
                      : "Chanayethazan Township, Mandalay."}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div className="mt-9 flex flex-col items-center border-t border-[#C0CAD8]/20 pt-7">
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#C0CAD8]/75 bg-gradient-to-r from-[#1D2F4D] via-[#263C61] to-[#1D2F4D] px-8 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FFFDF7] shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-all duration-300 hover:scale-[1.03] hover:border-[#FFFDF7] hover:shadow-[0_0_24px_rgba(192,202,216,0.35)] active:scale-95"
              >
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#FFFDF7]/15 text-[#FFFDF7]">
                  <Navigation className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <span>
                  {lang === "mm"
                    ? "မြေပုံတွင် လမ်းညွှန်ကြည့်ရန်"
                    : "Get Directions on Map"}
                </span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
