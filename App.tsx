import React, { useState, useCallback } from 'react';
import TimeCounter from './components/TimeCounter';
import LoveLetter from './components/LoveLetter';
import { generateOilPainting } from './services/geminiService';
import { LoadingState } from './types';
import { PhotoIcon } from '@heroicons/react/24/solid';

const App: React.FC = () => {
  // Default romantic background
  const [bgImage, setBgImage] = useState<string>('https://picsum.photos/seed/night/1920/1080');
  const [imgStatus, setImgStatus] = useState<LoadingState>(LoadingState.IDLE);

  const handleGenerateBackground = useCallback(async () => {
    setImgStatus(LoadingState.LOADING);
    try {
      const base64Image = await generateOilPainting();
      setBgImage(base64Image);
      setImgStatus(LoadingState.SUCCESS);
    } catch (e) {
      setImgStatus(LoadingState.ERROR);
      // Fallback to a nice picsum if API fails
      setBgImage('https://picsum.photos/seed/forest/1920/1080');
    }
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-hidden text-white selection:bg-rose-500 selection:text-white">
      {/* Background Layer */}
      <div 
        className="fixed inset-0 z-0 transition-opacity duration-1000 ease-in-out"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.6
        }}
      />
      
      {/* Overlay Gradient for Readability */}
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-slate-900/60 via-slate-900/40 to-slate-900 pointer-events-none" />

      {/* Main Content */}
      <main className="relative z-10 flex flex-col items-center w-full max-w-5xl mx-auto px-4 py-12 md:py-20 min-h-screen">
        
        {/* Header */}
        <header className="text-center mb-16 animate-fade-in-down">
          <div className="inline-block px-4 py-1 mb-4 border border-white/30 rounded-full bg-white/5 backdrop-blur-sm">
             <span className="text-xs md:text-sm tracking-[0.2em] uppercase text-gray-300">Anniversary</span>
          </div>
          <h1 className="text-5xl md:text-8xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-200 to-gray-400 drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] mb-4">
            Rain & Jane
          </h1>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-gray-300 font-sans tracking-wide">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-400 shadow-[0_0_10px_#60a5fa]"></span>
              <span>Met: Nov 15, 2024</span>
            </div>
            <span className="hidden md:inline text-white/30">|</span>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_10px_#f43f5e]"></span>
              <span>Together: Dec 22, 2024</span>
            </div>
          </div>
        </header>

        {/* Timer Section */}
        <section className="w-full mb-16">
          <div className="text-center mb-6">
            <h3 className="font-serif italic text-2xl text-star-gold">Time Spent Loving You</h3>
          </div>
          <TimeCounter />
        </section>

        {/* Background Generator Control */}
        <div className="mb-12">
            <button 
                onClick={handleGenerateBackground}
                disabled={imgStatus === LoadingState.LOADING}
                className="flex items-center gap-2 px-6 py-2 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/10 transition-all text-sm font-sans"
            >
                <PhotoIcon className={`w-4 h-4 ${imgStatus === LoadingState.LOADING ? 'animate-pulse' : ''}`} />
                {imgStatus === LoadingState.LOADING ? 'Painting the Stars...' : 'Generate Oil Painting Background'}
            </button>
            {imgStatus === LoadingState.ERROR && <span className="text-xs text-red-400 block mt-2 text-center">Failed to generate image. Check API key.</span>}
        </div>

        {/* Love Letter Section */}
        <LoveLetter />

        {/* Footer */}
        <footer className="mt-auto pt-10 text-center text-white/40 text-sm font-light">
          <p>Forever under the stars, by the river, through the woods.</p>
          <p className="mt-2 text-xs">Created with Love</p>
        </footer>

      </main>
    </div>
  );
};

export default App;