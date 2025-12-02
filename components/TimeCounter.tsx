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
    calculateTime();

    return () => clearInterval(timer);
  }, []);

  // Apple-style clean typography component
  const TimeBlock = ({ value, label, primary = false }: { value: number, label: string, primary?: boolean }) => (
    <div className={`flex flex-col items-start justify-center h-full pl-6 ${primary ? 'col-span-2' : ''}`}>
      <span className={`font-sans font-medium tracking-tighter ${primary ? 'text-6xl md:text-8xl bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent' : 'text-3xl md:text-4xl text-gray-200'}`}>
        {value.toString().padStart(2, '0')}
      </span>
      <span className="text-xs md:text-sm font-medium text-ios-gray uppercase tracking-widest mt-1">
        {label}
      </span>
    </div>
  );

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full h-full">
      {/* 天数 - 占据主要视觉 */}
      <div className="col-span-2 row-span-1 glass-morphism rounded-3xl h-32 md:h-40 glass-card-hover cursor-default">
         <div className="flex flex-col justify-center h-full px-8">
            <span className="text-6xl md:text-7xl font-semibold tracking-tighter text-white">
                {elapsed.days}
            </span>
            <span className="text-sm text-ios-gray font-medium tracking-wide">DAYS TOGETHER</span>
         </div>
      </div>

      {/* 小时 */}
      <div className="col-span-1 glass-morphism rounded-3xl h-32 md:h-40 glass-card-hover flex items-center justify-center">
        <div className="text-center">
            <span className="block text-3xl md:text-4xl font-medium text-white">{elapsed.hours}</span>
            <span className="text-[10px] text-ios-gray font-bold tracking-widest uppercase">Hours</span>
        </div>
      </div>

      {/* 分钟 */}
      <div className="col-span-1 glass-morphism rounded-3xl h-32 md:h-40 glass-card-hover flex items-center justify-center">
        <div className="text-center">
            <span className="block text-3xl md:text-4xl font-medium text-white">{elapsed.minutes}</span>
            <span className="text-[10px] text-ios-gray font-bold tracking-widest uppercase">Mins</span>
        </div>
      </div>

      {/* 秒数 - 底部长条 */}
      <div className="col-span-2 md:col-span-4 glass-morphism rounded-3xl h-20 md:h-24 flex items-center px-8 justify-between glass-card-hover">
        <span className="text-xs md:text-sm text-ios-gray font-bold tracking-[0.2em] uppercase">Seconds counting</span>
        <span className="text-3xl md:text-4xl font-mono text-ios-blue tabular-nums">
            {elapsed.seconds.toString().padStart(2, '0')}
        </span>
      </div>
    </div>
  );
};

export default TimeCounter;