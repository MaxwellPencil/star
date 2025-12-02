import React, { useState, useCallback } from 'react';
import TimeCounter from './components/TimeCounter';
import LoveLetter from './components/LoveLetter';
import { generateOilPainting } from './services/geminiService';
import { LoadingState } from './types';
import { PaintBrushIcon, CalendarDaysIcon, MapPinIcon } from '@heroicons/react/24/solid';

const App: React.FC = () => {
  // 默认使用一张高质量的暗调油画风格星空图，符合 Apple 的深色审美
  const [bgImage, setBgImage] = useState<string>('https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2070&auto=format&fit=crop');
  const [imgStatus, setImgStatus] = useState<LoadingState>(LoadingState.IDLE);

  const handleGenerateBackground = useCallback(async () => {
    setImgStatus(LoadingState.LOADING);
    try {
      const base64Image = await generateOilPainting();
      setBgImage(base64Image);
      setImgStatus(LoadingState.SUCCESS);
    } catch (e) {
      setImgStatus(LoadingState.ERROR);
    }
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-black font-sans selection:bg-ios-blue selection:text-white overflow-x-hidden">
      
      {/* Dynamic Background Layer */}
      <div 
        className="fixed inset-0 z-0 transition-all duration-[2000ms] ease-in-out"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          opacity: 0.6, // Darkened for text legibility
          filter: 'blur(0px) contrast(1.05)',
        }}
      />
      {/* Noise Texture for "Oil Painting" feel overlay */}
      <div className="fixed inset-0 z-0 bg-black/40 mix-blend-overlay pointer-events-none" />
      <div className="fixed inset-0 z-0 bg-gradient-to-t from-black via-black/50 to-transparent pointer-events-none" />

      {/* Main Container */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:py-24 flex flex-col items-center">
        
        {/* 1. Hero Title Section */}
        <section className="w-full text-center mb-24 animate-slide-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/20 bg-white/5 backdrop-blur-md mb-6">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span className="text-[10px] uppercase tracking-widest font-semibold text-ios-gray">Celebrating Love</span>
            </div>
            
            <h1 className="text-6xl md:text-9xl font-bold tracking-tighter text-white mb-4 drop-shadow-2xl">
                Rain <span className="text-ios-gray font-light">&</span> Jane
            </h1>
            <p className="text-xl md:text-2xl text-ios-gray font-light tracking-wide max-w-2xl mx-auto">
                Capturing the moments since <span className="text-white font-medium">2024</span>.
            </p>
        </section>

        {/* 2. The Grid (Bento Box Layout) */}
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            
            {/* Box A: Main Timer (Spans 8 columns) */}
            <div className="md:col-span-8 md:row-span-2">
                 <div className="h-full w-full p-2">
                    <div className="flex items-center gap-2 mb-4 pl-2">
                         <CalendarDaysIcon className="w-5 h-5 text-ios-gray" />
                         <h2 className="text-xs font-bold uppercase tracking-widest text-ios-gray">Timeline</h2>
                    </div>
                    <TimeCounter />
                 </div>
            </div>

            {/* Box B: Date Info (Spans 4 columns) */}
            <div className="md:col-span-4 h-64 glass-morphism rounded-3xl p-8 flex flex-col justify-center glass-card-hover relative overflow-hidden">
                <div className="relative z-10">
                    <div className="mb-6">
                        <span className="text-xs font-bold text-ios-gray uppercase tracking-widest block mb-1">First Met</span>
                        <span className="text-2xl text-white font-semibold">Nov 15, 2024</span>
                    </div>
                    <div>
                        <span className="text-xs font-bold text-ios-gray uppercase tracking-widest block mb-1">Official Date</span>
                        <span className="text-2xl text-white font-semibold">Dec 22, 2024</span>
                    </div>
                </div>
                <MapPinIcon className="absolute bottom-4 right-4 w-24 h-24 text-white/5 rotate-12" />
            </div>

            {/* Box C: Image Generator (Spans 4 columns) */}
            <div className="md:col-span-4 h-auto min-h-[300px] glass-morphism rounded-3xl p-8 flex flex-col justify-between glass-card-hover group">
                 <div>
                    <div className="flex items-center gap-2 mb-2">
                        <PaintBrushIcon className="w-5 h-5 text-white" />
                        <span className="text-xs font-bold text-ios-gray uppercase tracking-widest">Atmosphere</span>
                    </div>
                    <h3 className="text-2xl font-semibold text-white leading-tight mb-2">
                        Oil Painting Generator
                    </h3>
                    <p className="text-sm text-ios-gray mb-6">
                        Use Gemini AI to render a starry night, river, and forest in thick impasto style.
                    </p>
                 </div>

                 <button 
                    onClick={handleGenerateBackground}
                    disabled={imgStatus === LoadingState.LOADING}
                    className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-white text-sm font-medium transition-all flex items-center justify-center gap-2"
                 >
                    {imgStatus === LoadingState.LOADING ? (
                        <>
                            <div className="w-4 h-4 border-2 border-white/50 border-t-white rounded-full animate-spin"></div>
                            <span>Rendering...</span>
                        </>
                    ) : (
                        'Re-imagine Scene'
                    )}
                 </button>
            </div>

            {/* Box D: Love Letter (Spans 8 columns) */}
            <div className="md:col-span-8 min-h-[300px]">
                 <LoveLetter />
            </div>

        </div>

        {/* Footer */}
        <footer className="mt-24 mb-12 text-center">
            <p className="text-xs text-ios-gray font-medium uppercase tracking-[0.2em] opacity-50">
                Designed for Rain & Jane • One Year Anniversary
            </p>
        </footer>

      </main>
    </div>
  );
};

export default App;