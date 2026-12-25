"use client";

import { motion } from "framer-motion";
import { useLanguage } from "./LanguageContext";

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function InvitationCard() {
  const { lang } = useLanguage();

  return (
    <section
      className="relative overflow-hidden bg-[#f4f1ea] bg-cover bg-center px-4 py-14 sm:px-8 sm:py-24"
      style={{
        backgroundImage: "url('/invitation-section-bg.jpg')",
      }}
    >
      {/* အပေါ်/အောက် ဘောင်လိုင်းလေးတွေနဲ့ နောက်ခံအရောင် ပိုညီအောင် ဖျော့ဖျော့လေးအုပ်ထား */}
      <div className="pointer-events-none absolute inset-0 bg-[#f4f1ea]/15" />

      <div className="relative z-10 mx-auto max-w-lg">
        {/* ဖိတ်စာကတ် (Double-Border Vintage Frame + Midnight Background Image) */}
        <motion.div
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          style={{
            backgroundImage: "url('/midnight-card-bg.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          className="relative overflow-hidden rounded-2xl border border-[#C0CAD8]/70 bg-[#162238] px-7 py-14 text-center shadow-[0_24px_60px_rgba(11,22,40,0.45)] sm:px-12 sm:py-16"
        >
          {/* စာသားပိုကြည်စေမယ့် နောက်ခံအလွှာ */}
          <div className="pointer-events-none absolute inset-0 bg-[#0B1628]/25" />

          {/* အတွင်းဘောင် နှစ်ထပ် (Single Double-Border Vintage Frame) */}
          <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#C0CAD8]/50" />
          <div className="pointer-events-none absolute inset-4 rounded-lg border border-[#C0CAD8]/25" />

          {/* အပေါ် / အောက် အလယ် အလှဆင်သင်္ကေတ (◆) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-2 -translate-x-1/2 bg-[#111C30]/85 px-2 text-[10px] text-[#C0CAD8]"
          >
            ◆
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 bg-[#111C30]/85 px-2 text-[10px] text-[#C0CAD8]"
          >
            ◆
          </span>

          {/* အတွင်း Content Wrapper */}
          <div className="relative z-10">
            {/* ထိပ်ဆုံး Monogram (S & A) */}
            <div className="mx-auto mb-5 flex flex-col items-center">
              <span className="mb-1.5 text-sm tracking-[0.25em] text-[#C0CAD8]">
                ❦
              </span>
              <span className="font-display text-xl font-semibold tracking-[0.2em] text-[#F4F6F9] sm:text-2xl">
                S{" "}
                <span className="mx-0.5 text-base italic text-[#C0CAD8]">
                  &amp;
                </span>{" "}
                A
              </span>
            </div>

            {lang === "mm" ? (
              /* ================= မြန်မာ ဖိတ်စာ ================= */
              <motion.div
                key="mm-card"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                <h2 className="text-xl font-bold tracking-wider text-[#F4F6F9] sm:text-2xl">
                  နှစ်ဖက်မိဘများ နှင့် အတူ
                </h2>

                <div className="my-5 flex items-center justify-center gap-3">
                  <span className="h-[1px] w-12 bg-[#C0CAD8]/45" />
                  <span className="text-[10px] text-[#C0CAD8]">◆</span>
                  <span className="h-[1px] w-12 bg-[#C0CAD8]/45" />
                </div>

                {/* Groom & Parents */}
                <div className="space-y-1 text-sm text-[#D6E0EE] sm:text-base">
                  <p className="text-xs text-[#98A8BE] sm:text-sm">
                    ဦးမင်းသိန်း + ဒေါ်ခင်သီတာ တို့၏ ညီ/မောင်၊
                  </p>
                  <p className="text-xs text-[#98A8BE] sm:text-sm">
                    မောင်ကောင်းခန့်သူ ၏ အစ်ကို
                  </p>
                  <p className="font-semibold text-[#F4F6F9]">
                    ဦးကျော်ဇော + ဒေါ်အေးမြတ်မွန် တို့၏သား
                  </p>
                </div>

                <div className="my-4">
                  <h3 className="text-2xl font-bold tracking-wide text-[#FFFDF7] drop-shadow-sm sm:text-3xl">
                    မောင်ရှင်းသန့်ကိုကို
                  </h3>
                  <p className="mt-1 text-xs text-[#C0CAD8] sm:text-sm">
                    B.E. (Civil)
                  </p>
                </div>

                <p className="my-3 text-sm font-medium text-[#C0CAD8]">နှင့်</p>

                {/* Bride & Parents */}
                <div className="space-y-1 text-sm text-[#D6E0EE] sm:text-base">
                  <p className="text-xs text-[#98A8BE] sm:text-sm">
                    ဦးသီဟစိုး + ဒေါ်နွယ်နီအောင် တို့၏ညီမ
                  </p>
                  <p className="font-semibold text-[#F4F6F9]">
                    ဦးတင်မောင် + ဒေါ်မေသူဇာ တို့၏ သမီး
                  </p>
                </div>

                <div className="my-4">
                  <h3 className="text-2xl font-bold tracking-wide text-[#FFFDF7] drop-shadow-sm sm:text-3xl">
                    မအေးမြတ်နိုးမင်း
                  </h3>
                  <p className="mt-1 text-xs text-[#C0CAD8] sm:text-sm">
                    B.Com. (Hons)
                  </p>
                </div>

                <p className="mt-7 text-xs leading-relaxed text-[#D6E0EE] sm:text-sm">
                  တို့၏ ထိမ်းမြားမင်္ဂလာဆောင်ခြင်း အခမ်းအနားသို့ တက်ရောက်အားပေးကြပါရန် နွေးထွေးစွာဖြင့် ဖိတ်ကြားအပ်ပါသည်။
                </p>

                <div className="mt-6 rounded-xl border border-[#C0CAD8]/25 bg-[#0F1B30]/55 px-4 py-3.5 text-xs italic leading-relaxed text-[#D6E0EE] backdrop-blur-xs sm:text-sm">
                  <p className="mb-1 font-semibold not-italic text-[#F4F6F9]">
                    ရှင်မဿဲခရစ်ဝင် ၁၉:၆
                  </p>
                  <p>
                    “ထို့ကြောင့် လင်မယားတို့သည် နှစ်ဦး မဟုတ် တဦးတည်းဖြစ်၏။ ဘုရားသခင်ဘက်စပ်၍ ထမ်းဘိုးတင်တော်မူသောအရာကို လူမခွဲမခွါစေနှင့်ဟု မိန့်တော်မူ၏။”
                  </p>
                </div>

                <div className="mt-6 space-y-1 border-t border-[#C0CAD8]/25 pt-4 text-xs text-[#D6E0EE] sm:text-sm">
                  <p className="font-semibold text-[#F4F6F9]">
                    နေ့ရက် - ၀၇. ၁၂. ၂၀၂၆ ( တနင်္လာနေ့ )
                  </p>
                  <p>အချိန် - နံနက် (၀၉ : ၀၀) နာရီမှ နေ့လည် (၁၂ : ၀၀) နာရီထိ။</p>
                  <p className="pt-1 text-[#C0CAD8]">
                    နေရာ - Ceremon Ballroom,
                    <br />
                    ချမ်းအေးသာစံမြို့နယ်၊ မန္တလေးမြို့။
                  </p>
                </div>
              </motion.div>
            ) : (
              /* ================= ENGLISH INVITATION ================= */
              <motion.div
                key="en-card"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                <h2 className="font-serif text-xl font-semibold tracking-wide text-[#F4F6F9] sm:text-2xl">
                  Together with their parents
                </h2>

                <div className="my-5 flex items-center justify-center gap-3">
                  <span className="h-[1px] w-12 bg-[#C0CAD8]/45" />
                  <span className="text-[10px] text-[#C0CAD8]">◆</span>
                  <span className="h-[1px] w-12 bg-[#C0CAD8]/45" />
                </div>

                {/* Groom & Parents */}
                <div className="space-y-1 text-xs text-[#D6E0EE] sm:text-sm">
                  <p className="text-[#98A8BE]">
                    Younger brother of U Min Thein &amp; Daw Khin Thidar,
                  </p>
                  <p className="text-[#98A8BE]">
                    Elder brother of Mg Kaung Khant Thu,
                  </p>
                  <p className="font-semibold text-[#F4F6F9]">
                    Beloved son of U Kyaw Zaw &amp; Daw Aye Myat Mon
                  </p>
                </div>

                <div className="my-4">
                  <h3 className="font-serif text-2xl font-bold tracking-wide text-[#FFFDF7] drop-shadow-sm sm:text-3xl">
                    Mg Shin Thant Ko Ko
                  </h3>
                  <p className="mt-1 text-xs italic text-[#C0CAD8] sm:text-sm">
                    B.E. (Civil)
                  </p>
                </div>

                <p className="my-3 font-serif text-sm italic text-[#C0CAD8]">
                  and
                </p>

                {/* Bride & Parents */}
                <div className="space-y-1 text-xs text-[#D6E0EE] sm:text-sm">
                  <p className="text-[#98A8BE]">
                    Younger sister of U Thiha Soe &amp; Daw Nwe Ni Aung,
                  </p>
                  <p className="font-semibold text-[#F4F6F9]">
                    Beloved daughter of U Tin Maung &amp; Daw May Thuzar
                  </p>
                </div>

                <div className="my-4">
                  <h3 className="font-serif text-2xl font-bold tracking-wide text-[#FFFDF7] drop-shadow-sm sm:text-3xl">
                    Ma Aye Myat Noe Min
                  </h3>
                  <p className="mt-1 text-xs italic text-[#C0CAD8] sm:text-sm">
                    B.Com. (Hons)
                  </p>
                </div>

                <p className="mt-7 text-xs leading-relaxed text-[#D6E0EE] sm:text-sm">
                  cordially invite you to grace their wedding ceremony with your presence and blessings.
                </p>

                <div className="mt-6 rounded-xl border border-[#C0CAD8]/25 bg-[#0F1B30]/55 px-4 py-3.5 text-xs italic leading-relaxed text-[#D6E0EE] backdrop-blur-xs sm:text-sm">
                  <p className="mb-1 font-semibold not-italic text-[#F4F6F9]">
                    Matthew 19:6
                  </p>
                  <p>
                    “Therefore they are no longer two, but one flesh. What God has joined together, let no one separate.”
                  </p>
                </div>

                <div className="mt-6 space-y-1 border-t border-[#C0CAD8]/25 pt-4 text-xs text-[#D6E0EE] sm:text-sm">
                  <p className="font-semibold text-[#F4F6F9]">
                    Date: December 7, 2026 (Monday)
                  </p>
                  <p>Time: 9:00 AM – 12:00 PM</p>
                  <p className="pt-1 text-[#C0CAD8]">
                    Venue: Ceremon Ballroom,
                    <br />
                    Chanayethazan Township, Mandalay.
                  </p>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
