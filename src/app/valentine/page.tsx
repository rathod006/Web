'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles } from 'lucide-react';
import ReasonsGallery from '@/components/ReasonsGallery';
import DatePlanner from '@/components/DatePlanner';
import CircularGallery from '@/components/CircularGallery';

const phrases = [
  "No",
  "Are you sure?",
  "Really sure?",
  "Pakka?",
  "Don't do this to me :(",
  "I'll be sad",
  "Come ON!??",
  "Last chance!",
  "Please?",
  "HEYYY",
  "Karlo Yes",
  "Bolo HAA",
  "say YES! ❤️",
];

export default function ValentinePage() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);

  const handleNoClick = () => {
    setNoCount(noCount + 1);
  };

  const handleYesClick = () => {
    setYesPressed(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff69b4', '#ff1493', '#ffc0cb', '#ffffff'],
    });
  };

  const getNoButtonText = () => {
    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  return (
    <div className="min-h-screen bg-pink-50 flex flex-col items-center justify-center p-4 overflow-x-hidden relative">
      {yesPressed ? (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-4xl flex flex-col items-center gap-8 py-12 z-10"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="text-center"
          >
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0]
              }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="inline-block mb-4"
            >
              <Heart size={100} className="fill-pink-600 text-pink-600" />
            </motion.div>
            <h1 className="text-5xl md:text-7xl font-bold text-pink-600 mb-4 drop-shadow-sm">Yay!!! I love you! ❤️</h1>
            <p className="text-2xl text-pink-400 font-medium">Best Valentine ever!</p>
          </motion.div>

          <div className="w-full max-w-md rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform hover:scale-105 transition-transform">
            <img 
              src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif" 
              alt="bears kissing" 
              className="w-full h-auto"
            />
          </div>
          
          <div className="w-full space-y-12">
            <CircularGallery />
            <ReasonsGallery />
            <DatePlanner />
          </div>
          
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-8 z-10 max-w-2xl w-full"
        >
          <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white w-full max-w-sm">
            <img 
              src="https://media.tenor.com/h5_675i53b0AAAAi/cute-bears-love.gif" 
              alt="cute bears" 
              className="w-full h-auto"
            />
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-pink-600 text-center flex items-center justify-center gap-4 drop-shadow-sm leading-tight">
            Will you be my Valentine? 
            <Sparkles className="text-yellow-400 animate-spin-slow" size={40} />
          </h1>
          
          <div className="flex flex-wrap justify-center items-center gap-6 mt-4 w-full min-h-[100px]">
            <motion.button
              className="bg-pink-500 text-white font-bold rounded-full shadow-lg hover:bg-pink-600 hover:shadow-xl transition-all z-20"
              style={{ 
                fontSize: `${Math.min(noCount * 20 + 16, 120)}px`,
                padding: `${Math.min(noCount * 10 + 16, 80)}px ${Math.min(noCount * 20 + 32, 160)}px`
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleYesClick}
            >
              Yes ❤️
            </motion.button>

            <motion.button
              className="bg-pink-200 text-pink-800 font-bold px-8 py-4 rounded-full text-xl hover:bg-pink-300 transition-colors"
              onClick={handleNoClick}
              whileHover={{ x: [0, -5, 5, -5, 5, 0] }}
              animate={{ x: 0 }}
            >
              {getNoButtonText()}
            </motion.button>
          </div>
        </motion.div>
      )}
      
      {/* Floating Hearts Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            initial={{ 
              y: "110vh", 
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
              delay: Math.random() * 10,
              ease: "linear"
            }}
          >
            <Heart 
              size={Math.random() * 30 + 10} 
              className="text-pink-200/50 fill-pink-200/50" 
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
