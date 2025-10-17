"use client";

import { BrideGroomSection } from "@/components/invitations/bride-groom";
import { ClosingSection } from "@/components/invitations/closing";
import { CoverSection } from "@/components/invitations/cover";
import { DateLocationSection } from "@/components/invitations/date-location";
import { GreetingSection } from "@/components/invitations/greeting";
import { TimelineSection } from "@/components/invitations/timeline";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type PageKey =
  | "cover"
  | "greeting"
  | "bride-groom"
  | "date-location"
  | "timeline"
  | "closing";

export default function WeddingInvitation() {
  const [page, setPage] = useState<PageKey>("cover");
  const [direction, setDirection] = useState<number>(1); // 1 for down, -1 for up

  // ✅ ketik ref agar .play() dikenal
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // ✅ gunakan ReturnType supaya kompatibel (Node/DOM)
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastScrollRef = useRef<number>(0);

  useEffect(() => {
    // ✅ optional chaining biar aman
    audioRef.current?.play().catch(() => {
      // autoplay mungkin diblok browser
    });

    const pages: PageKey[] = [
      "cover",
      "greeting",
      "bride-groom",
      "date-location",
      "timeline",
      "closing",
    ];
    let currentIndex = 0;

    // ✅ ketik event: WheelEvent
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();

      // debounce
      if (scrollTimeoutRef.current) return;

      const now = Date.now();
      const timeSinceLastScroll = now - lastScrollRef.current;
      if (timeSinceLastScroll < 800) return;

      lastScrollRef.current = now;

      const scrollDirection = e.deltaY > 0 ? 1 : -1;
      setDirection(scrollDirection);

      currentIndex = pages.indexOf(page);
      currentIndex =
        (currentIndex + scrollDirection + pages.length) % pages.length;
      setPage(pages[currentIndex]);

      // ✅ window.setTimeout + ReturnType
      scrollTimeoutRef.current = setTimeout(() => {
        scrollTimeoutRef.current = null;
      }, 800);
    };


    // passive:false supaya preventDefault boleh
    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleWheel as EventListener);
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, [page]);

  // ✅ ketik parameter dir: number
  const pageVariants = {
    enter: (dir: number) => ({
      opacity: 0,
      scale: 0.95,
      y: dir > 0 ? 50 : -50,
    }),
    center: {
      opacity: 1,
      scale: 1,
      y: 0,
    },
    exit: (dir: number) => ({
      opacity: 0,
      scale: 0.95,
      y: dir > 0 ? -50 : 50,
    }),
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-amber-50 p-4 overflow-hidden">
      <audio
        ref={audioRef}
        src="https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3"
        loop
      />

      <div className="relative w-full max-w-[450px]">
        <div className="bg-card rounded-2xl shadow-2xl overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            {page === "cover" && (
              <motion.div
                key="cover"
                custom={direction}
                variants={pageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.6, ease: "easeInOut" }}
              >
                <CoverSection
                // ❗️Jika komponen ini minta prop tertentu (mis. onBack),
                // kasih aja handler-nya:
                // onBack={() => setPage("closing")}
                />
              </motion.div>
            )}

            {page === "greeting" && (
              <motion.div
                key="greeting"
                custom={direction}
                variants={pageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.6, ease: "easeInOut" }}
              >
                <GreetingSection />
              </motion.div>
            )}

            {page === "bride-groom" && (
              <motion.div
                key="bride-groom"
                custom={direction}
                variants={pageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.6, ease: "easeInOut" }}
              >
                <BrideGroomSection />
              </motion.div>
            )}

            {page === "date-location" && (
              <motion.div
                key="date-location"
                custom={direction}
                variants={pageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.6, ease: "easeInOut" }}
              >
                <DateLocationSection />
              </motion.div>
            )}

            {page === "timeline" && (
              <motion.div
                key="timeline"
                custom={direction}
                variants={pageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.6, ease: "easeInOut" }}
              >
                <TimelineSection onBack={undefined} />
              </motion.div>
            )}

            {page === "closing" && (
              <motion.div
                key="closing"
                custom={direction}
                variants={pageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.6, ease: "easeInOut" }}
              >
                <ClosingSection
                // ❗️Kalau ClosingSection didefinisikan seperti:
                //   export function ClosingSection({ onBack }: { onBack: any }) { ... }
                // maka WAJIB diberi prop onBack:
                // onBack={() => setPage("timeline")}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
