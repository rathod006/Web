'use client';

import { motion } from 'framer-motion';

const items = [
  { image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=2070&auto=format&fit=crop', text: 'Us' },
  { image: 'https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?q=80&w=2069&auto=format&fit=crop', text: 'Love' },
  { image: 'https://images.unsplash.com/photo-1522263842439-347f0bc2b9eff?q=80&w=2070&auto=format&fit=crop', text: 'Memories' },
  { image: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?q=80&w=1976&auto=format&fit=crop', text: 'Together' },
  { image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop', text: 'Forever' },
  { image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=1974&auto=format&fit=crop', text: 'You & Me' },
];

export default function CircularGallery() {
  return (
    <div className="relative w-full h-[500px] overflow-hidden bg-gray-900 rounded-3xl my-12 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50 z-10 flex items-center justify-center pointer-events-none">
        <h3 className="text-white text-3xl font-bold drop-shadow-lg">Our Memories ❤️</h3>
      </div>
      
      <div className="flex gap-4 overflow-x-auto p-8 scrollbar-hide snap-x w-full">
        {items.map((item, i) => (
          <motion.div 
            key={i}
            className="flex-shrink-0 w-[250px] h-[350px] rounded-2xl overflow-hidden relative snap-center"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.05, rotate: Math.random() * 4 - 2 }}
          >
            <img 
              src={item.image} 
              alt={item.text} 
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
              <p className="text-white font-bold text-center">{item.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
