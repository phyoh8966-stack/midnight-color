"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check, Copy, Gift, Heart } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "./LanguageContext";

export default function WeddingGift() {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  async function copyDemoGiftInfo() {
    try {
      await navigator.clipboard.writeText(
        "KBZPay recipient: Aung Ko & May Thu (Demo)\nPhone: 09-XXXXXXXXX"
      );
      setCopied(true);
      setCopyError(false);
      setTimeout(() => setCopied(false), 3000);
    } catch (error) {
      console.error("Unable to copy demo gift information.", error);
      setCopyError(true);
    }
  }

  return (
    <section
      id="wedding-gift"
      className="relative overflow-hidden bg-[#0E1728] bg-cover bg-center px-4 py-20 text-center sm:px-6 sm:py-28"
      style={{
        backgroundImage: "url('/gift-bg.jpg')",
      }}
    >
      {/* နောက်ခံပုံကို စာသားတွေနဲ့ ပိုညီအောင် ဖျော့ဖျော့လေးအုပ်ထား */}
      <div className="pointer-events-none absolute inset-0 bg-[#0B1628]/35" />

      <div className="relative z-10 mx-auto max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl border border-[#C0CAD8]/50 bg-[#152238]/80 px-7 py-12 shadow-[0_28px_70px_rgba(0,0,0,0.5)] backdrop-blur-md sm:px-10 sm:py-14"
        >
          {/* အတွင်းဘောင် နှစ်ထပ် (Single Double-Border Vintage Frame) */}
          <div className="pointer-events-none absolute inset-3 rounded-2xl border border-[#C0CAD8]/35" />
          <div className="pointer-events-none absolute inset-4 rounded-xl border border-[#C0CAD8]/15" />

          {/* အပေါ် / အောက် အလယ် အလှဆင်သင်္ကေတ (◆) */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-2 -translate-x-1/2 bg-[#152238] px-2 text-[10px] text-[#C0CAD8]"
          >
            ◆
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 bg-[#152238] px-2 text-[10px] text-[#C0CAD8]"
          >
            ◆
          </span>

          <div className="relative z-10">
            {/* Top Ornament & Icon */}
            <span className="mb-2 block text-sm tracking-[0.25em] text-[#C0CAD8]">
              ❦
            </span>
            <div className="mx-auto mb-4 flex h-13 w-13 items-center justify-center rounded-full border border-[#C0CAD8]/45 bg-[#1D2F4D]/85 text-[#D6E0EE] shadow-[0_0_20px_rgba(192,202,216,0.22)]">
              <Gift className="h-6 w-6" />
            </div>

            {/* Heading */}
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#C0CAD8]">
              With Love &amp; Gratitude
            </p>
            <h2 className="font-display mt-2 text-2xl font-bold tracking-wide text-[#FFFDF7] sm:text-3xl">
              {lang === "mm" ? "မင်္ဂလာလက်ဖွဲ့" : "Wedding Gift"}
            </h2>

            {/* Divider */}
            <div className="my-5 flex items-center justify-center gap-3">
              <span className="h-[1px] w-10 bg-[#C0CAD8]/40" />
              <Heart className="h-3 w-3 fill-[#C0CAD8] text-[#C0CAD8]" />
              <span className="h-[1px] w-10 bg-[#C0CAD8]/40" />
            </div>

            {/* Romantic Message */}
            <p className="text-xs leading-relaxed text-[#D6E0EE]/90 sm:text-sm sm:leading-7">
              {lang === "mm"
                ? "ချစ်ခင်ရပါသော မိတ်ဆွေများ၏ ကြွရောက်ချီးမြှင့်မှုသည် ကျွန်ုပ်တို့အတွက် အကောင်းဆုံး မင်္ဂလာလက်ဆောင် ဖြစ်ပါသည်။ မေတ္တာလက်ဆောင် ပေးပို့လိုပါက အောက်ပါ KBZPay ဖြင့် scan ဖတ်၍ ပေးပို့နိုင်ပါသည်။"
                : "Your presence and blessings are the greatest gift we could ask for. Should you wish to honor us with a wedding gift, you may kindly scan the KBZPay QR code below."}
            </p>

            {/* Glowing QR Code Frame */}
            <div className="mx-auto mt-7 max-w-[235px] rounded-2xl border border-[#C0CAD8]/60 bg-[#F8F9FB] p-3 shadow-[0_12px_36px_rgba(0,0,0,0.4),0_0_24px_rgba(192,202,216,0.18)]">
              <div className="overflow-hidden rounded-xl border border-stone-200/80">
                <Image
                  src="/demo-kpay.png"
                  alt="Demo KBZPay QR code"
                  width={1792}
                  height={2400}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>

            {/* Account Info */}
            <div className="mt-5 space-y-1">
              <p className="text-sm font-semibold tracking-wide text-[#FFFDF7]">
                Aung Ko &amp; May Thu (Demo)
              </p>
              <p className="text-xs tracking-wider text-[#C0CAD8]">
                09-XXXXXXXXX
              </p>
            </div>

            {/* Copy Button */}
            <button
              type="button"
              onClick={copyDemoGiftInfo}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#C0CAD8]/60 bg-[#1D2F4D]/85 px-6 py-2.5 text-xs font-medium tracking-wide text-[#F4F6F9] shadow-md transition duration-300 hover:scale-[1.03] hover:border-[#FFFDF7] hover:bg-[#273E63] active:scale-95"
            >
              {copied ? (
                <Check size={14} className="text-emerald-300" />
              ) : (
                <Copy size={14} className="text-[#D6E0EE]" />
              )}
              <span>
                {lang === "mm"
                  ? "အကောင့်အချက်အလက် ကူးယူရန်"
                  : "Copy gift account info"}
              </span>
            </button>

            {copied && (
              <p aria-live="polite" className="mt-2.5 text-xs text-emerald-300">
                {lang === "mm"
                  ? "အကောင့်အချက်အလက် ကူးယူပြီးပါပြီ။"
                  : "Gift account info copied."}
              </p>
            )}

            {copyError && (
              <p aria-live="polite" className="mt-2.5 text-xs text-[#C0CAD8]">
                {lang === "mm"
                  ? "ကူးယူ၍မရပါ။ အကောင့်အမည်နှင့် ဖုန်းနံပါတ်ကို ကိုယ်တိုင်ရွေးချယ်ကူးယူပေးပါ။"
                  : "Copy is unavailable. Please select the account name and phone number to copy them."}
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
