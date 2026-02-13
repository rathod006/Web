import { motion, useMotionValue, useTransform, useAnimation } from "framer-motion";
import { useState } from "react";

function Card({ 
  card, 
  index, 
  setIndex, 
  dragConstraints 
}: { 
  card: any, 
  index: number, 
  setIndex: (i: number) => void,
  dragConstraints: any
}) {
  const controls = useAnimation();
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-150, 150], [-18, 18]);
  const opacity = useTransform(x, [-150, 0, 150], [0, 1, 0]);

  const handleDragEnd = (_: any, info: any) => {
    if (info.offset.x > 100) {
      setIndex(index + 1);
    } else if (info.offset.x < -100) {
      setIndex(index + 1);
    } else {
      controls.start({ x: 0 });
    }
  };

  return (
    <motion.div
      drag="x"
      dragConstraints={dragConstraints}
      onDragEnd={handleDragEnd}
      style={{
        x,
        rotate,
        opacity,
        zIndex: 1000 - index,
        position: 'absolute',
        top: 0,
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
      animate={controls}
      whileTap={{ scale: 1.05 }}
      className="cursor-grab active:cursor-grabbing"
    >
      <div className="relative w-full max-w-sm aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl bg-white border-4 border-white">
        <img 
          src={card.image} 
          alt={card.text} 
          className="w-full h-full object-cover pointer-events-none"
        />
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent text-white">
          <h3 className="text-2xl font-bold mb-2">{card.title}</h3>
          <p className="text-lg">{card.text}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Stack({ items }: { items: any[] }) {
  const [index, setIndex] = useState(0);

  return (
    <div className="relative w-full h-[600px] flex items-center justify-center overflow-hidden">
      <div className="relative w-full max-w-sm aspect-[3/4]">
        {items.slice(index).map((item, i) => (
          <Card
            key={item.id}
            card={item}
            index={i}
            setIndex={(newIndex) => setIndex(index + newIndex)}
            dragConstraints={{ left: 0, right: 0 }}
          />
        ))}
        {index >= items.length && (
          <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-white/50 backdrop-blur-sm rounded-3xl">
            <h3 className="text-3xl font-bold text-pink-600 mb-4">That's why I love you! ❤️</h3>
            <button 
              onClick={() => setIndex(0)}
              className="px-6 py-3 bg-pink-500 text-white rounded-full font-bold hover:bg-pink-600 transition-colors"
            >
              Read Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
