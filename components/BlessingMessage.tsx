"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Sparkles, Heart } from "lucide-react";
import { useLanguage } from "./LanguageContext";

interface WishItem {
  id: string;
  name: string;
  relation: string;
  message: string;
  time: string;
}

const DEFAULT_WISHES: WishItem[] = [
  {
    id: "1",
    name: "U Kyaw Swar & Daw Khin Mar",
    relation: "Family",
    message:
      "မင်္ဂလာမောင်နှံ နှစ်ဦးသား ယနေ့မှစ၍ နောင်နှစ်ပေါင်းများစွာတိုင် အိုအောင်မင်းအောင် ပေါင်းဖက်နိုင်ကြပါစေကြောင်း ဆုမွန်ကောင်းတောင်းအပ်ပါသည်။",
    time: "Just now",
  },
  {
    id: "2",
    name: "Htet Aung & Friends",
    relation: "Groom's Friends",
    message:
      "Wishing you both a lifetime filled with love, laughter, and endless happiness together. Congratulations!",
    time: "2 hours ago",
  },
  {
    id: "3",
    name: "Su Myat Noe",
    relation: "Bride's Bestie",
    message:
      "အမြဲတမ်း ပျော်ရွှင်ချမ်းမြေ့ပြီး ချစ်ခင်ကြင်နာစွာနဲ့ သာယာလှပတဲ့ မိသားစုဘဝလေး တည်ဆောက်နိုင်ပါစေ။",
    time: "5 hours ago",
  },
];

