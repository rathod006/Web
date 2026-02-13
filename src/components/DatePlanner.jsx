import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Utensils, Film, Coffee, Check } from 'lucide-react';
import './DatePlanner.css';

const dateOptions = {
  food: [
    { id: 'italian', label: 'Italian', icon: '🍝' },
    { id: 'sushi', label: 'Sushi', icon: '🍣' },
    { id: 'burgers', label: 'Burgers', icon: '🍔' },
    { id: 'tacos', label: 'Tacos', icon: '🌮' }
  ],
  activity: [
    { id: 'movie', label: 'Movie Night', icon: '🎬' },
    { id: 'walk', label: 'Romantic Walk', icon: '🚶' },
    { id: 'arcade', label: 'Arcade', icon: '👾' },
    { id: 'museum', label: 'Museum', icon: '🏛️' }
  ],
  dessert: [
    { id: 'icecream', label: 'Ice Cream', icon: '🍦' },
    { id: 'cake', label: 'Cake', icon: '🍰' },
    { id: 'donuts', label: 'Donuts', icon: '🍩' },
    { id: 'cookies', label: 'Cookies', icon: '🍪' }
  ]
};

export default function DatePlanner() {
  const [selections, setSelections] = useState({
    food: null,
    activity: null,
    dessert: null
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (category, id) => {
    setSelections(prev => ({
      ...prev,
      [category]: id
    }));
  };

  const handleSubmit = () => {
    if (selections.food && selections.activity && selections.dessert) {
      setSubmitted(true);
    } else {
      alert("Please pick one from each category! ❤️");
    }
  };

  if (submitted) {
    return (
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="planner-success"
      >
        <h3>It's a Date! 📅</h3>
        <div className="summary-card">
          <div className="summary-item">
            <span>Dinner</span>
            <strong>{dateOptions.food.find(f => f.id === selections.food)?.label}</strong>
          </div>
          <div className="summary-item">
            <span>Activity</span>
            <strong>{dateOptions.activity.find(a => a.id === selections.activity)?.label}</strong>
          </div>
          <div className="summary-item">
            <span>Dessert</span>
            <strong>{dateOptions.dessert.find(d => d.id === selections.dessert)?.label}</strong>
          </div>
        </div>
        <p>I can't wait! ❤️</p>
      </motion.div>
    );
  }

  return (
    <div className="date-planner-container">
      <h2>Let's plan Our Perfect Date</h2>
      
      <div className="category-section">
        <h3><Utensils size={20} /> What should we eat?</h3>
        <div className="options-grid">
          {dateOptions.food.map(option => (
            <OptionCard 
              key={option.id}
              option={option}
              isSelected={selections.food === option.id}
              onClick={() => handleSelect('food', option.id)}
            />
          ))}
        </div>
      </div>

      <div className="category-section">
        <h3><Film size={20} /> What should we do?</h3>
        <div className="options-grid">
          {dateOptions.activity.map(option => (
            <OptionCard 
              key={option.id}
              option={option}
              isSelected={selections.activity === option.id}
              onClick={() => handleSelect('activity', option.id)}
            />
          ))}
        </div>
      </div>

      <div className="category-section">
        <h3><Coffee size={20} /> Sweet treat?</h3>
        <div className="options-grid">
          {dateOptions.dessert.map(option => (
            <OptionCard 
              key={option.id}
              option={option}
              isSelected={selections.dessert === option.id}
              onClick={() => handleSelect('dessert', option.id)}
            />
          ))}
        </div>
      </div>

      <motion.button
        className="submit-date-btn"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleSubmit}
      >
        Let's Do It! 💌
      </motion.button>
    </div>
  );
}

function OptionCard({ option, isSelected, onClick }) {
  return (
    <motion.div 
      className={`option-card ${isSelected ? 'selected' : ''}`}
      onClick={onClick}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="option-icon">{option.icon}</div>
      <div className="option-label">{option.label}</div>
      {isSelected && (
        <div className="check-badge">
          <Check size={12} color="white" />
        </div>
      )}
    </motion.div>
  );
}
