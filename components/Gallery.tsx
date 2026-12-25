"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles, X, ZoomIn } from "lucide-react";
import { useLanguage } from "./LanguageContext";

const photos = [
  {
    src: "/gallery-1.jpg",
    titleMm: "ပထမဆုံး အမှတ်တရ",
    titleEn: "Where It All Began",
    captionMm: "တစ်သက်တာ အမှတ်ရနေမယ့် အလှဆုံး နေ့ရက်လေး",
    captionEn: "The beginning of our forever story",
  },
  {
    src: "/gallery-2.jpg",
    titleMm: "ချစ်ခြင်း၏ အလင်းရောင်",
    titleEn: "Written in the Stars",
    captionMm: "နှစ်ဦးသား လက်တွဲခဲ့ကြတဲ့ ကြည်နူးဖွယ် အခိုက်အတန့်",
    captionEn: "Every moment beside you feels like magic",
  },
  {
    src: "/gallery-3.jpg",
    titleMm: "နွေးထွေးသော အပြုံးများ",
    titleEn: "Quiet Moments Together",
    captionMm: "တစ်ဦးအပေါ်တစ်ဦး နားလည်မှုနှင့် မေတ္တာ",
    captionEn: "Simple joy in each other’s company",
  },
  {
    src: "/gallery-4.jpg",
    titleMm: "ထာဝရ ကတိသစ္စာ",
    titleEn: "Forever & Always",
    captionMm: "ရှေ့ဆက်မယ့် ဘဝခရီးအတွက် အခိုင်မာဆုံး ကတိ",
    captionEn: "Hand in hand into our new chapter",
  },
  {
    src: "/gallery-5.jpg",
    titleMm: "အချစ်၏ ပုံရိပ်",
    titleEn: "Timeless Love",
    captionMm: "အချိန်ကာလတွေ ပြောင်းလဲလည်း မပြောင်းလဲမယ့် မေတ္တာ",
    captionEn: "A love that grows deeper every day",
  },
  {
    src: "/gallery-6.jpg",
    titleMm: "အိပ်မက်များ၏ အစ",
    titleEn: "Our Shared Dream",
    captionMm: "အတူတူ တည်ဆောက်မယ့် မိသားစုဘဝသစ်လေး",
    captionEn: "Building a lifetime of memories together",
  },
  {
    src: "/gallery-7.jpg",
    titleMm: "ပျော်ရွှင်ဖွယ် အခိုက်အတန့်",
    titleEn: "Golden Memories",
    captionMm: "ရယ်မောသံတွေနဲ့ ပြည့်နှက်နေတဲ့ နေ့ရက်များ",
    captionEn: "Laughter that fills our hearts",
  },
  {
    src: "/gallery-8.jpg",
    titleMm: "နှလုံးသားချင်း နီးစပ်မှု",
    titleEn: "Two Souls, One Heart",
    captionMm: "တစ်ဦးကိုတစ်ဦး အမြဲအားပေးရပ်တည်ပေးမယ်",
    captionEn: "Always my favorite place to be",
  },
  {
    src: "/gallery-9.jpg",
    titleMm: "မင်္ဂလာအကြို မှတ်တမ်း",
    titleEn: "Counting Down the Days",
    captionMm: "မကြာမီ ရောက်ရှိလာတော့မယ့် အလှဆုံးနေ့ရက်",
    captionEn: "Excited for our wedding celebration",
  },
  {
    src: "/gallery-10.jpg",
    titleMm: "အဆုံးမဲ့ မေတ္တာ",
    titleEn: "Endless Love",
    captionMm: "ဒီနေ့မှစ၍ ထာဝရတိုင်အောင်",
    captionEn: "Today, tomorrow, and forever",
  },
];

