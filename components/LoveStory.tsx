"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageContext";

const milestones = [
  {
    dateMm: "၂၀၂၁ ခုနှစ် • ပထမဆုံး ဆုံတွေ့ခြင်း",
    dateEn: "2021 • FIRST MEETING",
    titleMm: "အမှတ်မထင် စတင်ခဲ့သော တွေ့ဆုံမှု",
    titleEn: "Where Our Story Began",
    descMm:
      "မိတ်ဆွေများ၏ ဆုံစည်းပွဲလေးတစ်ခုမှာ အမှတ်မထင် စတင်တွေ့ဆုံခဲ့ကြပြီး ရိုးရှင်းနွေးထွေးတဲ့ စကားဝိုင်းလေးတွေကနေ နှစ်ဦးသား ရင်းနှီးခင်မင်မှု စတင်ခဲ့ပါသည်။",
    descEn:
      "We met unexpectedly at a gathering of mutual friends, where simple, warm conversations sparked the beginning of a lifelong connection.",
    image: "/gallery-1.jpg",
  },
  {
    dateMm: "၂၀၂၂ ခုနှစ် • ချစ်သူဘဝ အစ",
    dateEn: "2022 • FELL IN LOVE",
    titleMm: "နှလုံးသားချင်း နီးစပ်ခဲ့သည့် နေ့ရက်",
    titleEn: "Two Hearts Became One",
    descMm:
      "တစ်ဦးအပေါ်တစ်ဦး နားလည်မှု၊ ဂရုစိုက်မှုတွေနဲ့အတူ ဘဝခရီးလမ်းကို လက်တွဲလျှောက်လှမ်းဖို့ ဆုံးဖြတ်ခဲ့ကြတဲ့ အမှတ်တရ နေ့ရက်လေး ဖြစ်ပါသည်။",
    descEn:
      "Through mutual understanding and genuine care, we decided to walk side by side through every chapter of life.",
    image: "/gallery-2.jpg",
  },
  {
    dateMm: "၂၀၂၅ ခုနှစ် • စေ့စပ်မင်္ဂလာ",
    dateEn: "2025 • THE ENGAGEMENT",
    titleMm: "ထာဝရအတွက် ပေးအပ်ခဲ့သော ကတိသစ္စာ",
    titleEn: "A Promise for Forever",
    descMm:
      "နှစ်ဖက်မိဘဆွေမျိုးများ၏ ရှေ့မှောက်မှာ တစ်သက်တာ လက်တွဲဖော်အဖြစ် ရှေ့ဆက်ကြဖို့ ခိုင်မာသော ကတိသစ္စာ ပြုခဲ့ကြပါသည်။",
    descEn:
      "In the presence of our beloved parents and families, we exchanged heartfelt promises to stand by each other forever.",
    image: "/gallery-3.jpg",
  },
  {
    dateMm: "ဒီဇင်ဘာ ၇၊ ၂၀၂၆ • မင်္ဂလာအခမ်းအနား",
    dateEn: "DEC 7, 2026 • THE WEDDING DAY",
    titleMm: "ဘဝသစ်တစ်ခု၏ အစ",
    titleEn: "Beginning of Our Forever",
    descMm:
      "ချစ်ခင်ရပါသော မိဘဆွေမျိုး မိတ်သင်္ဂဟများ၏ ကောင်းချီးမင်္ဂလာများနှင့်အတူ ကြည်နူးပျော်ရွှင်ဖွယ် မိသားစုဘဝသစ်လေးကို စတင်တည်ဆောက်တော့မှာ ဖြစ်ပါသည်။",
    descEn:
      "Surrounded by the blessings of family and friends, we joyfully begin our new chapter together as husband and wife.",
    image: "/gallery-4.jpg",
  },
];

