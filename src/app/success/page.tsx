"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Heart, ArrowDown } from "lucide-react";
import Stack from "@/components/Stack";
import DatePlanner from "@/components/DatePlanner";
import SmoothScroll from "@/components/SmoothScroll";
import DomeGallery from "@/components/DomeGallery";

const reasons = [
  {
    id: 1,
    title: "Your Smile",
    text: "It lights up my entire world.",
    image: "/memories/Yas5.jpeg",
  },
  {
    id: 2,
    title: "Your Eyes & Innocence",
    text: "I could get lost in them forever.",
    image: "/memories/Yas.png",
  },
  {
    id: 3,
    title: "Your Calls & Existence",
    text:
      "Talking to you, Being in your arms feels like coming home. Safe and warm.",
    image: "/memories/Yas3.jpeg",
  },
  {
    id: 4,
    title: "Your Goofiness & Humour",
    text: "MashaALLAH, LOVE IT.",
    image: "/memories/Yas4.jpeg",
  },
  {
    id: 5,
    title: "Your Kindness & Beautiful Heart",
    text: "The most beautiful heart & soul, truly Grateful for!",
    image: "/memories/Yas1.jpeg",
  },
  {
    id: 6,
    title: "Just Being You",
    text: "You are simply amazing.",
    image: "/memories/Yas6.jpeg",
  },
  {
    id: 7,
    title: "Everything",
    text: "I love every single thing about you.",
    image: "/memories/Yas7.jpeg",
  },
];

const galleryImages = [
  { src: "/memories/BikeRide.jpeg", alt: "Memory 1", video: "/memories/BikeRide.mp4" },
  { src: "/memories/Twirl.jpeg", alt: "Memory 2", video: "/memories/Twirl.mp4" },
  { src: "/memories/TP.jpeg", alt: "Memory 3", video: "/memories/TP.mp4" },
  { src: "/memories/Propose.jpeg", alt: "Memory 4", video: "/memories/Propose.mp4" },
  { src: "/memories/Paint.jpeg", alt: "Memory 5", video: "/memories/Paint.mp4" },
  { src: "/memories/CarRide.jpeg", alt: "Memory 6", video: "/memories/CarRide.mp4" },
  { src: "/memories/TP2.jpeg", alt: "Memory 7", video: "/memories/TP2.mp4" },
  { src: "/memories/Yas.jpeg", alt: "Memory 8", video: "/memories/Yas.mp4" },
];

export default function SuccessPage() {
  const { scrollY } = useScroll();
  const parallax = useTransform(scrollY, [0, 1000], [0, -200]);

  const [hearts, setHearts] = useState<any[]>([]);
  const [sparkles, setSparkles] = useState<any[]>([]);

  // ✅ Generate random values ONLY on client
  useEffect(() => {
    const generatedHearts = Array.from({ length: 25 }).map(() => {
      const depth = Math.random();
      return {
        size: Math.random() * 30 + 20,
        x: Math.random() * 100,
        duration: 15 + Math.random() * 15,
        delay: Math.random() * 10,
        depth,
        blur:
          depth < 0.4
            ? "blur-sm"
            : depth < 0.7
            ? "blur-[1px]"
            : "",
        opacity: depth < 0.4 ? 0.4 : depth < 0.7 ? 0.6 : 0.85,
      };
    });

    const generatedSparkles = Array.from({ length: 40 }).map(() => ({
      size: Math.random() * 4 + 2,
      x: Math.random() * 100,
      y: Math.random() * 100,
      duration: 2 + Math.random() * 3,
      delay: Math.random() * 5,
    }));

    setHearts(generatedHearts);
    setSparkles(generatedSparkles);
  }, []);

  return (
    <SmoothScroll>
      <div className="relative min-h-screen bg-black pb-20 overflow-hidden">

        {/* 💖 Floating Hearts + Sparkles */}
        <motion.div
          style={{ translateY: parallax }}
          className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
        >
          {hearts.map((heart, i) => (
            <motion.div
              key={i}
              className={`absolute text-pink-300 ${heart.blur}`}
              initial={{
                y: "110vh",
                x: `${heart.x}vw`,
                opacity: 0,
                scale: 0.5 + heart.depth,
              }}
              animate={{
                y: "-10vh",
                opacity: [0, heart.opacity, 0],
              }}
              transition={{
                duration: heart.duration,
                repeat: Infinity,
                delay: heart.delay,
                ease: "linear",
              }}
              style={{
                filter:
                  "drop-shadow(0 0 10px rgba(255,105,180,0.6))",
              }}
            >
              <Heart size={heart.size} fill="currentColor" />
            </motion.div>
          ))}

          {sparkles.map((sparkle, i) => (
            <motion.div
              key={i}
              className="absolute bg-white rounded-full"
              style={{
                width: sparkle.size,
                height: sparkle.size,
                left: `${sparkle.x}vw`,
                top: `${sparkle.y}vh`,
                opacity: 0.5,
                filter: "blur(1px)",
              }}
              animate={{
                opacity: [0.2, 1, 0.2],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: sparkle.duration,
                repeat: Infinity,
                ease: "easeInOut",
                delay: sparkle.delay,
              }}
            />
          ))}
        </motion.div>

        {/* MAIN CONTENT */}
        <div className="relative z-10">

          {/* HERO */}
          <section className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-pink-500 mb-4 font-serif">
              माझी बुद्धिसागर... I love you! ❤️
            </h1>

            <p className="text-xl text-pink-400 mb-12">
              HAPPY 4 MONTHS TO US & MANY MORE TO COME!
            </p>

            <div className="w-full max-w-md mx-auto rounded-2xl overflow-hidden shadow-xl mb-12">
              <img
                src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif"
                alt="bears kissing"
                className="w-full"
              />
            </div>

            <div className="animate-bounce">
              <ArrowDown className="w-12 h-12 text-pink-400" />
            </div>
          </section>

          {/* GLOBE */}
          <section className="min-h-screen w-full flex flex-col items-center justify-center py-20 px-4">
            <h2 className="text-4xl font-bold text-pink-500 font-serif mb-2">
              Our Memories
            </h2>

            <p className="text-pink-400 mb-8">
              (Click images to expand)
            </p>

            <div className="w-full max-w-5xl h-[600px] bg-black rounded-[2rem] shadow-2xl flex items-center justify-center">
              <DomeGallery
                images={galleryImages}
                fitBasis="height"
                fit={0.9}
                minRadius={250}
                maxRadius={650}
                segments={24}
                overlayBlurColor="#000"
                grayscale={true}
                openedImageWidth="min(90vw, 800px)"
              />
            </div>
          </section>

          {/* STACK */}
          <section className="py-20 px-4">
            <h2 className="text-4xl font-bold text-center text-pink-500 mb-2 font-serif">
              Why I Love You
            </h2>

            <p className="text-center text-pink-400 text-lg mb-12 font-medium">
              (swipe either ways cutiee)
            </p>

            <Stack items={reasons} />
          </section>

          {/* DATE PLANNER */}
          <section className="py-20 px-4 bg-black/50">
            <DatePlanner />
          </section>

        </div>
      </div>
    </SmoothScroll>
  );
}
