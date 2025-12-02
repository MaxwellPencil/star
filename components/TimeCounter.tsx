import React, { useState, useEffect } from 'react';
import { TimeElapsed } from '../types';

const START_DATE = new Date('2024-12-22T00:00:00');

const TimeCounter: React.FC = () => {
  const [elapsed, setElapsed] = useState<TimeElapsed>({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      const diff = now.getTime() - START_DATE.getTime();

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setElapsed({ days, hours, minutes, seconds });
    };

    const timer = setInterval(calculateTime, 1000);
    calculateTime(); // Initial call

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-center p-6 glass-panel rounded-2xl mx-4 shadow-2xl border-t border-white/20">
      <div className="flex flex-col">
        <span className="text-4xl md:text-6xl font-serif font-bold text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          {elapsed.days}
        </span>
        <span className="text-xs md:text-sm uppercase tracking-widest text-gray-300">Days</span>
      </div>
      <div className="flex flex-col">
        <span className="text-4xl md:text-6xl font-serif font-bold text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          {elapsed.hours}
        </span>
        <span className="text-xs md:text-sm uppercase tracking-widest text-gray-300">Hours</span>
      </div>
      <div className="flex flex-col">
        <span className="text-4xl md:text-6xl font-serif font-bold text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          {elapsed.minutes}
        </span>
        <span className="text-xs md:text-sm uppercase tracking-widest text-gray-300">Minutes</span>
      </div>
      <div className="flex flex-col">
        <span className="text-4xl md:text-6xl font-serif font-bold text-star-gold drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          {elapsed.seconds}
        </span>
        <span className="text-xs md:text-sm uppercase tracking-widest text-gray-300">Seconds</span>
      </div>
    </div>
  );
};

export default TimeCounter;