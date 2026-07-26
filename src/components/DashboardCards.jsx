'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Mail, MapPin, ArrowRight, MoreHorizontal } from 'lucide-react';

export default function DashboardCards() {
  return (
    <div className="w-full max-w-5xl mt-12 px-6 md:px-8 select-none z-10 flex flex-col">
      {/* Section Header */}
      <div className="flex items-center justify-between w-full mb-6">
        <div className="flex items-center">
          <h2 className="font-serif-sc font-bold text-lg md:text-xl text-[#2a2421] dark:text-[#e8e0d5] tracking-wide">
            Right Now
          </h2>
          <span className="w-8 h-[1px] bg-[#b81d22] dark:bg-[#c82328] ml-4 self-center opacity-80" />
        </div>
        
        <button className="text-xs font-semibold text-[#8c7f70] dark:text-[#dfb260] hover:text-[#b81d22] dark:hover:text-[#f0e8dd] flex items-center space-x-1.5 transition-colors duration-200 cursor-pointer">
          <span>View All</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Grid of 3 Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6.5">
        
        {/* Card 1: Next Meeting */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="ink-card rounded-2xl p-5.5 flex flex-col justify-between"
        >
          <div>
            {/* Header row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-[#c29a53] dark:text-[#dfb260]">
                <Calendar className="h-4.5 w-4.5 stroke-[1.5]" />
                <span className="text-[11px] font-bold tracking-widest uppercase">
                  Next Meeting
                </span>
              </div>
              <button className="p-1 text-[#8c7f70] dark:text-[#8f8579] hover:text-[#5c5246] dark:hover:text-[#e8e0d5] transition-colors cursor-pointer">
                <MoreHorizontal className="h-5 w-5" />
              </button>
            </div>

            {/* Main Content */}
            <div className="mt-4">
              <h3 className="font-serif-sc font-semibold text-3xl md:text-4xl text-[#1a1715] dark:text-[#f5efe6] tracking-tight">
                10:30 AM
              </h3>
              <h4 className="font-sans font-semibold text-base text-[#2a2421] dark:text-[#ded5c8] mt-1.5">
                Product Review
              </h4>
              
              <div className="flex items-center space-x-1.5 text-sm text-[#8c7f70] dark:text-[#8f8579] mt-1.5">
                <MapPin className="h-3.5 w-3.5" />
                <span>Meeting Room A</span>
              </div>
              
              <div className="text-[13px] text-[#8c7f70] dark:text-[#8f8579] mt-1 pl-5">
                45m <span className="mx-1">•</span> 4 attendees
              </div>

              {/* Attendee Avatar List */}
              <div className="flex -space-x-1.5 mt-3.5 select-none pl-5">
                <img 
                  className="inline-block h-7 w-7 rounded-full ring-2 ring-white dark:ring-[#141211] object-cover" 
                  src="/avatar-user.png" 
                  alt="Attendee 1" 
                />
                <img 
                  className="inline-block h-7 w-7 rounded-full ring-2 ring-white dark:ring-[#141211] object-cover" 
                  src="/avatar-sarah.png" 
                  alt="Attendee 2" 
                />
                <img 
                  className="inline-block h-7 w-7 rounded-full ring-2 ring-white dark:ring-[#141211] object-cover" 
                  src="/avatar-michael.png" 
                  alt="Attendee 3" 
                />
                <img 
                  className="inline-block h-7 w-7 rounded-full ring-2 ring-white dark:ring-[#141211] object-cover" 
                  src="/avatar-sarah.png" 
                  alt="Attendee 4" 
                />
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#efeae2]/65 dark:bg-[#25211e] text-[11px] font-bold text-[#8c7f70] dark:text-[#a09585] ring-2 ring-white dark:ring-[#141211]">
                  +2
                </div>
              </div>
            </div>

            {/* Last Email Info */}
            <div className="mt-6 pt-4 border-t border-[#efeae2]/50 dark:border-[#383028]/60">
              <div className="flex items-center space-x-1.5 text-[12px] text-[#8c7f70] dark:text-[#8f8579]">
                <Mail className="h-3.5 w-3.5" />
                <span>Last email from Alex <span className="mx-0.5">•</span> 2h ago</span>
              </div>
              <div className="text-[12px] text-[#b81d22] dark:text-[#c82328] font-semibold pl-5 mt-0.5">
                3 unread replies
              </div>
            </div>
          </div>

          {/* Action Button */}
          <button className="mt-6 w-full py-2.5 px-4 bg-[#fbf9f5] dark:bg-[#181514] hover:bg-[#fcf6e8]/20 dark:hover:bg-red-950/20 border border-[#efeae2] dark:border-[#4a2022] hover:border-[#c29a53] dark:hover:border-[#c82328] rounded-full text-[#8c7f70] dark:text-[#c82328] hover:text-[#c29a53] dark:hover:text-[#e03035] flex items-center justify-center gap-1.5 text-xs font-bold transition-all duration-300 cursor-pointer group">
            <span>Prepare Me</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#b81d22] dark:text-[#c82328] group-hover:translate-x-0.5 transition-transform duration-200" />
          </button>
        </motion.div>

        {/* Card 2: Sarah Chen - Waiting Reply (High) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.18 }}
          className="ink-card rounded-2xl p-5.5 flex flex-col justify-between"
        >
          <div>
            {/* Header row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-[#b81d22] dark:text-[#c82328]">
                <Mail className="h-4.5 w-4.5 stroke-[1.5]" />
                <span className="text-[11px] font-bold tracking-widest uppercase">
                  Waiting Reply
                </span>
              </div>
              <span className="border border-[#b81d22] dark:border-[#c82328] text-[#b81d22] dark:text-[#c82328] text-[10px] font-bold px-2 py-0.5 rounded-sm select-none bg-red-50/5 dark:bg-red-950/20 scale-90">
                High
              </span>
            </div>

            {/* Main Content */}
            <div className="mt-4">
              <h3 className="font-serif-sc font-semibold text-2xl md:text-3xl text-[#1a1715] dark:text-[#f5efe6] tracking-tight">
                Sarah Chen
              </h3>
              <h4 className="font-sans font-semibold text-sm text-[#b81d22] dark:text-[#c82328] mt-1.5">
                Waiting 18 hours
              </h4>
              
              <div className="text-[14px] text-[#5c5246] dark:text-[#a09585] mt-3">
                Subject: <span className="font-medium text-[#2a2421] dark:text-[#ded5c8]">Q2 Metrics Approval</span>
              </div>

              {/* AI Priority Score */}
              <div className="mt-6 pl-1">
                <span className="text-[11px] font-bold text-[#8c7f70]/80 dark:text-[#8f8579] tracking-wider uppercase block">
                  AI Priority Score
                </span>
                <div className="flex items-baseline mt-1">
                  <span className="font-serif-sc font-bold text-4xl text-[#b81d22] dark:text-[#c82328] leading-none">
                    92
                  </span>
                  <span className="text-[13px] text-[#8c7f70] dark:text-[#8f8579] ml-1 font-medium">
                    /100
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <button className="mt-6 w-full py-2.5 px-4 bg-[#fef9f9] dark:bg-[#181514] hover:bg-[#b81d22]/5 dark:hover:bg-red-950/20 border border-[#f5e6e6] dark:border-[#4a2022] hover:border-[#b81d22] dark:hover:border-[#c82328] rounded-full text-[#b81d22] dark:text-[#c82328] flex items-center justify-center gap-1.5 text-xs font-bold transition-all duration-300 cursor-pointer group">
            <span>Draft Reply</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#b81d22] dark:text-[#c82328] group-hover:translate-x-0.5 transition-transform duration-200" />
          </button>
        </motion.div>

        {/* Card 3: Michael Zhang - Waiting Reply (Medium) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.26 }}
          className="ink-card rounded-2xl p-5.5 flex flex-col justify-between"
        >
          <div>
            {/* Header row */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-[#c29a53] dark:text-[#dfb260]">
                <Mail className="h-4.5 w-4.5 stroke-[1.5]" />
                <span className="text-[11px] font-bold tracking-widest uppercase">
                  Waiting Reply
                </span>
              </div>
              <span className="border border-[#c29a53] dark:border-[#dfb260] text-[#c29a53] dark:text-[#dfb260] text-[10px] font-bold px-2 py-0.5 rounded-sm select-none bg-amber-50/5 dark:bg-amber-950/20 scale-90">
                Medium
              </span>
            </div>

            {/* Main Content */}
            <div className="mt-4">
              <h3 className="font-serif-sc font-semibold text-2xl md:text-3xl text-[#1a1715] dark:text-[#f5efe6] tracking-tight">
                Michael Zhang
              </h3>
              <h4 className="font-sans font-semibold text-sm text-[#c29a53] dark:text-[#dfb260] mt-1.5">
                Waiting 6 hours
              </h4>
              
              <div className="text-[14px] text-[#5c5246] dark:text-[#a09585] mt-3">
                Subject: <span className="font-medium text-[#2a2421] dark:text-[#ded5c8]">Partnership Proposal</span>
              </div>

              {/* AI Priority Score */}
              <div className="mt-6 pl-1">
                <span className="text-[11px] font-bold text-[#8c7f70]/80 dark:text-[#8f8579] tracking-wider uppercase block">
                  AI Priority Score
                </span>
                <div className="flex items-baseline mt-1">
                  <span className="font-serif-sc font-bold text-4xl text-[#c29a53] dark:text-[#dfb260] leading-none">
                    68
                  </span>
                  <span className="text-[13px] text-[#8c7f70] dark:text-[#8f8579] ml-1 font-medium">
                    /100
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <button className="mt-6 w-full py-2.5 px-4 bg-[#fcf9f4] dark:bg-[#181514] hover:bg-[#fcf6e8]/40 dark:hover:bg-[#25211e]/40 border border-[#efeae2] dark:border-[#5c4b30] hover:border-[#c29a53] dark:hover:border-[#dfb260] rounded-full text-[#c29a53] dark:text-[#dfb260] flex items-center justify-center gap-1.5 text-xs font-bold transition-all duration-300 cursor-pointer group">
            <span>Draft Reply</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#c29a53] dark:text-[#dfb260] group-hover:translate-x-0.5 transition-transform duration-200" />
          </button>
        </motion.div>

      </div>
    </div>
  );
}
