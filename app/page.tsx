"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Hero from "@/components/Hero";
import InvitationCard from "@/components/InvitationCard";
import LoveStory from "@/components/LoveStory";
import Venue from "@/components/Venue";
import WeddingGift from "@/components/WeddingGift";
import Gallery from "@/components/Gallery";
import LoveNote from "@/components/LoveNote";
import BlessingMessage from "@/components/BlessingMessage";
import MusicPlayer from "@/components/MusicPlayer";
import RSVP from "@/components/RSVP";
import { Phone } from "lucide-react";
import ContactUs from "@/components/ContactUs";
import GoldParticles from "@/components/GoldParticles";
import {
  LanguageProvider,
  LanguageToggleButton,
} from "@/components/LanguageContext";

function WeddingContent() {
  const [isOpen, setIsOpen] = useState(false);
  const [showControls, setShowControls] = useState(false);

  const startBackgroundMusic = () => {
    const audio = (document.getElementById("bg-audio") ||
      document.querySelector("audio")) as HTMLAudioElement | null;
    if (audio) {
      if (audio.currentTime < 10) {
        audio.currentTime = 10;
      }
      audio.play().catch((err) => {
        console.log("Audio play error:", err);
      });
    }
  };

  const handleOpenInvitation = () => {
    setIsOpen(true);
    startBackgroundMusic();

    setTimeout(() => {
      document.getElementById("main-content")?.scrollIntoView({
        behavior: "smooth",
      });
    }, 150);
  };

  return (
    <main className="min-h-screen bg-[var(--ivory)] text-[var(--ink)] transition-colors duration-500 selection:bg-[#334a6e] selection:text-white">
      {/* Video ပြီးလို့ စာပေါ်လာမှ ဘေးကဟာတွေ ပေါ်မယ် */}
      {showControls && (
        <>
          <GoldParticles />
          <LanguageToggleButton />
        </>
      )}

      {/* MusicPlayer (audio element ရှိနေအောင် hidden နဲ့ ဖွက်ထားမယ်၊ showControls မှ ပြမယ်) */}
      <div className={showControls ? "block" : "hidden"}>
        <MusicPlayer />
      </div>

      {/* MAIN CONTENT */}
      <Hero
  onOpenInvitation={handleOpenInvitation}
  isOpen={isOpen}
  onStartMusic={startBackgroundMusic}
  onVideoEnded={() => {
    setShowControls(true);
    setIsOpen(true);
  }}
/>


      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="main-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <InvitationCard />
            <LoveStory />
            <Venue />
            <WeddingGift />
            <Gallery />
            <RSVP />
            <BlessingMessage />
            <ContactUs />
            <LoveNote />

            <footer className="border-t border-[#98a8be]/25 bg-[#162238] py-12 text-center">
              <p className="font-serif text-sm italic tracking-widest text-[#98a8be]">
                Design By{" "}
                <span className="font-semibold not-italic text-[#f4f6f9]">
                  Surprise Handmade
                </span>
              </p>
              <div className="mt-2.5">
                <a
                  href="tel:09970360380"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#98a8be] transition-colors duration-200 hover:text-[#f4f6f9]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#c0cad8]" />
                  <span>09-970360380</span>
                </a>
              </div>
              <div className="mx-auto mt-4 h-0.5 w-6 rounded-full bg-[#c0cad8] opacity-30" />
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default function WeddingPage() {
  return (
    <LanguageProvider>
      <WeddingContent />
    </LanguageProvider>
  );
}