export default function Gallery() {
  const { lang } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeLightbox = () => setSelectedIndex(null);

  const showPrev = () =>
    setSelectedIndex((prev) =>
      prev === null ? null : prev === 0 ? photos.length - 1 : prev - 1
    );

  const showNext = () =>
    setSelectedIndex((prev) =>
      prev === null ? null : prev === photos.length - 1 ? 0 : prev + 1
    );

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex]);

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#0E1728] px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Background Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#243B61]/30 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center sm:mb-16"
        >
          <p className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.32em] text-[#C0CAD8]">
            <Sparkles className="h-3.5 w-3.5 text-[#D6E0EE]" />
            <span>PRE-WEDDING PHOTO BOOK</span>
          </p>
          <h2 className="font-display mt-3 text-3xl font-light tracking-wide text-[#F4F6F9] sm:text-5xl">
            {lang === "mm" ? "မင်္ဂလာအကြို အမှတ်တရ စာအုပ်" : "Our Photo Album"}
          </h2>
          <p className="mt-2.5 text-xs tracking-wide text-[#98A8BE] sm:text-sm">
            {lang === "mm"
              ? "ပုံလေးများကို နှိပ်၍ အကြီးချဲ့ကြည့်နိုင်ပါသည်"
              : "Tap any memory to view full screen"}
          </p>
          <div className="mx-auto mt-5 flex items-center justify-center gap-3">
            <span className="h-[1px] w-12 bg-[#C0CAD8]/40" />
            <span className="text-[10px] text-[#C0CAD8]">◆</span>
            <span className="h-[1px] w-12 bg-[#C0CAD8]/40" />
          </div>
        </motion.div>

        {/* Soft Feathered Featured Cover Photo (ပုံဘေးအနားသားတွေ နူးညံ့စွာ ပျောက်ဝင်နေမယ်) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85 }}
          onClick={() => setSelectedIndex(0)}
          className="group relative mx-auto mb-16 max-w-2xl cursor-pointer text-center"
        >
          <div className="relative mx-auto aspect-[4/3] w-full overflow-hidden">
            <img
              src={photos[0].src}
              alt={photos[0].titleEn}
              className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
              style={{
                WebkitMaskImage:
                  "radial-gradient(ellipse 68% 68% at 50% 48%, black 52%, transparent 98%)",
                maskImage:
                  "radial-gradient(ellipse 68% 68% at 50% 48%, black 52%, transparent 98%)",
              }}
            />
            <div className="pointer-events-none absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#C0CAD8]/40 bg-[#0E1728]/70 text-[#F4F6F9] opacity-0 backdrop-blur-sm transition duration-300 group-hover:opacity-100">
              <ZoomIn className="h-4 w-4" />
            </div>
          </div>
          <div className="-mt-4 relative z-10">
            <p className="font-display text-2xl font-light italic tracking-wide text-[#FFFDF7] sm:text-3xl">
              Shin Thant &amp; Aye Myat
            </p>
            <p className="mt-1 text-xs tracking-[0.2em] text-[#C0CAD8]">
              07 . 12 . 2026
            </p>
          </div>
        </motion.div>

        {/* Feathered Watercolor-Edge Editorial Grid */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 sm:gap-y-14 md:grid-cols-3">
          {photos.slice(1).map((item, idx) => {
            const realIndex = idx + 1;
            return (
              <motion.div
                key={item.src}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.65, delay: (idx % 3) * 0.08 }}
                onClick={() => setSelectedIndex(realIndex)}
                className="group cursor-pointer text-center"
              >
                {/* Soft Feathered Image (လေးထောင့်ဘောင်မာမာမရှိဘဲ နောက်ခံထဲ ပျော်ဝင်သွားမယ်) */}
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={item.src}
                    alt={lang === "mm" ? item.titleMm : item.titleEn}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{
                      WebkitMaskImage:
                        "radial-gradient(ellipse 68% 72% at 50% 48%, black 48%, transparent 98%)",
                      maskImage:
                        "radial-gradient(ellipse 68% 72% at 50% 48%, black 48%, transparent 98%)",
                    }}
                  />
                  <div className="pointer-events-none absolute bottom-3 right-3 flex h-7 w-7 items-center justify-center rounded-full border border-[#C0CAD8]/40 bg-[#0E1728]/70 text-[#F4F6F9] opacity-0 backdrop-blur-sm transition duration-300 group-hover:opacity-100">
                    <ZoomIn className="h-3.5 w-3.5" />
                  </div>
                </div>

                {/* Editorial Caption */}
                <div className="mt-2 px-1">
                  <p className="text-[9.5px] font-medium tracking-[0.22em] text-[#98A8BE]">
                    {String(realIndex).padStart(2, "0")}
                  </p>
                  <h3 className="font-display mt-0.5 text-sm font-medium tracking-wide text-[#F4F6F9] sm:text-base">
                    {lang === "mm" ? item.titleMm : item.titleEn}
                  </h3>
                  <p className="mt-0.5 text-[10.5px] leading-relaxed text-[#C0CAD8]/75 sm:text-xs">
                    {lang === "mm" ? item.captionMm : item.captionEn}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Midnight Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070E1A]/95 p-4 backdrop-blur-md"
            onClick={closeLightbox}
          >
            {/* Top Bar */}
            <div
              className="absolute inset-x-0 top-0 flex items-center justify-between px-5 py-4 text-[#F4F6F9]"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="rounded-full border border-[#C0CAD8]/30 bg-[#152238]/80 px-3.5 py-1 text-xs font-medium tracking-widest text-[#D6E0EE]">
                {selectedIndex + 1} / {photos.length}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C0CAD8]/40 bg-[#152238]/80 text-[#F4F6F9] transition hover:border-[#FFFDF7] hover:bg-[#23385A]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Main Photo */}
            <div
              className="relative flex w-full max-w-4xl items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photo"
                className="absolute left-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#C0CAD8]/40 bg-[#152238]/80 text-[#F4F6F9] backdrop-blur-sm transition hover:border-[#FFFDF7] hover:bg-[#23385A] sm:-left-14"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <div className="flex flex-col items-center">
                <motion.img
                  key={selectedIndex}
                  src={photos[selectedIndex].src}
                  alt={
                    lang === "mm"
                      ? photos[selectedIndex].titleMm
                      : photos[selectedIndex].titleEn
                  }
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  className="max-h-[70vh] w-auto rounded-2xl border border-[#C0CAD8]/35 object-contain shadow-[0_24px_60px_rgba(0,0,0,0.7)]"
                />
                <p className="font-display mt-4 text-lg tracking-wide text-[#FFFDF7]">
                  {lang === "mm"
                    ? photos[selectedIndex].titleMm
                    : photos[selectedIndex].titleEn}
                </p>
                <p className="mt-0.5 text-xs text-[#C0CAD8]/80">
                  {lang === "mm"
                    ? photos[selectedIndex].captionMm
                    : photos[selectedIndex].captionEn}
                </p>
              </div>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="absolute right-2 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#C0CAD8]/40 bg-[#152238]/80 text-[#F4F6F9] backdrop-blur-sm transition hover:border-[#FFFDF7] hover:bg-[#23385A] sm:-right-14"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
