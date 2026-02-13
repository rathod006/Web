"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Music } from "lucide-react";

export default function GlobalMusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const pathname = usePathname();
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPrompt, setShowPrompt] = useState(true);

  useEffect(() => {
    if (pathname === "/warning" && audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }, [pathname]);

  const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
        setShowPrompt(false);
      } catch (err) {
        console.error("Audio play failed:", err);
      }
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/about-you.mp3" loop />

      {showPrompt && pathname !== "/warning" && (
        <div className="fixed top-0 left-0 w-full bg-black text-white py-3 text-center z-50">
          Please click the music icon below 🎵
        </div>
      )}

      {pathname !== "/warning" && (
        <button
          onClick={toggleMusic}
          className="fixed bottom-6 right-6 bg-white shadow-xl rounded-full p-4 z-50 hover:scale-110 transition"
        >
          <Music
            size={24}
            className={isPlaying ? "text-pink-500" : "text-gray-500"}
          />
        </button>
      )}
    </>
  );
}
