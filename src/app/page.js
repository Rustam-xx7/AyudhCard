"use client";

import React, { useState } from "react";
import Envelope from "@/components/Envelope";
import FallingParticles from "@/components/FallingParticles";

export default function Home() {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [showRsvpModal, setShowRsvpModal] = useState(false);
  const [rsvpData, setRsvpData] = useState({
    name: "",
    guests: "1",
    attending: "yes",
  });
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  const handleEnvelopeOpen = () => {
    setEnvelopeOpened(true);
  };

  const handleRsvpSubmit = (e) => {
    e.preventDefault();
    setRsvpSubmitted(true);
    setTimeout(() => {
      setShowRsvpModal(false);
      setRsvpSubmitted(false);
      setRsvpData({ name: "", guests: "1", attending: "yes" });
      alert("Thank you for your RSVP! We look forward to seeing you.");
    }, 1500);
  };

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#fff8f3] text-[#211b12]">
      {/* Falling leaves particle animation (only active after envelope is opened) */}
      {envelopeOpened && <FallingParticles />}

      {/* 3D Envelope Loading Screen */}
      <Envelope onOpenComplete={handleEnvelopeOpen} />

      {/* Main Content (revealed after envelope opens) */}
      {envelopeOpened && (
        <div className="animate-fade-in duration-1000">
          {/* Top Hanging Garland (flowerdrop1) */}
          <div className="absolute top-2 left-0 right-0 w-full z-50 pointer-events-none flex justify-center items-start overflow-hidden h-280 md:h-280">
            <img
              src="/flowerdrop_nobg.png"
              alt="Hanging Garland Decoration"
              className="w-full max-w-[800px] h-auto object-contain mix-blend-screen opacity-100"
            />
          </div>

          {/* Navigation Bar */}
          <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-margin-page py-4 bg-[#fff8f3]/5 backdrop-blur-md border-b border-[#685e37]/10">
            <div className="font-serif text-lg md:text-2xl text-[#5f552f] italic font-semibold select-none">
              Ayudh's Upanayanam
            </div>
            <button className="px-4 py-1.5 text-[#685e37] hover:bg-[#685e37] hover:text-white rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300">
              <a
                href="https://maps.app.goo.gl/uUTP3kkUD9jSDhib9"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="material-symbols-outlined text-lg">map</span>
              </a>
            </button>
          </header>

          {/* Canvas Wrapper */}
          <div className="relative max-w-[800px] mx-auto min-h-screen pt-28 pb-stack-lg px-margin-page">
            {/* Hero Section */}
            <section className="relative mb-stack-lg text-center mt-6">
              {/* Outer frames */}
              <div className="relative inline-block mx-auto group">
                <div className="relative z-10 w-[280px] h-[380px] sm:w-[320px] sm:h-[430px] md:w-[360px] md:h-[480px] overflow-hidden rounded-[2rem] border-4 border-[#685e37]/20 bg-[#fff2e3] shadow-2xl">
                  {/* Traditional Architecture Backdrop */}
                  <div className="absolute inset-0 opacity-95 mix-blend-multiply">
                    <img
                      src="/card2.png"
                      alt="Sacred backdrop"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Decorative Frame Overlay */}
                  <div className="absolute inset-4 border border-[#685e37]/15 rounded-[1.5rem] pointer-events-none" />
                </div>
                {/* Outer borders mimicking physical card deckle edges */}
                <div className="absolute -inset-4 border border-[#685e37]/10 rounded-[2.5rem] -z-10"></div>
                <div className="absolute -inset-2 border-2 border-[#685e37]/25 rounded-[2.2rem] -z-10"></div>
              </div>

              {/* Title Content */}
              <div className="mt-8">
                <p className="font-sans text-xs md:text-sm text-[#414847] uppercase tracking-[0.3em] font-semibold">
                  With the blessings of Almighty
                </p>
                <h1 className="mt-4 font-serif text-3xl md:text-5xl font-bold text-[#052322] tracking-tight">
                  Ayudh Chakraborty
                </h1>

                {/* flowerdrop2 placed under the Hero name as an elegant divider */}
                <div className="flex items-center justify-center gap-4 mt-4">
                  <div className="h-px w-12 bg-[#685e37]/30"></div>
                  <img
                    src="/flowerdrop2.png"
                    alt="Lotus Ornament"
                    className="h-35 w-auto mix-blend-multiply opacity-80"
                  />
                  <div className="h-px w-12 bg-[#685e37]/30"></div>
                </div>

                <p className="mt-2 font-serif text-lg md:text-xl text-[#685e37] italic font-semibold">
                  Upanayanam Ceremony (Sacred Thread)
                </p>
              </div>
            </section>

            {/* pattern1 as divider before invitation details */}
            <div className="flex justify-center my-8">
              <img
                src="/patern1.png"
                alt="Section Divider"
                className="h-20 w-auto mix-blend-multiply opacity-85 rotate-180"
              />
            </div>

            {/* Main Invitation Section */}
            <section className="relative mb-stack-lg bg-[#fff2e3] border-y border-[#685e37]/10 py-stack-lg px-6 md:px-12 rounded-2xl shadow-sm overflow-hidden">
              {/* Left/Right traditional banana trees */}
              <div className="absolute left-0 bottom-0  pointer-events-none opacity-25 mix-blend-multiply w-full md:w-full">
                <img
                  src="/banana2.png"
                  alt="Banana Tree Left"
                  className="w-full h-auto"
                />
              </div>
              {/* <div className="absolute right-0 bottom-0 translate-x-12 pointer-events-none opacity-40 mix-blend-multiply w-24 md:w-36 scale-x-[-1]">
                <img
                  src="/banana2.png"
                  alt="Banana Tree Right"
                  className="w-full h-auto"
                />
              </div> */}

              <div className="relative z-10 text-center max-w-lg mx-auto">
                <p className="font-sans text-base text-[#414847] leading-relaxed">
                  We joyfully invite you and your family to celebrate the
                  auspicious sacred thread ceremony of our beloved son
                </p>

                <h2 className="mt-6 font-serif text-2xl md:text-3xl text-[#685e37] font-bold">
                  Ayudh Chakraborty
                </h2>

                <div className="mt-8 grid grid-cols-2 gap-6 border-y border-[#685e37]/15 py-6">
                  <div className="border-r border-[#685e37]/15">
                    <p className="font-sans text-xs text-[#685e37] font-semibold uppercase tracking-wider mb-1">
                      Date
                    </p>
                    <p className="font-serif text-lg font-bold text-[#211b12]">
                      Friday, 19th June
                    </p>
                    <p className="font-sans text-xs text-[#414847]">
                      Year 2026
                    </p>
                  </div>
                  <div>
                    <p className="font-sans text-xs text-[#685e37] font-semibold uppercase tracking-wider mb-1">
                      Time
                    </p>
                    <p className="font-serif text-lg font-bold text-[#211b12]">
                      10:00 AM Onwards
                    </p>
                    <p className="font-sans text-xs text-[#414847]">
                      Brahmapadesha
                    </p>
                  </div>
                </div>

                <div className="mt-8">
                  <p className="font-serif text-base italic text-[#414847] leading-relaxed">
                    "Lead me from the unreal to the real, from darkness to
                    light, from death to immortality."
                  </p>
                </div>
              </div>
            </section>

            {/* Gallery Section */}
            <section className="mb-stack-lg">
              <h3 className="font-serif text-2xl md:text-3xl text-[#052322] font-bold text-center mb-6">
                The Main Character
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="rounded-2xl overflow-hidden shadow-md border border-[#685e37]/10 bg-white">
                    <img
                      src="/ghontu1.jpeg"
                      alt="Upanayanam Moment 1"
                      className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-md border border-[#685e37]/10 bg-white">
                    <img
                      src="/ghontu2.jpg"
                      alt="Upanayanam Moment 2"
                      className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="rounded-2xl overflow-hidden shadow-md border border-[#685e37]/10 bg-white">
                    <img
                      src="/ghontu3.jpg"
                      alt="Upanayanam Moment 3"
                      className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-md border border-[#685e37]/10 bg-white">
                    <img
                      src="/ghontu1.jpg"
                      alt="Upanayanam Moment 4"
                      className="w-full h-auto object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Venue Section */}
            <section className="mb-stack-lg">
              <div className="bg-[#f9ecdd] border border-[#685e37]/15 p-6 md:p-8 rounded-2xl text-center shadow-sm relative overflow-hidden">
                {/* pattern1 inside the Venue box corners as elegant traditional decals */}
                <div className="absolute right-0 bottom-0  pointer-events-none opacity-50 mix-blend-multiply w-50 md:h-80">
                  <img
                    src="/banana1.png"
                    alt="Banana Tree Right"
                    className="w-full h-auto"
                  />
                </div>
                <div className="absolute top-2 left-2 w-12 h-12 pointer-events-none">
                  <img
                    src="/patern1.png"
                    alt="Decal"
                    className="w-full h-full object-contain mix-blend-multiply opacity-40 rotate-90"
                  />
                </div>
                <div className="absolute top-0 right-0 w-12 h-12 pointer-events-none">
                  <img
                    src="/flowerdrop2.png"
                    alt="Decal"
                    className="w-full h-full object-contain mix-blend-multiply opacity-40 -rotate-90"
                  />
                </div>

                <span className="material-symbols-outlined text-[#685e37] text-4xl mb-3">
                  location_on
                </span>
                <h3 className="font-serif text-xl md:text-2xl text-[#052322] font-bold mb-2">
                  The Venue
                </h3>
                <p className="font-sans text-sm md:text-base text-[#414847] max-w-md mx-auto mb-6 leading-relaxed">
                  Our Residence
                  <br />
                  Murali, Bamangachi
                  <br />
                  Barasat - 743248, North 24 Parganas, West Bengal
                </p>
                <a
                  href="https://maps.app.goo.gl/uUTP3kkUD9jSDhib9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#052322] text-[#f1e2b0] hover:bg-[#052322]/95 text-sm font-semibold rounded-full shadow-md hover:shadow-lg active:scale-95 transition-all"
                >
                  <span className="material-symbols-outlined text-lg">map</span>
                  View on Map
                </a>
              </div>
            </section>

            {/* flowerdrop2 positioned before footer */}
            <div className="flex justify-center my-6">
              <img
                src="/flowerdrop2.png"
                alt="Decorative Accent"
                className="h-20 w-auto mix-blend-multiply opacity-75"
              />
            </div>

            {/* Footer */}
            <footer className="flex flex-col items-center gap-4 py-8 border-t border-[#685e37]/10 text-center">
              <div className="text-[#052322] font-serif text-2xl font-bold">
                Thakur Bari
              </div>
              <div className="flex gap-6">
                <button
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                  className="text-[#414847] font-sans text-xs font-semibold hover:text-[#685e37] transition-colors"
                >
                  Back to Top
                </button>
                <span className="text-[#685e37]/30">|</span>
                <button
                  href="https://maps.app.goo.gl/uUTP3kkUD9jSDhib9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#414847] font-sans text-xs font-semibold hover:text-[#685e37] transition-colors"
                >
                  <a
                    href="https://maps.app.goo.gl/uUTP3kkUD9jSDhib9"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 border-1 border-[#052322]/50 text-[#052322] text-xs font-semibold rounded-full shadow-md hover:shadow-lg active:scale-95 transition-all"
                  >
                    <span className="material-symbols-outlined text-lg">
                      map
                    </span>
                    Map
                  </a>
                </button>
              </div>
              <p className="text-[#414847] font-sans text-xs opacity-60 mt-2">
                © 2026 Chakraborty Family. All Rights Reserved.
              </p>
            </footer>
          </div>

          {/* RSVP Modal Component */}
          {showRsvpModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
              <div className="bg-[#fff8f3] border-2 border-[#685e37]/30 rounded-2xl w-full max-w-md p-6 relative shadow-2xl animate-scale-up">
                {/* flowerdrop2 top border inside modal */}
                <div className="absolute top-0 left-0 right-0 w-full h-8 pointer-events-none flex justify-center overflow-hidden">
                  <img
                    src="/flowerdrop2.png"
                    alt="Modal Garland"
                    className="h-full w-auto mix-blend-multiply opacity-50"
                  />
                </div>

                <button
                  onClick={() => setShowRsvpModal(false)}
                  className="absolute top-4 right-4 text-[#414847] hover:text-[#052322]"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>

                <h3 className="font-serif text-2xl text-[#052322] font-bold text-center mt-4 mb-2">
                  RSVP Registration
                </h3>
                <p className="font-sans text-xs text-[#414847] text-center mb-6">
                  Please let us know if you can attend the Upanayanam.
                </p>

                {rsvpSubmitted ? (
                  <div className="flex flex-col items-center justify-center py-8">
                    <span className="material-symbols-outlined text-[#685e37] text-5xl animate-bounce">
                      done_outline
                    </span>
                    <p className="font-serif text-lg text-[#052322] font-semibold mt-4">
                      Submitting your RSVP...
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={handleRsvpSubmit}
                    className="space-y-4 font-sans"
                  >
                    <div>
                      <label className="block text-xs font-semibold text-[#685e37] uppercase tracking-wider mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={rsvpData.name}
                        onChange={(e) =>
                          setRsvpData({ ...rsvpData, name: e.target.value })
                        }
                        className="w-full bg-[#fff2e3] border border-[#685e37]/20 rounded-lg px-3 py-2 text-sm text-[#211b12] focus:outline-none focus:border-[#052322] focus:ring-1 focus:ring-[#052322]"
                        placeholder="Your full name"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#685e37] uppercase tracking-wider mb-1">
                        Attending?
                      </label>
                      <select
                        value={rsvpData.attending}
                        onChange={(e) =>
                          setRsvpData({
                            ...rsvpData,
                            attending: e.target.value,
                          })
                        }
                        className="w-full bg-[#fff2e3] border border-[#685e37]/20 rounded-lg px-3 py-2 text-sm text-[#211b12] focus:outline-none focus:border-[#052322]"
                      >
                        <option value="yes">Yes, I will attend</option>
                        <option value="no">No, I cannot attend</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#685e37] uppercase tracking-wider mb-1">
                        Number of Guests
                      </label>
                      <select
                        value={rsvpData.guests}
                        onChange={(e) =>
                          setRsvpData({ ...rsvpData, guests: e.target.value })
                        }
                        className="w-full bg-[#fff2e3] border border-[#685e37]/20 rounded-lg px-3 py-2 text-sm text-[#211b12] focus:outline-none focus:border-[#052322]"
                      >
                        <option value="1">1 Person</option>
                        <option value="2">2 People</option>
                        <option value="3">3 People</option>
                        <option value="4">4 People</option>
                        <option value="5+">5+ People</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full mt-4 py-2.5 bg-[#052322] text-[#f1e2b0] hover:bg-[#052322]/95 text-sm font-semibold rounded-lg shadow-md transition-all active:scale-[0.98]"
                    >
                      Submit RSVP
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </main>
  );
}