export default function LoveStory() {
  const { lang } = useLanguage();

  return (
    <section
      id="love-story"
      className="relative overflow-hidden bg-[#101B2E] bg-cover bg-center px-2 py-16 sm:px-6 sm:py-24 md:px-8 md:py-28"
      style={{
        backgroundImage: "url('/lovestory-bg.jpg')",
      }}
    >
      {/* နောက်ခံပုံကို စာသားတွေနဲ့ ပိုညီအောင် ဖျော့ဖျော့လေးအုပ်ထား */}
      <div className="pointer-events-none absolute inset-0 bg-[#0B1628]/35" />

      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 text-center sm:mb-14 md:mb-16"
        >
          <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#C0CAD8] sm:text-[11px]">
            <Sparkles className="h-3.5 w-3.5 text-[#D6E0EE]" />
            <span>OUR JOURNEY OF LOVE</span>
          </p>
          <h2 className="font-display mt-2.5 text-3xl font-light tracking-wide text-[#F4F6F9] drop-shadow-sm sm:text-4xl md:text-5xl">
            Our Love Story
          </h2>
          <p className="mt-2 text-[11px] tracking-wide text-[#98A8BE] sm:text-sm">
            {lang === "mm"
              ? "မောင်နှံတို့၏ ချစ်ခရီးလမ်း မှတ်တိုင်များ"
              : "Cherished milestones on our path to forever"}
          </p>
          <div className="mx-auto mt-4 flex items-center justify-center gap-3">
            <span className="h-[1px] w-10 bg-[#C0CAD8]/45 sm:w-12" />
            <Heart className="h-3 w-3 fill-[#C0CAD8] text-[#C0CAD8] sm:h-3.5 sm:w-3.5" />
            <span className="h-[1px] w-10 bg-[#C0CAD8]/45 sm:w-12" />
          </div>
        </motion.div>

        {/* Timeline (ဖုန်း + လက်ပ်တော့ နှစ်မျိုးလုံး ဘေးချင်းယှဉ် တွဲပေါ်မယ်) */}
        <div className="relative">
          {/* Center Glowing Vertical Line */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-1/2 top-4 w-[1.5px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#C0CAD8]/60 to-transparent"
          />

          <div className="space-y-8 sm:space-y-12 md:space-y-16">
            {milestones.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={item.titleEn}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.65, delay: 0.08 }}
                  className={`relative flex items-center ${
                    isEven ? "flex-row" : "flex-row-reverse"
                  }`}
                >
                  {/* Timeline Heart Node (အမြဲတမ်း အလယ်တည့်တည့်) */}
                  <div className="absolute left-1/2 top-1/2 z-10 flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#C0CAD8]/80 bg-[#162238] shadow-[0_0_12px_rgba(192,202,216,0.4)] sm:h-7 sm:w-7 md:h-8 md:w-8">
                    <Heart className="h-2.5 w-2.5 fill-[#D6E0EE] text-[#D6E0EE] sm:h-3 sm:w-3 md:h-3.5 md:w-3.5" />
                  </div>

                  {/* Photo Frame (ဘယ်/ညာ တစ်ခြမ်း) */}
                  <div className="w-1/2 px-3 sm:px-5 md:px-8">
                    <div className="group overflow-hidden rounded-xl border border-[#C0CAD8]/35 bg-[#162238]/60 p-1 shadow-[0_8px_24px_rgba(0,0,0,0.35)] backdrop-blur-sm transition duration-300 hover:border-[#C0CAD8]/75 sm:rounded-2xl sm:p-1.5 md:rounded-3xl md:p-2">
                      <div className="relative h-32 overflow-hidden rounded-lg sm:h-48 sm:rounded-xl md:h-64 md:rounded-2xl">
                        <img
                          src={item.image}
                          alt={lang === "mm" ? item.titleMm : item.titleEn}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1628]/45 via-transparent to-transparent" />
                      </div>
                    </div>
                  </div>

                  {/* Glassmorphism Story Card (ဘယ်/ညာ တစ်ခြမ်း) */}
                  <div className="w-1/2 px-3 sm:px-5 md:px-8">
                    <div
                      className={`rounded-xl border border-[#C0CAD8]/30 bg-[#162238]/75 p-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.3)] backdrop-blur-md transition duration-300 hover:border-[#C0CAD8]/60 sm:rounded-2xl sm:p-4 md:rounded-3xl md:p-7 ${
                        isEven ? "text-left" : "text-right"
                      }`}
                    >
                      <span className="inline-block rounded-full border border-[#C0CAD8]/35 bg-[#23334e]/85 px-2 py-0.5 text-[8.5px] font-medium leading-tight tracking-wide text-[#D6E0EE] sm:px-3 sm:py-1 sm:text-[10px] md:text-[11px]">
                        {lang === "mm" ? item.dateMm : item.dateEn}
                      </span>
                      <h3 className="mt-1.5 text-[11px] font-bold leading-snug tracking-wide text-[#FFFDF7] sm:mt-2.5 sm:text-sm md:mt-3.5 md:text-xl">
                        {lang === "mm" ? item.titleMm : item.titleEn}
                      </h3>
                      <p className="mt-1 text-[9.5px] leading-relaxed text-[#D6E0EE]/90 sm:mt-2 sm:text-xs sm:leading-6 md:mt-2.5 md:text-sm md:leading-7">
                        {lang === "mm" ? item.descMm : item.descEn}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
