import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import './ReasonsGallery.css';

const reasons = [
  {
    title: "Your Smile",
    description: "It lights up my entire world and makes my bad days disappear.",
    icon: <Star className="reason-icon" />
  },
  {
    title: "Your Eyes",
    description: "The most beautiful sight I've ever had. It's picturesque thing ever!",
    icon: <Heart className="reason-icon" />
  },
  {
    title: "Your Hugs",
    description: "Being in your arms feels like coming home. Safe and warm.",
    icon: <Star className="reason-icon" />
  },
  {
    title: "Your kindness",
    description: "You have the biggest heart and care so much for everyone.",
    icon: <Heart className="reason-icon" />
  },
  {
    title: "Everything",
    description: "I love every single little thing about you. You're the most perfect thing.",
    icon: <Star className="reason-icon" />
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
    <div className="gallery-container">
      <h2>Why I Love You</h2>
      <div className="carousel">
        <button className="nav-button prev" onClick={prevSlide}>
          <ChevronLeft />
        </button>
        
        <div className="card-wrapper">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="reason-card"
            >
              <div className="icon-wrapper">
                {reasons[currentIndex].icon}
              </div>
              <h3>{reasons[currentIndex].title}</h3>
              <p>{reasons[currentIndex].description}</p>
              <div className="card-footer">
                {currentIndex + 1} / {reasons.length}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <button className="nav-button next" onClick={nextSlide}>
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}
