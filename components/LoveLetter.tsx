import React, { useState } from 'react';
import { generateLoveLetter } from '../services/geminiService';
import { LoadingState } from '../types';
import { ArrowPathIcon, SparklesIcon } from '@heroicons/react/24/outline';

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
    <div className="w-full h-full glass-morphism rounded-3xl p-8 md:p-10 flex flex-col justify-between relative overflow-hidden group">
      {/* 装饰性背景光 */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none transition-opacity duration-700 opacity-50 group-hover:opacity-80" />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold text-white tracking-tight">AI Serenade</h3>
            <SparklesIcon className="w-5 h-5 text-ios-gray" />
        </div>

        <div className="min-h-[200px] flex items-center justify-center">
            {status === LoadingState.LOADING ? (
                <div className="flex flex-col items-center gap-4 animate-pulse">
                    <div className="w-8 h-8 border-2 border-ios-blue border-t-transparent rounded-full animate-spin" />
                    <span className="text-sm text-ios-gray font-medium">Writing poetry...</span>
                </div>
            ) : letter ? (
                <p className="font-serif text-lg md:text-xl leading-relaxed text-gray-100 whitespace-pre-line animate-slide-up text-left">
                    {letter}
                </p>
            ) : (
                <div className="text-center text-ios-gray space-y-2">
                    <p className="text-lg font-medium text-white">Digital Romance</p>
                    <p className="text-sm font-light max-w-[200px] mx-auto">Generate a unique poem based on your anniversary data.</p>
                </div>
            )}
        </div>
      </div>

      <div className="relative z-10 mt-6 pt-6 border-t border-white/10">
        <button
          onClick={handleGenerate}
          disabled={status === LoadingState.LOADING}
          className="w-full py-4 rounded-xl bg-white text-black font-semibold text-sm hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {status === LoadingState.LOADING ? (
              'Composing...'
          ) : (
              <>
                <span>{letter ? 'Write Another' : 'Generate Poem'}</span>
                <ArrowPathIcon className="w-4 h-4" />
              </>
          )}
        </button>
      </div>
    </div>
  );
};

export default LoveLetter;