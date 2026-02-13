'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const reasons = [
  {
    title: "Your Smile",
    description: "It lights up my entire world and makes my bad days disappear.",
    icon: <Star className="w-12 h-12 text-pink-500" />
  },
  {
    title: "Your Laugh",
    description: "The most beautiful sound I've ever heard. It's contagious!",
    icon: <Heart className="w-12 h-12 text-pink-500" />
  },
  {
    title: "Your Hugs",
    description: "Being in your arms feels like coming home. Safe and warm.",
    icon: <Star className="w-12 h-12 text-pink-500" />
  },
  {
    title: "Your Kindness",
    description: "You have the biggest heart and care so much for others.",
    icon: <Heart className="w-12 h-12 text-pink-500" />
  },
  {
    title: "Everything",
    description: "I love every single little thing about you. You're perfect.",
    icon: <Star className="w-12 h-12 text-pink-500" />
  }
];

export default function ReasonsGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % reasons.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + reasons.length) % reasons.length);
  };

  return (
    <div className="w-full max-w-2xl mx-auto my-8 text-center px-4">
      <h2 className="text-3xl font-bold text-pink-600 mb-6 drop-shadow-sm">Why I Love You</h2>
      <div className="flex items-center justify-center gap-4">
        <button 
          className="bg-white p-3 rounded-full text-pink-500 shadow-md hover:bg-pink-500 hover:text-white transition-all transform hover:scale-110" 
          onClick={prevSlide}
        >
          <ChevronLeft />
        </button>
        
        <div className="w-[300px] h-[350px] perspective-1000 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-white rounded-3xl p-8 flex flex-col items-center justify-center shadow-xl border-2 border-pink-100 text-gray-700"
            >
              <div className="mb-4 text-4xl text-pink-500">
                {reasons[currentIndex].icon}
              </div>
              <h3 className="text-2xl font-semibold text-pink-600 mb-2">{reasons[currentIndex].title}</h3>
              <p className="text-lg text-gray-600 leading-relaxed">{reasons[currentIndex].description}</p>
              <div className="mt-auto text-sm text-gray-400">
                {currentIndex + 1} / {reasons.length}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <button 
          className="bg-white p-3 rounded-full text-pink-500 shadow-md hover:bg-pink-500 hover:text-white transition-all transform hover:scale-110" 
          onClick={nextSlide}
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}
