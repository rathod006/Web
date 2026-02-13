import { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles, ArrowDown } from 'lucide-react';
import ReasonsGallery from './components/ReasonsGallery';
import DatePlanner from './components/DatePlanner';
import './App.css';

const phrases = [
  "No",
  "Are you sure?",
  "Really sure?",
  "Pookie please?",
  "Don't do this to me :(",
  "I'm gonna cry...",
  "You're breaking my heart",
  "Last chance!",
  "Pretty please?",
  "I'll buy you chocolate!",
  "I'll buy you flowers!",
  "Okay fine, I'll stop asking...",
  "Just kidding, say YES! ❤️",
];

function App() {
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
    <div className="valentine-container">
      {yesPressed ? (
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="success-container"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0]
            }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <Heart size={100} fill="#ff1493" color="#ff1493" />
          </motion.div>
          <h1>Yay!!! I love you! ❤️</h1>
          <p>Best Valentine ever!</p>
          <div className="bears">
            <img src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif" alt="bears kissing" />
          </div>
        </motion.div>
      ) : (
        <>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="question-container"
          >
            <div className="gif-container">
              <img 
                src="https://media.tenor.com/h5_675i53b0AAAAi/cute-bears-love.gif" 
                alt="cute bears" 
                className="cute-gif"
              />
            </div>
            
            <h1>Will you be my Valentine? <Sparkles className="sparkle" size={24} /></h1>
            
            <div className="buttons-container">
              <motion.button
                className="yes-button"
                style={{ fontSize: noCount * 20 + 16 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleYesClick}
              >
                Yes ❤️
              </motion.button>

              <motion.button
                className="no-button"
                onClick={handleNoClick}
                whileHover={{ x: [0, -5, 5, -5, 5, 0] }}
                animate={{ x: 0 }}
              >
                {getNoButtonText()}
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
      
      <div className="floating-hearts">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="floating-heart"
            initial={{ 
              y: "100vh", 
              x: Math.random() * 100 + "vw",
              opacity: 0 
            }}
            animate={{ 
              y: "-10vh",
              opacity: [0, 1, 0]
            }}
            transition={{ 
              duration: Math.random() * 5 + 5, 
              repeat: Infinity,
              delay: Math.random() * 5
            }}
          >
            <Heart size={20} fill="#ffb6c1" color="#ffb6c1" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default App;
