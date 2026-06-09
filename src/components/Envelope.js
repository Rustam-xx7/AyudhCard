"use client";

import React, { useState } from "react";

export default function Envelope({ onOpenComplete }) {
  const [step, setStep] = useState("idle"); // idle, breaking-seal, opening-flap, sliding-card, revealing, completed
  const [flapZIndex, setFlapZIndex] = useState(40);

  const handleOpen = () => {
    if (step !== "idle") return;
    setStep("breaking-seal");

    // Phase 1: Break seal (400ms)
    setTimeout(() => {
      setStep("opening-flap");

      // Phase 2: Open top flap (800ms)
      // Change z-index at 400ms (halfway through 800ms rotation = 90deg)
      setTimeout(() => {
        setFlapZIndex(19);
      }, 400);

      setTimeout(() => {
        setStep("sliding-card");

        // Phase 3: Slide card up (1000ms)
        setTimeout(() => {
          setStep("revealing");

          // Phase 4: Fade out intro screen (800ms)
          setTimeout(() => {
            setStep("completed");
            if (onOpenComplete) {
              onOpenComplete();
            }
          }, 800);
        }, 1000);
      }, 800);
    }, 400);
  };

  if (step === "completed") return null;

  return (
    <div
      id="intro-screen"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#052322] transition-opacity duration-1000 ${
        step === "revealing" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div
        className="relative w-80 h-56 md:w-96 md:h-64 cursor-pointer group"
        onClick={handleOpen}
        style={{ perspective: "1200px" }}
      >
        {/* ENVELOPE BACKPLANE */}
        <div className="absolute inset-0 bg-[#041c1b] border-2 border-[#685e37]/20 shadow-2xl rounded-lg z-10"></div>

        {/* INVITATION CARD (INSIDE POCKET) */}
        <div
          id="invitation-card"
          className={`absolute inset-x-4 top-4 h-[85%] bg-[#fff8f3] border border-[#685e37]/20 rounded-lg flex flex-col items-center justify-center p-4 shadow-md transition-all duration-[1000ms] ease-in-out z-20 ${
            step === "sliding-card" || step === "revealing"
              ? "-translate-y-[130%] scale-105"
              : ""
          }`}
        >
          <span className="font-serif text-3xl font-bold italic text-[#052322] select-none">Ayudh</span>
          <span className="font-sans text-[10px] text-[#685e37] uppercase tracking-[0.2em] font-semibold mt-2 select-none">
            Upanayanam Ceremony
          </span>
          <div className="w-8 h-px bg-[#685e37]/30 mt-2"></div>
          <span className="font-sans text-[9px] text-[#414847] uppercase tracking-wider mt-1 select-none">
            You Are Invited
          </span>
        </div>

        {/* ENVELOPE SIDE FLAP - LEFT */}
        <div
          className="absolute inset-y-0 left-0 w-1/2 bg-[#052625] z-30"
          style={{ clipPath: "polygon(0 0, 100% 50%, 0 100%)" }}
        ></div>

        {/* ENVELOPE SIDE FLAP - RIGHT */}
        <div
          className="absolute inset-y-0 right-0 w-1/2 bg-[#052625] z-30"
          style={{ clipPath: "polygon(100% 0, 0 50%, 100% 100%)" }}
        ></div>

        {/* ENVELOPE BOTTOM POCKET FLAP */}
        <div
          className="absolute inset-x-0 bottom-0 h-[60%] bg-[#062c2b] z-35 border-t border-[#685e37]/10 rounded-b-lg"
          style={{ clipPath: "polygon(0 100%, 50% 0, 100% 100%)" }}
        ></div>

        {/* ENVELOPE TOP FLAP */}
        <div
          id="envelope-flap"
          className="absolute inset-x-0 top-0 h-[60%] bg-[#052322] origin-top transition-transform duration-[800ms] ease-in-out"
          style={{
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
            transform: (step === "opening-flap" || step === "sliding-card" || step === "revealing")
              ? "rotateX(180deg)"
              : "rotateX(0deg)",
            zIndex: flapZIndex,
            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.2)",
          }}
        ></div>

        {/* WAX SEAL */}
        <div
          id="wax-seal"
          className={`absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 z-50 w-16 h-16 bg-[#685e37] border-2 border-[#f1e2b0] rounded-full shadow-lg flex flex-col items-center justify-center transition-all duration-500 hover:scale-110 active:scale-95 ${
            step !== "idle" ? "scale-0 opacity-0 pointer-events-none" : "scale-100 opacity-100"
          }`}
        >
          <div className="w-12 h-12 rounded-full border border-[#f1e2b0]/30 flex items-center justify-center">
            <span className="font-serif text-white font-bold italic text-sm select-none">Ayudh</span>
          </div>
        </div>

        {/* INSTRUCTIONS */}
        <p
          className={`absolute -bottom-16 left-0 w-full text-center font-sans text-xs tracking-[0.15em] text-[#fff2e3] uppercase animate-pulse transition-opacity duration-300 ${
            step !== "idle" ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          Click seal to open
        </p>
      </div>
    </div>
  );
}