export default function BlessingMessage() {
  const { lang } = useLanguage();
  const [wishes, setWishes] = useState<WishItem[]>(DEFAULT_WISHES);
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // LocalStorage ထဲမှာ ဧည့်သည်ရေးထားတဲ့ ဆုတောင်းစကားတွေကို သိမ်းထားမယ်
  useEffect(() => {
    const saved = localStorage.getItem("vvip_blessing_wishes");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setWishes(parsed);
        }
      } catch {
        // ignore parse error
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newWish: WishItem = {
      id: Date.now().toString(),
      name: name.trim(),
      relation: relation.trim() || (lang === "mm" ? "မိတ်ဆွေ" : "Guest"),
      message: message.trim(),
      time: lang === "mm" ? "ယခုလေးတင်" : "Just now",
    };

    const updated = [newWish, ...wishes];
    setWishes(updated);
    localStorage.setItem("vvip_blessing_wishes", JSON.stringify(updated));

    setName("");
    setRelation("");
    setMessage("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section
      id="blessings"
      className="relative overflow-hidden bg-[#0E1728] px-4 py-20 sm:px-8 sm:py-28"
    >
      <div className="relative z-10 mx-auto max-w-2xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 text-center"
        >
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#C0CAD8]/40 bg-[#152238]/75 px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#D6E0EE]">
            <Sparkles className="h-3 w-3 text-[#C0CAD8]" />
            <span>BLESSING MESSAGES</span>
          </div>
          <h2 className="font-display mt-2 text-3xl font-light italic tracking-wide text-[#FFFDF7] sm:text-5xl">
            {lang === "mm" ? "မင်္ဂလာဆုတောင်းစကားများ" : "Wedding Blessings"}
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-[#D6E0EE]/85 sm:text-sm">
            {lang === "mm"
              ? "မင်္ဂလာမောင်နှံအတွက် အမှတ်တရ ဆုတောင်းစကားလေးများ ရေးသားပေးပို့နိုင်ပါသည်"
              : "Leave a heartfelt note or blessing for the newlyweds"}
          </p>
        </motion.div>

        {/* Wish Input Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75 }}
          onSubmit={handleSubmit}
          className="mb-10 rounded-3xl border border-[#C0CAD8]/40 bg-[#152238]/85 p-6 shadow-xl backdrop-blur-md sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-wider text-[#C0CAD8]">
                {lang === "mm" ? "အမည် *" : "Your Name *"}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={lang === "mm" ? "ဥပမာ - မောင်မောင်" : "Enter your name"}
                className="w-full rounded-xl border border-[#C0CAD8]/30 bg-[#101B2E]/80 px-4 py-2.5 text-sm text-[#F4F6F9] placeholder-[#98A8BE]/60 outline-none transition focus:border-[#FFFDF7]"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-wider text-[#C0CAD8]">
                {lang === "mm" ? "တော်စပ်ပုံ / အဖွဲ့" : "Relationship (Optional)"}
              </label>
              <input
                type="text"
                value={relation}
                onChange={(e) => setRelation(e.target.value)}
                placeholder={
                  lang === "mm" ? "ဥပမာ - သတို့သားသူငယ်ချင်း" : "e.g. Family, Friend"
                }
                className="w-full rounded-xl border border-[#C0CAD8]/30 bg-[#101B2E]/80 px-4 py-2.5 text-sm text-[#F4F6F9] placeholder-[#98A8BE]/60 outline-none transition focus:border-[#FFFDF7]"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-wider text-[#C0CAD8]">
              {lang === "mm" ? "ဆုတောင်းစကား *" : "Blessing Message *"}
            </label>
            <textarea
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                lang === "mm"
                  ? "မင်္ဂလာမောင်နှံအတွက် ဆုတောင်းစကား ရေးသားပါ..."
                  : "Write your wishes for Shin Thant & Aye Myat..."
              }
              className="w-full resize-y rounded-xl border border-[#C0CAD8]/30 bg-[#101B2E]/80 px-4 py-3 text-sm text-[#F4F6F9] placeholder-[#98A8BE]/60 outline-none transition focus:border-[#FFFDF7]"
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            {submitted ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
                <Heart className="h-3.5 w-3.5 fill-emerald-300 text-emerald-300" />
                {lang === "mm"
                  ? "ဆုတောင်းစကား ပေးပို့ပြီးပါပြီ"
                  : "Thank you for your blessing!"}
              </span>
            ) : (
              <span className="text-[11px] text-[#98A8BE]">
                {wishes.length}{" "}
                {lang === "mm" ? "ခု ရေးသားထားပါသည်" : "blessings shared"}
              </span>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full border border-[#C0CAD8]/70 bg-gradient-to-r from-[#1D2F4D] via-[#263C61] to-[#1D2F4D] px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#FFFDF7] shadow-md transition hover:scale-[1.03] hover:border-[#FFFDF7] active:scale-95"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{lang === "mm" ? "ဆုတောင်းပို့မည်" : "Send Wish"}</span>
            </button>
          </div>
        </motion.form>

        {/* Wishes Feed (ကတ်တစ်ခုချင်းစီရဲ့ နောက်ခံမှာ blessing-bg.jpg ပေါ်မယ်) */}
        <div className="max-h-[520px] space-y-4 overflow-y-auto pr-1">
          <AnimatePresence initial={false}>
            {wishes.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                style={{
                  backgroundImage: "url('/blessing-bg.jpg')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
                className="relative overflow-hidden rounded-2xl border border-[#C0CAD8]/45 px-8 py-6 shadow-[0_10px_28px_rgba(0,0,0,0.4)] sm:px-14 sm:py-7"
              >
                {/* စာသားပိုကြည်စေဖို့ အလယ်မှာ မှောင်လွှာဖျော့ဖျော့လေး အုပ်ထား */}
                <div className="pointer-events-none absolute inset-0 bg-[#0B1628]/45" />

                <div className="relative z-10 text-center">
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <span className="font-serif text-base font-semibold tracking-wide text-[#FFFDF7] sm:text-lg">
                      {item.name}
                    </span>
                    <span className="rounded-full border border-[#C0CAD8]/40 bg-[#152238]/80 px-2.5 py-0.5 text-[10px] font-medium text-[#D6E0EE]">
                      {item.relation}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#F4F6F9] sm:text-[15px] sm:leading-7">
                    “{item.message}”
                  </p>

                  <p className="mt-2 text-[10px] tracking-wider text-[#C0CAD8]/80">
                    {item.time}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
