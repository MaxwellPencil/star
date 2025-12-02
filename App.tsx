import React, { useState, useCallback } from 'react';
import TimeCounter from './components/TimeCounter';
import LoveLetter from './components/LoveLetter';
import { generateOilPainting } from './services/geminiService';
import { LoadingState } from './types';
import { PhotoIcon } from '@heroicons/react/24/solid';

const App: React.FC = () => {
  // Default romantic background - using a dark starry placeholder initially
  const [bgImage, setBgImage] = useState<string>('https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?q=80&w=2013&auto=format&fit=crop');
  const [imgStatus, setImgStatus] = useState<LoadingState>(LoadingState.IDLE);

  const handleGenerateBackground = useCallback(async () => {
    setImgStatus(LoadingState.LOADING);
    try {
      const base64Image = await generateOilPainting();
      setBgImage(base64Image);
      setImgStatus(LoadingState.SUCCESS);
    } catch (e) {
      setImgStatus(LoadingState.ERROR);
      // Fallback if API fails
      setBgImage('https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=2065&auto=format&fit=crop');
    }
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-hidden text-white selection:bg-rose-500 selection:text-white font-serif">
      {/* Background Layer */}
      <div 
        className="fixed inset-0 z-0 transition-all duration-1000 ease-in-out"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.7,
          filter: 'contrast(1.1) saturate(1.1)' // Enhance oil painting look
        }}
      />
      
      {/* Overlay Gradient for Readability */}
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-slate-900/60 via-slate-900/30 to-slate-900 pointer-events-none" />

      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center w-full max-w-5xl mx-auto px-4 py-12 md:py-20 min-h-screen">
        
        {/* Header */}
        <header className="text-center mb-16 animate-fade-in-down">
          <div className="inline-block px-4 py-1 mb-4 border border-white/30 rounded-full bg-white/5 backdrop-blur-sm">
             <span className="text-xs md:text-sm tracking-[0.2em] uppercase text-gray-200">Anniversary • 一周年纪念</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-100 to-gray-300 drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] mb-6">
            Rain & Jane
          </h1>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-gray-200 font-sans tracking-wide text-sm md:text-base bg-black/20 p-4 rounded-xl backdrop-blur-sm border border-white/10">
            <div className="flex items-center gap-2">
              <span className="text-blue-300">相识:</span>
              <span>2024年11月15日</span>
            </div>
            <span className="hidden md:inline text-white/30">|</span>
            <div className="flex items-center gap-2">
              <span className="text-rose-400">在一起:</span>
              <span>2024年12月22日</span>
            </div>
          </div>
        </header>

        {/* Timer Section */}
        <section className="w-full mb-16">
          <div className="text-center mb-6">
            <h3 className="italic text-2xl text-star-gold drop-shadow-md">我们相爱的时光</h3>
          </div>
          <TimeCounter />
        </section>

        {/* Background Generator Control */}
        <div className="mb-12 flex flex-col items-center">
            <button 
                onClick={handleGenerateBackground}
                disabled={imgStatus === LoadingState.LOADING}
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 transition-all text-sm font-sans shadow-lg hover:shadow-star-gold/20"
            >
                <PhotoIcon className={`w-5 h-5 ${imgStatus === LoadingState.LOADING ? 'animate-pulse text-star-gold' : 'text-gray-200'}`} />
                <span className="tracking-wide">
                    {imgStatus === LoadingState.LOADING ? '正在绘制梦境...' : '生成油画风格背景 (Gemini)'}
                </span>
            </button>
            {imgStatus === LoadingState.ERROR && <span className="text-xs text-red-400 block mt-2 text-center">生成失败，请检查 API Key</span>}
        </div>

        {/* Love Letter Section */}
        <LoveLetter />

        {/* Footer */}
        <footer className="mt-auto pt-16 text-center text-white/40 text-xs font-sans font-light">
          <p className="mb-2">星河长明，爱意永存</p>
          <p>Created for Rain & Jane</p>
        </footer>

      </main>
    </div>
  );
};

export default App;