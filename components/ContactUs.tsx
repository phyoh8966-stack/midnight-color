"use client";

import { motion } from "framer-motion";
import { MessageCircle, Phone, Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageContext";

const contacts = [
  {
    role: "THE GROOM",
    roleMm: "သတို့သား",
    nameMm: "မောင်ရှင်းသန့်ကိုကို",
    nameEn: "Mg Shin Thant Ko Ko",
    phoneDisplay: "09-790 123 456",
    phoneHref: "tel:+959790123456",
    viberHref: "viber://chat?number=%2B959790123456",
  },
  {
    role: "THE BRIDE",
    roleMm: "သတို့သမီး",
    nameMm: "မအေးမြတ်နိုးမင်း",
    nameEn: "Ma Aye Myat Noe Min",
    phoneDisplay: "09-790 654 321",
    phoneHref: "tel:+959790654321",
    viberHref: "viber://chat?number=%2B959790654321",
  },
];

export default function ContactUs() {
  const { lang } = useLanguage();

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#0E1728] bg-cover bg-center px-4 py-20 sm:px-8 sm:py-28"
      style={{
        backgroundImage: "url('/contact-bg.jpg')",
      }}
    >
      {/* နောက်ခံပုံကို စာသားတွေ ပိုကြည်စေဖို့ ဖျော့ဖျော့လေးအုပ်ထား */}
      <div className="pointer-events-none absolute inset-0 bg-[#0B1628]/35" />

      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <p className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.3em] text-[#C0CAD8]">
            <Sparkles className="h-3.5 w-3.5 text-[#D6E0EE]" />
            <span>GET IN TOUCH</span>
          </p>
          <h2 className="font-display mt-3 text-4xl font-light tracking-wide text-[#FFFDF7] sm:text-5xl">
            Contact Us
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-[#D6E0EE]/85 sm:text-sm">
            {lang === "mm"
              ? "မင်္ဂလာပွဲနှင့် ပတ်သက်၍ မေးမြန်းစုံစမ်းလိုပါက မင်္ဂလာမောင်နှံထံ တိုက်ရိုက်ဆက်သွယ်နိုင်ပါသည်"
              : "For any inquiries regarding the wedding celebration, please feel free to reach out directly to the couple"}
          </p>
          <div className="mx-auto mt-5 flex items-center justify-center gap-3">
            <span className="h-[1px] w-12 bg-[#C0CAD8]/45" />
            <span className="text-[10px] text-[#C0CAD8]">◆</span>
            <span className="h-[1px] w-12 bg-[#C0CAD8]/45" />
          </div>
        </motion.div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {contacts.map((person, index) => (
            <motion.div
              key={person.role}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: index * 0.12 }}
              className="relative overflow-hidden rounded-3xl border border-[#C0CAD8]/45 bg-[#152238]/80 p-7 text-center shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#C0CAD8]/80 sm:p-9"
            >
              {/* Double-Border Vintage Frame */}
              <div className="pointer-events-none absolute inset-2.5 rounded-2xl border border-[#C0CAD8]/25" />

              <div className="relative z-10">
                <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#C0CAD8]">
                  {person.role}
                </p>
                {lang === "mm" && (
                  <span className="mt-1.5 inline-block rounded-full border border-[#C0CAD8]/30 bg-[#1D2F4D]/80 px-3.5 py-0.5 text-[11px] font-medium text-[#D6E0EE]">
                    {person.roleMm}
                  </span>
                )}

                <h3 className="mt-4 text-xl font-bold tracking-wide text-[#FFFDF7] sm:text-2xl">
                  {lang === "mm" ? person.nameMm : person.nameEn}
                </h3>

                <p className="mt-2 font-mono text-sm font-medium tracking-wider text-[#C0CAD8]">
                  {person.phoneDisplay}
                </p>

                <div className="mt-7 flex items-center justify-center gap-3">
                  <a
                    href={person.phoneHref}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#C0CAD8]/60 bg-gradient-to-r from-[#1D2F4D] via-[#263C61] to-[#1D2F4D] px-4 py-2.5 text-xs font-medium text-[#FFFDF7] shadow-md transition hover:border-[#FFFDF7] active:scale-95"
                  >
                    <Phone size={14} />
                    <span>{lang === "mm" ? "ဖုန်းခေါ်ရန်" : "Call Now"}</span>
                  </a>

                  <a
                    href={person.viberHref}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#C0CAD8]/45 bg-[#0F1B30]/70 px-4 py-2.5 text-xs font-medium text-[#D6E0EE] transition hover:border-[#FFFDF7] hover:bg-[#1D2F4D]/80 active:scale-95"
                  >
                    <MessageCircle size={14} />
                    <span>Viber</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
