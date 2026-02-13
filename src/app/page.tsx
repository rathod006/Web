"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';

export default function AttackPage() {
  const router = useRouter();
  const [dots, setDots] = useState('');

  useEffect(() => {
    console.log("Attack Page Mounted");
    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '' : prev + '.');
    }, 500);

    const redirectTimer = setTimeout(() => {
      router.push('/question');
    }, 3000);

    return () => {
      clearInterval(interval);
      clearTimeout(redirectTimer);
    };
  }, [router]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-red-950 p-4 text-center">
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl"
      >
        <AlertTriangle className="w-24 h-24 text-red-500 mx-auto mb-6 animate-pulse" />
        <h1 className="text-4xl md:text-6xl font-bold text-red-500 mb-4 font-mono uppercase tracking-widest">
          WARNING
        </h1>
        <p className="text-xl md:text-3xl text-white font-mono mb-8">
          You are gonna LOVE me more after this{dots}
        </p>
        <div className="w-full h-2 bg-red-900 rounded-full overflow-hidden max-w-md mx-auto">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 3, ease: "linear" }}
            className="h-full bg-red-500"
          />
        </div>
      </motion.div>
    </div>
  );
}
