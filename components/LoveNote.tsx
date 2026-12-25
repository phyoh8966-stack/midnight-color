"use client";

import { motion } from "framer-motion";
import { useLanguage } from "./LanguageContext";

export default function LoveNote() {
  const { lang } = useLanguage();

  return (
    <section
      id="love-note"
      className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#0E1728] bg-cover bg-center bg-no-repeat px-4 py-16 sm:min-h-[680px]"
      style={{
        backgroundImage: "url('/love-note-frame.jpg')",
      }}
    >
      {/* 9:16 စာရွက်အကွက်အတွင်း ကွက်တိဝင်မယ့် စာသား */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto w-[48%] max-w-[215px] pt-10 pb-2 text-center sm:w-full sm:max-w-[300px] sm:pt-14 sm:pb-6"
      >
        {/* ခေါင်းစဉ် */}
        <h2 className="font-display text-[14px] font-bold tracking-wide text-[#101B2E] sm:text-xl">
          {lang === "mm" ? "ကျေးဇူးတင်လွှာ" : "A Note of Gratitude"}
        </h2>

        <div className="mx-auto my-2 h-[1px] w-10 bg-[#B8934A]/60 sm:my-3 sm:w-14" />

        {/* ကျေးဇူးတင်စကား */}
        <p className="text-[9px] leading-[1.75] text-[#2C3A4F] sm:text-[12.5px] sm:leading-[1.85]">
          {lang === "mm"
            ? "ဘုရားသခင်၏ ကျေးဇူးတော်နှင့် ကောင်းချီးမင်္ဂလာအောက်တွင် ကျွန်ုပ်တို့နှစ်ဦး၏ ဘဝခရီးသစ်ကို စတင်လျှောက်လှမ်းမည့် ဤမင်္ဂလာနေ့ရက်မြတ်သို့ မေတ္တာစေတနာအပြည့်ဖြင့် ကြွရောက်ချီးမြှင့် ဆုတောင်းမေတ္တာပို့သပေးကြပါသော နှစ်ဖက်မိဘဆွေမျိုး မိတ်သဟာယ အပေါင်းတို့အား လှိုက်လှဲစွာ အထူးကျေးဇူးတင်ရှိအပ်ပါသည်။"
            : "By God’s grace and blessings, as we begin our new journey together, we extend our heartfelt gratitude to our beloved parents, relatives, and friends for gracing our wedding day with your presence, love, and prayers."}
        </p>

        {/* အောက်ခြေ မောင်နှံစာသား */}
        <div className="mt-3 border-t border-[#B8934A]/30 pt-2 sm:mt-5 sm:pt-3.5">
          <p className="text-[8.5px] font-medium tracking-[0.08em] text-[#B8934A] sm:text-[11px]">
            {lang === "mm" ? "မေတ္တာမင်္ဂလာအဖြာဖြာဖြင့်" : "With Love & Blessings,"}
          </p>
          <p className="font-display mt-1 text-[9.5px] font-bold leading-snug text-[#101B2E] sm:text-[13.5px]">
            {lang === "mm" ? (
              <>
                မောင်ရှင်းသန့်ကိုကို
                <br />
                နှင့် မအေးမြတ်နိုးမင်း
              </>
            ) : (
              "Mg Shin Thant Ko Ko & Ma Aye Myat Noe Min"
            )}
          </p>
        </div>
      </motion.div>
    </section>
  );
}
