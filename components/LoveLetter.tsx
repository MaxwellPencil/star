import React, { useState } from 'react';
import { generateLoveLetter } from '../services/geminiService';
import { LoadingState } from '../types';
import { HeartIcon, SparklesIcon } from '@heroicons/react/24/solid';

const LoveLetter: React.FC = () => {
  const [letter, setLetter] = useState<string>("");
  const [status, setStatus] = useState<LoadingState>(LoadingState.IDLE);

  const handleGenerate = async () => {
    setStatus(LoadingState.LOADING);
    try {
      const text = await generateLoveLetter();
      setLetter(text);
      setStatus(LoadingState.SUCCESS);
    } catch (e) {
      setStatus(LoadingState.ERROR);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 md:p-10 relative mt-12 mb-12">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-900/80 to-slate-900 z-0 rounded-3xl" />
      
      <div className="relative z-10 flex flex-col items-center space-y-6 text-center">
        <h2 className="text-3xl font-serif italic text-star-gold">Words for Us</h2>
        
        {letter ? (
          <div className="glass-panel p-8 rounded-xl border border-white/10 shadow-lg animate-fade-in">
            <p className="font-serif text-lg md:text-xl leading-relaxed text-gray-100 whitespace-pre-line">
              {letter}
            </p>
          </div>
        ) : (
          <p className="text-gray-400 italic">
            Tap the heart to let the stars write our story...
          </p>
        )}

        <button
          onClick={handleGenerate}
          disabled={status === LoadingState.LOADING}
          className={`
            group flex items-center gap-2 px-8 py-3 rounded-full 
            transition-all duration-300 shadow-[0_0_20px_rgba(225,29,72,0.4)]
            ${status === LoadingState.LOADING ? 'bg-gray-700 cursor-wait' : 'bg-love-red hover:bg-rose-600 hover:scale-105'}
          `}
        >
          {status === LoadingState.LOADING ? (
            <SparklesIcon className="w-5 h-5 animate-spin text-white" />
          ) : (
            <HeartIcon className="w-5 h-5 text-white group-hover:animate-pulse" />
          )}
          <span className="font-sans font-bold tracking-wide text-white">
            {status === LoadingState.LOADING ? 'Consulting the Stars...' : 'Write Poem'}
          </span>
        </button>
        
        {status === LoadingState.ERROR && (
          <p className="text-red-400 text-sm">The stars are cloudy. Please try again.</p>
        )}
      </div>
    </div>
  );
};

export default LoveLetter;