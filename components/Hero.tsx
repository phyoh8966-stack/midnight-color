"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";
import CountdownTimer from "@/components/CountdownTimer";
import { useLanguage } from "./LanguageContext";

const weddingDate = "2026-12-07T09:00:00+06:30"; // Dec 7, 2026 9:00 AM (Myanmar Time)

// မြန်မာစာ + အင်္ဂလိပ်စာ မပြတ်တောက်ဘဲ တစ်လုံးချင်း စာရိုက်သလို ပေါ်စေမယ့် helper
function splitGraphemes(text: string): string[] {
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter("my", { granularity: "grapheme" });
    return Array.from(segmenter.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

interface TypewriterTextProps {
  text: string;
  speed?: number;
  startDelay?: number;
  onComplete?: () => void;
  className?: string;
  showCursor?: boolean;
}

function TypewriterText({
  text,
  speed = 45,
  startDelay = 0,
  onComplete,
  className = "",
  showCursor = false,
}: TypewriterTextProps) {
  const graphemes = useMemo(() => splitGraphemes(text), [text]);
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(startDelay === 0);
  const doneRef = useRef(false);

  useEffect(() => {
    setCount(0);
    doneRef.current = false;
    setStarted(startDelay === 0);

    if (startDelay > 0) {
      const delayTimer = setTimeout(() => setStarted(true), startDelay);
      return () => clearTimeout(delayTimer);
    }
  }, [text, startDelay]);

  useEffect(() => {
    if (!started) return;

    if (count < graphemes.length) {
      const timer = setTimeout(() => {
        setCount((prev) => prev + 1);
      }, speed);
      return () => clearTimeout(timer);
    } else if (!doneRef.current) {
      doneRef.current = true;
      onComplete?.();
    }
  }, [started, count, graphemes.length, speed, onComplete]);

  const displayed = graphemes.slice(0, count).join("");
  const isTyping = started && count < graphemes.length;

  return (
    <span className={className}>
      {displayed}
      {showCursor && isTyping && (
        <span className="ml-0.5 inline-block h-[0.9em] w-[1.5px] animate-pulse bg-[#C0CAD8] align-middle" />
      )}
    </span>
  );
}

interface HeroProps {
  onOpenInvitation?: () => void;
  isOpen?: boolean;
  onStartMusic?: () => void;
  onVideoEnded?: () => void;
}

export default function Hero({
  onStartMusic,
  onVideoEnded,
}: HeroProps) {
  const { lang } = useLanguage();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [showContent, setShowContent] = useState(false);

  // စာကြောင်းတစ်ခုချင်း အစဉ်လိုက် ပေါ်လာစေမည့် step state
  const [step, setStep] = useState(0);

  const petals = useMemo(
    () =>
      Array.from({ length: 16 }, (_, index) => ({
        left: `${(index * 37 + 8) % 100}%`,
        delay: `${(index % 8) * -1.7}s`,
        duration: `${12 + (index % 5) * 2}s`,
      })),
    []
  );

  function revealContent() {
    setShowContent(true);
    setStep(1);
    onVideoEnded?.();
  }

  function handlePlayVideo() {
    if (hasStarted) return;
    setHasStarted(true);

    if (onStartMusic) {
      onStartMusic();
    } else {
      const audio = document.getElementById("bg-audio") as HTMLAudioElement | null;
      if (audio) {
        if (audio.currentTime < 10) audio.currentTime = 10;
        audio.play().catch((err) => console.log("Play error:", err));
      }
    }

    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        revealContent();
      });
    } else {
      revealContent();
    }
  }

  const kickerText =
    lang === "mm" ? "နှစ်ဖက်မိဘများ နှင့် အတူ" : "Together with our families";
  const inviteLine1 =
    lang === "mm"
      ? "ထိမ်းမြားမင်္ဂလာ အခမ်းအနားသို့"
      : "REQUEST THE PLEASURE OF YOUR COMPANY";
  const inviteLine2 =
    lang === "mm"
      ? "ကြွရောက်ချီးမြှင့်ပါရန် ဖိတ်ကြားအပ်ပါသည်"
      : "AS WE BEGIN OUR FOREVER";
  const dateText =
    lang === "mm"
      ? "တနင်္လာနေ့ · ဒီဇင်ဘာ ၇ · ၂၀၂၆ · နံနက် ၉:၀၀ - ၁၂:၀၀"
      : "MONDAY · 7 DECEMBER · 2026 · 9:00 AM - 12:00 PM";

  return (
    <section
      onClick={handlePlayVideo}
      className="relative flex min-h-[680px] w-full cursor-pointer flex-col overflow-hidden bg-[#0F1B30] text-center text-white sm:min-h-[760px] lg:min-h-[100svh]"
    >
      {/* Background Video */}
      <video
        ref={videoRef}
        src="/envelope.mp4"
        playsInline
        muted
        preload="auto"
        onEnded={revealContent}
        onError={revealContent}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
      />

      {/* Video ပြီးသွားမှ ပေါ်မယ့် နောက်ခံအမှောင်လွှာ + Petals */}
      {showContent && (
        <>
          <div className="pointer-events-none absolute inset-0 z-[1] bg-[#0B1628]/45 transition-opacity duration-700" />
          {petals.map((petal, index) => (
            <span
              key={index}
              aria-hidden="true"
              className="petal pointer-events-none z-[2]"
              style={{
                left: petal.left,
                animationDelay: petal.delay,
                animationDuration: petal.duration,
              }}
            />
          ))}
        </>
      )}

      {/* Video မဖွင့်ရသေးခင် အောက်ခြေခလုတ် */}
      {!hasStarted && !showContent && (
        <div className="pointer-events-none absolute inset-x-0 bottom-14 z-10 flex justify-center">
          <span className="rounded-full border border-[#C0CAD8]/60 bg-[#162238]/85 px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.25em] text-[#F4F6F9] shadow-md backdrop-blur-sm">
            {lang === "mm" ? "ဖိတ်စာဖွင့်ရန် နှိပ်ပါ" : "TAP TO OPEN"}
          </span>
        </div>
      )}

      {/* Video ပြီးသွားတာနဲ့ စာရိုက်သလို တစ်လုံးချင်း ပေါ်လာမယ့် Hero စာသားများ */}
      <AnimatePresence>
        {showContent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 pb-12 pt-16"
          >
            {/* 1. Kicker */}
            <p className="section-kicker min-h-[1.2rem] text-[var(--theme-accent)]">
              {step >= 1 && (
                <TypewriterText
                  text={kickerText}
                  speed={45}
                  onComplete={() => setStep((s) => Math.max(s, 2))}
                />
              )}
            </p>

            {/* 2. Couple Names */}
            <h1 className="font-display mt-5 min-h-[8rem] text-[2.6rem] font-light leading-[0.95] tracking-[-0.03em] drop-shadow-[0_4px_16px_rgba(0,0,0,0.55)] sm:mt-7 sm:text-7xl md:text-8xl">
              <span className="block min-h-[1em]">
                {step >= 2 && (
                  <TypewriterText
                    text="Shin Thant"
                    speed={70}
                    onComplete={() => setStep((s) => Math.max(s, 3))}
                  />
                )}
              </span>

              <span className="block min-h-[1.5em] py-2 text-[1.8rem] italic text-[var(--theme-accent)] sm:text-3xl">
                {step >= 3 && (
                  <TypewriterText
                    text="&"
                    speed={90}
                    showCursor={false}
                    onComplete={() => setStep((s) => Math.max(s, 4))}
                  />
                )}
              </span>

              <span className="block min-h-[1em]">
                {step >= 4 && (
                  <TypewriterText
                    text="Aye Myat"
                    speed={70}
                    onComplete={() => setStep((s) => Math.max(s, 5))}
                  />
                )}
              </span>
            </h1>

            {/* 3. Invitation Text */}
            <p className="mt-5 min-h-[3.2rem] max-w-xs text-[11px] leading-6 tracking-[0.12em] text-white/85 sm:mt-7 sm:text-sm sm:leading-7">
              <span className="block">
                {step >= 5 && (
                  <TypewriterText
                    text={inviteLine1}
                    speed={35}
                    onComplete={() => setStep((s) => Math.max(s, 6))}
                  />
                )}
              </span>
              <span className="block">
                {step >= 6 && (
                  <TypewriterText
                    text={inviteLine2}
                    speed={35}
                    onComplete={() => setStep((s) => Math.max(s, 7))}
                  />
                )}
              </span>
            </p>

            {/* 4. Divider, Date & Countdown (စာအားလုံး ရိုက်ပြီးမှ ငြိမ့်ငြိမ့်လေး fade-in ပေါ်မယ်) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={step >= 7 ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              <div className="my-6 flex items-center justify-center gap-3 sm:my-8">
                <span className="h-[1px] w-10 bg-[#C0CAD8]/60" />
                <Heart className="h-4 w-4 fill-[#C0CAD8] text-[#C0CAD8]" />
                <span className="h-[1px] w-10 bg-[#C0CAD8]/60" />
              </div>

              <p className="mb-3 min-h-[1rem] text-[10px] uppercase tracking-[0.22em] text-white/80 sm:mb-5">
                {step >= 7 && (
                  <TypewriterText
                    text={dateText}
                    speed={28}
                    showCursor={false}
                  />
                )}
              </p>

              <CountdownTimer date={weddingDate} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {showContent && step >= 7 && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative z-10 pb-5 text-[9px] tracking-[0.25em] text-white/60"
        >
          {lang === "mm" ? "အောက်သို့ ဆွဲကြည့်ပါ" : "SCROLL TO EXPLORE"}
        </motion.span>
      )}
    </section>
  );
}
