import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TIPS = [
  "Remember to take regular breaks!",
  "Consistency is Key! Daily EXP yields best results.",
  "Review your notes within 24 hours to retain 80% more.",
  "Drink water! Hydration gives you a +2 INT buff.",
  "A quiet environment increases your Focus stat.",
  "Don't cram! Spaced repetition is the ultimate strategy."
];

export const getRandomTip = () => TIPS[Math.floor(Math.random() * TIPS.length)];

export const TipCorner = () => {
  const [tip, setTip] = useState(getRandomTip());

  useEffect(() => {
    const interval = setInterval(() => {
      setTip(getRandomTip());
    }, 15000); // Change tip every 15 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ position: 'fixed', bottom: '1rem', right: '1rem', zIndex: 1000, maxWidth: '250px' }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={tip}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="rpg-window"
          style={{ padding: '0.8rem', fontSize: '0.7rem', borderColor: 'var(--color-primary)' }}
        >
          <span style={{ color: 'var(--color-primary)', display: 'block', marginBottom: '4px' }}>NPC Hint:</span>
          {tip}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export const LoadingTip = () => {
  const [tip, setTip] = useState(getRandomTip());

  useEffect(() => {
    const interval = setInterval(() => {
      setTip(getRandomTip());
    }, 3000); // changes faster during loading
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--color-primary)' }}>
        Loading...
      </div>
      <div className="rpg-window" style={{ maxWidth: '400px', textAlign: 'center' }}>
        <span style={{ color: 'var(--color-accent)', display: 'block', marginBottom: '8px' }}>Pro Tip:</span>
        <span style={{ fontSize: '0.9rem' }}>{tip}</span>
      </div>
    </div>
  );
};
