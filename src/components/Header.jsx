'use client';

import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/app/theme-provider';

export default function Header() {
  const { theme, toggleTheme, mounted } = useTheme();

  return (
    <header className="relative w-full pt-8 pb-4 px-8 md:px-16 flex flex-col items-center">
      {/* Top right profile and theme controls */}
      <div className="absolute top-6 right-6 md:right-12 flex items-center space-x-3 z-20">
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-full border border-[#e2d5c3] dark:border-[#5c4b30] bg-[#fdfcfa]/90 dark:bg-[#181615]/90 shadow-sm text-[#c29a53] dark:text-[#dfb260] hover:bg-[#fcf6e8] dark:hover:bg-[#25211e] transition-colors duration-200 cursor-pointer" 
          aria-label="Toggle Theme"
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {mounted && theme === 'dark' ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </button>
        <div className="relative h-10 w-10 rounded-full overflow-hidden border border-[#efeae2] dark:border-[#4a4035] shadow-sm">
          <img 
            src="/avatar-user.png" 
            alt="User Avatar" 
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Right side vertical calligraphy quote */}
      <div className="absolute right-6 md:right-12 top-24 hidden md:flex flex-col items-center space-y-4 select-none">
        <div 
          className="font-calligraphy text-2xl text-slate-800 dark:text-[#dfb260] tracking-[0.2em] leading-relaxed flex flex-row-reverse ink-transition"
          style={{ writingMode: 'vertical-rl' }}
        >
          <div className="mr-3">知之为知之</div>
          <div>不知为不知</div>
        </div>
        
        {/* Red square seal stamp */}
        <div className="h-7 w-7 flex items-center justify-center border-2 border-[#b81d22] dark:border-[#c82328] text-[#b81d22] dark:text-[#c82328] font-serif-sc font-bold text-[10px] leading-none select-none rotate-[-3deg] shadow-sm bg-white/20 dark:bg-red-950/20">
          <span className="writing-vertical text-center scale-90">智慧</span>
        </div>
      </div>

      {/* Central logo section */}
      <div className="flex flex-col items-center mt-4 text-center">
        <div className="flex items-center justify-center space-x-3 relative">
          {/* Main "墨" brush calligraphy character */}
          <h1 className="font-brush text-7xl md:text-8xl text-[#1a1715] dark:text-[#dfb260] select-none leading-none pr-2 ink-transition">
            墨
          </h1>
          
          {/* Central rectangular red seal stamp */}
          <div className="border border-[#b81d22] dark:border-[#c82328] text-[#b81d22] dark:text-[#c82328] font-serif-sc font-semibold text-[10px] tracking-wide py-0.5 px-1 rounded-xs select-none rotate-[4deg] bg-white/10 dark:bg-red-950/20 shadow-xs absolute -right-6 top-4">
            智能
          </div>
        </div>
        
        <h2 className="font-serif-sc text-red-800 dark:text-[#c82328] text-xl font-medium tracking-[0.3em] uppercase mt-2 pl-[0.3em] leading-none">
          AI
        </h2>
        
        <p className="font-serif-sc text-[#5c5246] dark:text-[#a09585] text-[15px] md:text-[16px] tracking-wide mt-2">
          Your intelligent command center
        </p>
        
        {/* Decorative divider */}
        <div className="flex items-center justify-center space-x-2 mt-3 select-none">
          <div className="h-[1px] w-6 bg-gradient-to-r from-transparent to-[#c6b6a0] dark:to-[#5c4a35]"></div>
          <span className="text-[#c6b6a0] dark:text-[#8c7653] text-[8px]">⬥</span>
          <div className="h-[1px] w-6 bg-gradient-to-l from-transparent to-[#c6b6a0] dark:to-[#5c4a35]"></div>
        </div>
      </div>
    </header>
  );
}
