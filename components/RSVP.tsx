"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Send, Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export const GOOGLE_SHEET_URL =
  "https://script.google.com/macros/s/AKfycbwTWYW00HkYvJobJ0jitTAen06L47uJHKnwSrrmo3Gbo9m_HHb7v40aAR1evkhckfW-1Q/exec";

export type RSVPEntry = {
  id: string;
  name: string;
  attendance: string;
  guests: string;
  food?: string;
  phone: string;
  wish: string;
  submittedAt: string;
};

export default function RSVP() {
  const { lang } = useLanguage();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [hasError, setHasError] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setHasError(false);
    setSubmitting(true);

    const form = event.currentTarget;
    const formData = new FormData(form);

    const newEntry: RSVPEntry = {
      id: String(Date.now()),
      name: String(formData.get("name") ?? "").trim(),
      attendance: String(formData.get("attendance") ?? ""),
      guests: String(formData.get("guests") ?? "1"),
      phone: String(formData.get("phone") ?? "").trim(),
      wish: String(formData.get("wish") ?? "").trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      await fetch(GOOGLE_SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(newEntry),
      });

      form.reset();
      setSubmitted(true);
      confetti({
        particleCount: 110,
        spread: 75,
        origin: { y: 0.72 },
        colors: ["#C0CAD8", "#F4F6F9", "#98A8BE", "#FFFFFF"],
      });
    } catch (submitError) {
      console.error("Unable to save wedding RSVP.", submitError);
      setHasError(true);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="rsvp"
      className="relative overflow-hidden bg-[#0E1728] bg-cover bg-center px-4 py-20 sm:px-8 sm:py-28"
      style={{
        backgroundImage: "url('/rsvp-bg.jpg')",
      }}
    >
      {/* နောက်ခံပုံကို စာသားတွေ ပိုကြည်စေဖို့ ဖျော့ဖျော့လေးအုပ်ထား */}
      <div className="pointer-events-none absolute inset-0 bg-[#0B1628]/45" />

      <div className="relative z-10 mx-auto max-w-2xl">
        {/* Main Luxury RSVP Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl border border-[#C0CAD8]/50 bg-[#101B2E]/85 px-6 py-12 shadow-[0_28px_70px_rgba(0,0,0,0.55)] backdrop-blur-md sm:px-12 sm:py-14"
        >
          {/* Vintage Double-Border Frame */}
          <div className="pointer-events-none absolute inset-3 rounded-2xl border border-[#C0CAD8]/30" />
          <div className="pointer-events-none absolute inset-4 rounded-xl border border-[#C0CAD8]/15" />

          {/* Top / Bottom Center Ornaments */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-2 -translate-x-1/2 bg-[#101B2E] px-2 text-[10px] text-[#C0CAD8]"
          >
            ◆
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 bg-[#101B2E] px-2 text-[10px] text-[#C0CAD8]"
          >
            ◆
          </span>

          <div className="relative z-10">
            {/* Heading */}
            <div className="text-center">
              <span className="mb-2 block text-sm tracking-[0.25em] text-[#C0CAD8]">
                ❦
              </span>
              <p
                className={
                  lang === "mm"
                    ? "inline-flex items-center gap-1.5 text-xs font-medium tracking-normal text-[#C0CAD8]"
                    : "inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.28em] text-[#C0CAD8]"
                }
              >
                <Sparkles className="h-3.5 w-3.5 text-[#D6E0EE]" />
                <span>
                  {lang === "mm"
                    ? "လူကြီးမင်းအတွက် နေရာလေး စီစဉ်ထားပါသည်"
                    : "A SEAT HAS BEEN RESERVED FOR YOU"}
                </span>
              </p>

              <h2
                className={`font-display mt-3 font-light text-[#FFFDF7] ${
                  lang === "mm"
                    ? "text-2xl leading-[1.6] sm:text-4xl sm:leading-[1.45]"
                    : "text-3xl sm:text-5xl"
                }`}
              >
                {lang === "mm" ? (
                  <>
                    မင်္ဂလာပွဲသို့
                    <br />
                    ကြွရောက်ချီးမြှင့်ပါမည်လား?
                  </>
                ) : (
                  "Will You Join Our Celebration?"
                )}
              </h2>

              <div className="mx-auto my-5 flex items-center justify-center gap-3">
                <span className="h-[1px] w-12 bg-[#C0CAD8]/40" />
                <span className="text-[10px] text-[#C0CAD8]">◆</span>
                <span className="h-[1px] w-12 bg-[#C0CAD8]/40" />
              </div>

              <p
                className={`mx-auto max-w-md text-xs text-[#D6E0EE]/85 sm:text-sm ${
                  lang === "mm" ? "leading-7" : "leading-6"
                }`}
              >
                {lang === "mm"
                  ? "၂၀၂၆ ခုနှစ်၊ နိုဝင်ဘာလ (၃၀) ရက်နေ့ နောက်ဆုံးထား၍ အကြောင်းပြန်ကြားပေးပါရန် မေတ္တာရပ်ခံအပ်ပါသည်။"
                  : "Kindly respond by November 30, 2026. Your presence and blessings would be our greatest honor."}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="mt-9 space-y-6">
              {/* Full Name */}
              <label className="block text-xs font-medium tracking-wide text-[#C0CAD8]">
                {lang === "mm"
                  ? "လူကြီးမင်း၏ အမည်အပြည့်အစုံ *"
                  : "Your Full Name *"}
                <input
                  required
                  name="name"
                  autoComplete="name"
                  maxLength={100}
                  className="mt-2 w-full border-b border-[#C0CAD8]/35 bg-transparent px-0 py-3 text-sm text-[#F4F6F9] placeholder-[#98A8BE]/60 outline-none transition focus:border-[#FFFDF7]"
                  placeholder={
                    lang === "mm" ? "အမည် ထည့်သွင်းပါ" : "Enter your full name"
                  }
                />
              </label>

              {/* Attendance Radio Pills */}
              <fieldset>
                <legend className="mb-3 text-xs font-medium tracking-wide text-[#C0CAD8]">
                  {lang === "mm"
                    ? "မင်္ဂလာပွဲသို့ တက်ရောက်နိုင်ခြင်း ရှိ/မရှိ? *"
                    : "Will you be attending? *"}
                </legend>
                <div className="flex flex-wrap gap-3">
                  <label className="flex cursor-pointer items-center gap-2 rounded-full border border-[#C0CAD8]/30 bg-[#162238]/60 px-4 py-2.5 text-xs text-[#D6E0EE] transition hover:border-[#C0CAD8]/60 has-[:checked]:border-[#FFFDF7] has-[:checked]:bg-[#243B61] has-[:checked]:text-[#FFFDF7]">
                    <input
                      required
                      type="radio"
                      name="attendance"
                      value="Joyfully accepts"
                      className="accent-[#C0CAD8]"
                    />
                    <span>
                      {lang === "mm"
                        ? "ဝမ်းမြောက်စွာ တက်ရောက်ပါမည်"
                        : "Joyfully accepts"}
                    </span>
                  </label>
                  <label className="flex cursor-pointer items-center gap-2 rounded-full border border-[#C0CAD8]/30 bg-[#162238]/60 px-4 py-2.5 text-xs text-[#D6E0EE] transition hover:border-[#C0CAD8]/60 has-[:checked]:border-[#FFFDF7] has-[:checked]:bg-[#243B61] has-[:checked]:text-[#FFFDF7]">
                    <input
                      required
                      type="radio"
                      name="attendance"
                      value="Regretfully declines"
                      className="accent-[#C0CAD8]"
                    />
                    <span>
                      {lang === "mm"
                        ? "မတက်ရောက်နိုင်ပါသဖြင့် ခွင့်လွှတ်ပါရန်"
                        : "Regretfully declines"}
                    </span>
                  </label>
                </div>
              </fieldset>

              {/* Guests Count */}
              <label className="block text-xs font-medium tracking-wide text-[#C0CAD8]">
                {lang === "mm" ? "တက်ရောက်မည့် လူဦးရေ" : "Number of Guests"}
                <select
                  name="guests"
                  defaultValue="1"
                  className="mt-2 w-full border-b border-[#C0CAD8]/35 bg-transparent py-3 text-sm text-[#F4F6F9] outline-none transition focus:border-[#FFFDF7]"
                >
                  {[1, 2, 3, 4, 5, 6].map((number) => (
                    <option
                      key={number}
                      value={number}
                      className="bg-[#101B2E] text-[#F4F6F9]"
                    >
                      {lang === "mm"
                        ? `${number} ဦး`
                        : `${number} ${number === 1 ? "Guest" : "Guests"}`}
                    </option>
                  ))}
                </select>
              </label>

              {/* Phone */}
              <label className="block text-xs font-medium tracking-wide text-[#C0CAD8]">
                {lang === "mm" ? "ဆက်သွယ်ရန် ဖုန်းနံပါတ်" : "Contact Phone Number"}
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={30}
                  className="mt-2 w-full border-b border-[#C0CAD8]/35 bg-transparent px-0 py-3 text-sm text-[#F4F6F9] placeholder-[#98A8BE]/60 outline-none transition focus:border-[#FFFDF7]"
                  placeholder={
                    lang === "mm"
                      ? "အကြောင်းကြားစရာရှိပါက ဆက်သွယ်နိုင်ရန်"
                      : "Optional phone number for updates"
                  }
                />
              </label>

              {/* Wishes */}
              <label className="block text-xs font-medium tracking-wide text-[#C0CAD8]">
                {lang === "mm"
                  ? "မင်္ဂလာမောင်နှံအတွက် ဆုမွန်ကောင်းစကား"
                  : "Wedding Wishes for the Couple"}{" "}
                <span className="text-[#98A8BE]">
                  {lang === "mm"
                    ? "(မင်္ဂလာမောင်နှံထံ တိုက်ရိုက်ပေးပို့မည်)"
                    : "(Sent directly to the couple)"}
                </span>
                <textarea
                  name="wish"
                  rows={3}
                  maxLength={500}
                  className="mt-2 w-full resize-y border-b border-[#C0CAD8]/35 bg-transparent px-0 py-3 text-sm leading-relaxed text-[#F4F6F9] placeholder-[#98A8BE]/60 outline-none transition focus:border-[#FFFDF7]"
                  placeholder={
                    lang === "mm"
                      ? "ကြည်နူးဖွယ် ဆုမွန်ကောင်းစကားလေး ရေးသားပေးပါ..."
                      : "Write your heartfelt wishes for the couple..."
                  }
                />
              </label>

              {/* Error / Success Messages */}
              {hasError && (
                <p role="alert" className="text-xs leading-relaxed text-rose-300 sm:text-sm">
                  {lang === "mm"
                    ? "လူကြီးမင်း၏ အကြောင်းပြန်ကြားချက်ကို ပေးပို့၍မရပါ။ အင်တာနက်လိုင်း စစ်ဆေးပြီး ထပ်မံကြိုးစားကြည့်ပါ။"
                    : "Unable to send your RSVP. Please check your internet connection and try again."}
                </p>
              )}
              {submitted && (
                <p
                  role="status"
                  className="rounded-xl border border-emerald-400/30 bg-emerald-950/40 px-4 py-3 text-xs leading-relaxed text-emerald-200 sm:text-sm"
                >
                  {lang === "mm"
                    ? "ကျေးဇူးတင်ပါသည်! လူကြီးမင်း၏ အကြောင်းပြန်ကြားချက်နှင့် ဆုမွန်ကောင်းစကားကို မင်္ဂလာမောင်နှံထံ ပေးပို့ပြီးပါပြီ။"
                    : "Thank you! Your RSVP and warm wishes have been sent to the couple."}
                </p>
              )}

              {/* Submit Button */}
              <div className="pt-2 text-center">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#C0CAD8]/70 bg-gradient-to-r from-[#1D2F4D] via-[#263C61] to-[#1D2F4D] px-8 py-3.5 text-xs font-semibold tracking-wider text-[#FFFDF7] shadow-[0_10px_28px_rgba(0,0,0,0.4)] transition duration-300 hover:scale-[1.03] hover:border-[#FFFDF7] hover:shadow-[0_0_24px_rgba(192,202,216,0.28)] active:scale-95 disabled:opacity-50"
                >
                  <span>
                    {submitting
                      ? lang === "mm"
                        ? "ပေးပို့နေပါသည်..."
                        : "Sending..."
                      : lang === "mm"
                        ? "အတည်ပြုပေးပို့မည်"
                        : "Confirm RSVP"}
                  </span>
                  <Send size={14} />
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
