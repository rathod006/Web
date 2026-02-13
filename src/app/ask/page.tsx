"use client";
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, ArrowDown } from 'lucide-react';
import { useRouter } from 'next/navigation';

const phrases = [
  "No", "Are you sure?", "Really sure?", "Pakka?", "Don't do this to me :(",
  "I'll be sad", "Come ON!??", "Last chance!", "Please?",
  "HEYYY", "Karlo Yes", "Bolo HAA",
  "say YES! ❤️",
];

export default function AskPage() {
  const [noCount, setNoCount] = useState(0);
  const router = useRouter();

  const handleYesClick = () => {
    confetti({
      particleCount: 200,
      spread: 100,
      origin: { y: 0.6 },
      colors: ['#ff69b4', '#ff1493', '#ffc0cb', '#ffffff']
    });
    setTimeout(() => router.push('/success'), 1000);
  };

  return (
    <div className="min-h-screen bg-pink-50 relative">
      
      {/* Long Scroll Section */}
      <div className="w-full flex flex-col items-center justify-start pt-20 pb-20">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="text-pink-300 font-bold text-6xl md:text-8xl text-center leading-tight break-all px-8 select-none"
          style={{ 
            wordBreak: 'break-all',
            textShadow: '2px 2px 4px rgba(255, 105, 180, 0.2)'
          }}
        >
          u
          {Array(500).fill('m').map((char, i) => (
            <span key={i} className="inline-block hover:text-pink-400 transition-colors duration-300">
              {char}
            </span>
          ))}
        </motion.div>
        
        <div className="my-20 animate-bounce text-pink-400 flex flex-col items-center gap-2">
          <span className="text-xl font-medium">Keep scrolling...</span>
          <ArrowDown className="w-8 h-8" />
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-pink-300 font-bold text-6xl md:text-8xl text-center leading-tight break-all px-8 select-none"
          style={{ 
            wordBreak: 'break-all',
            textShadow: '2px 2px 4px rgba(255, 105, 180, 0.2)'
          }}
        >
          {Array(500).fill('m').map((char, i) => (
            <span key={i} className="inline-block hover:text-pink-400 transition-colors duration-300">
              {char}
            </span>
          ))}
        </motion.div>

        <div className="my-20 animate-bounce text-pink-400 flex flex-col items-center gap-2">
          <span className="text-xl font-medium">Almost there...</span>
          <ArrowDown className="w-8 h-8" />
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-pink-300 font-bold text-6xl md:text-8xl text-center leading-tight break-all px-8 select-none"
          style={{ 
            wordBreak: 'break-all',
            textShadow: '2px 2px 4px rgba(255, 105, 180, 0.2)'
          }}
        >
          {Array(200).fill('m').map((char, i) => (
            <span key={i} className="inline-block hover:text-pink-400 transition-colors duration-300">
              {char}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Main Content (The Question) */}
      <div className="min-h-screen flex flex-col items-center justify-center p-4 z-10 relative pb-32">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center z-10 w-full max-w-4xl"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-pink-600 mb-12 font-serif drop-shadow-sm px-4">
            I am SHY like that...But Will you- like want to be my Valentine? Can i formally ask you outttttt?🫣 <Sparkles className="inline-block text-yellow-400 mb-2" size={40} />
          </h1>

          <div className="flex flex-col md:flex-row items-center justify-center gap-8 px-4">
            <motion.button
              className="bg-pink-500 text-white font-bold rounded-full shadow-lg hover:bg-pink-600 transition-colors z-20"
              style={{ 
                fontSize: noCount * 20 + 16,
                padding: `${Math.min(noCount * 10 + 20, 100)}px ${Math.min(noCount * 20 + 40, 200)}px`,
                maxWidth: '90vw',
                lineHeight: 1.2
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleYesClick}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              Yes ❤️
            </motion.button>

            <motion.button
              className="bg-white text-red-800 font-bold py-4 px-8 rounded-full shadow-lg border-2 border-pink-200 hover:bg-pink-50 whitespace-nowrap min-w-[150px]"
              onClick={() => setNoCount(noCount + 1)}
              whileHover={{ x: [0, -5, 5, -5, 5, 0] }}
              animate={{ x: 0 }}
            >
              {phrases[Math.min(noCount, phrases.length - 1)]}
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Floating Hearts Background (Fixed) */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-200"
            initial={{ 
              y: "100vh", 
              x: Math.random() * 100 + "vw", 
              opacity: 0,
              scale: Math.random() * 0.5 + 0.5
            }}
            animate={{ 
              y: "-10vh", 
              opacity: [0, 1, 0] 
            }}
            transition={{ 
              duration: Math.random() * 10 + 10, 
              repeat: Infinity, 
              delay: Math.random() * 10 
            }}
          >
            <Heart size={Math.random() * 30 + 20} fill="currentColor" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
