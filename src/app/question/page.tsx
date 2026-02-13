"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

export default function QuestionPage() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-pink-100 via-pink-200 to-pink-100 overflow-hidden">

      {/* ================= ENVELOPE SECTION ================= */}
      <div className="relative flex flex-col items-center">

        {/* Envelope Container */}
        <div
          className="relative w-[400px] h-[260px] cursor-pointer perspective"
          onClick={() => setIsOpen(true)}
        >
          {/* Envelope Body */}
          <div className="absolute inset-0 bg-white rounded-xl shadow-2xl border border-pink-200" />

          {/* Bottom Triangle Fold */}
          <div
            className="absolute bottom-0 left-0 w-full h-[130px] bg-pink-200"
            style={{
              clipPath: "polygon(0 100%, 100% 100%, 50% 0)",
            }}
          />

          {/* Left Fold */}
          <div
            className="absolute top-0 left-0 w-1/2 h-full bg-pink-100"
            style={{
              clipPath: "polygon(0 0, 100% 50%, 0 100%)",
            }}
          />

          {/* Right Fold */}
          <div
            className="absolute top-0 right-0 w-1/2 h-full bg-pink-100"
            style={{
              clipPath: "polygon(100% 0, 0 50%, 100% 100%)",
            }}
          />

          {/* Flap */}
          <motion.div
            initial={{ rotateX: 0 }}
            animate={{ rotateX: isOpen ? -180 : 0 }}
            transition={{ duration: 1 }}
            className="absolute top-0 left-0 w-full h-[130px] bg-pink-400 origin-top"
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              transformStyle: "preserve-3d",
            }}
          />

          {/* Letter */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ y: 120, opacity: 0 }}
                animate={{ y: -40, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.6, duration: 1 }}
                className="absolute left-1/2 -translate-x-1/2 w-[350px] bg-white rounded-2xl shadow-xl p-6 text-center"
              >
                <h1 className="text-lg md:text-xl font-serif text-pink-600 leading-relaxed">
                  SO... I know this is your first time for a lot of things 💗
                  <br />
                  And tomorrow is our 4 Month Anniversary & 1st
                  Valentine’s Day of our lifetime together...
                  <br />
                  ANDDDDDD SOOO......
                  <br />
                  <span className="text-pink-400 text-xl font-semibold">
                    CAN I ASK YOU A QUESTION?
                  </span>
                </h1>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Instruction Text */}
        {!isOpen && (
          <p className="mt-6 text-pink-500 text-lg">
            Tap the envelope to open 💌
          </p>
        )}

        {/* Button (ONLY after envelope opens) */}
        <AnimatePresence>
          {isOpen && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 }}
              onClick={() => router.push("/ask")}
              className="mt-10 bg-white px-10 py-4 rounded-full shadow-xl hover:shadow-2xl transition-all hover:scale-105 text-pink-500 font-semibold text-lg"
            >
             Click here 💕
            </motion.button>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
