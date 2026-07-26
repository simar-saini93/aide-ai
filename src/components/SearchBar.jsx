'use client';

import React, { useRef } from 'react';
import { Sparkles, Mic, Send } from 'lucide-react';
import { useHotkeys } from 'react-hotkeys-hook';

export default function SearchBar() {
  const inputRef = useRef(null);

  // Setup hotkeys to focus the search bar (Slash '/' or Cmd/Ctrl+K)
  useHotkeys('/', (e) => {
    e.preventDefault();
    inputRef.current?.focus();
  }, { enableOnFormTags: false });

  useHotkeys('meta+k, ctrl+k', (e) => {
    e.preventDefault();
    inputRef.current?.focus();
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Searching...');
  };

  return (
    <div className="w-full max-w-3xl px-6 md:px-8 mt-4 select-none z-10">
      <form 
        onSubmit={handleSubmit}
        className="w-full flex items-center justify-between gap-3 px-5 py-2.5 rounded-full border border-[#e2d5c3] dark:border-[#5c4b30]/60 bg-[#fdfcfa]/90 dark:bg-[#141211]/85 backdrop-blur-md shadow-[0_12px_36px_-4px_rgba(184,171,152,0.18)] dark:shadow-[0_12px_36px_-4px_rgba(0,0,0,0.6)] hover:shadow-[0_16px_44px_-4px_rgba(184,171,152,0.25)] dark:hover:shadow-[0_16px_44px_-4px_rgba(0,0,0,0.7)] focus-within:border-[#c29a53] dark:focus-within:border-[#dfb260] focus-within:shadow-[0_16px_44px_-4px_rgba(184,171,152,0.25)] ink-transition"
      >
        {/* Left Side: Sparks Icon */}
        <div className="flex items-center text-[#d4af37] dark:text-[#dfb260] animate-pulse">
          <Sparkles className="h-5 w-5 fill-[#e0b83c]/20" />
        </div>

        {/* Input Field */}
        <input
          ref={inputRef}
          type="text"
          placeholder="Ask me anything..."
          className="flex-1 bg-transparent border-none outline-hidden text-[#2a2421] dark:text-[#f0e8dd] text-base placeholder-[#8c7f70] dark:placeholder-[#7e7468] focus:ring-0"
        />

        {/* Right Side: Microphone Icon & Send Button */}
        <div className="flex items-center space-x-3.5">
          <button 
            type="button" 
            className="p-1.5 text-[#8c7f70] dark:text-[#dfb260] hover:text-[#5c5246] dark:hover:text-[#f0e8dd] hover:scale-105 transition-all duration-200 cursor-pointer"
            aria-label="Voice Search"
          >
            <Mic className="h-5 w-5" />
          </button>
          
          <button
            type="submit"
            className="h-10 w-10 bg-[#b81d22] text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_4px_14px_-2px_rgba(184,29,34,0.4)] hover:bg-[#a0181d] hover:shadow-[0_6px_18px_-2px_rgba(184,29,34,0.5)] cursor-pointer"
            aria-label="Send Query"
          >
            <Send className="h-4.5 w-4.5 translate-x-[-1px] translate-y-[0px] rotate-[-5deg]" />
          </button>
        </div>
      </form>
    </div>
  );
}
