'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Calendar, CheckSquare, Zap, BarChart, ArrowRight } from 'lucide-react';

const stats = [
  {
    id: 'emails',
    label: 'Emails',
    number: '12',
    unit: 'Unread',
    icon: Mail,
    iconColor: 'text-[#b81d22] dark:text-[#c82328]'
  },
  {
    id: 'today',
    label: 'Today',
    number: '2',
    unit: 'Events',
    icon: Calendar,
    iconColor: 'text-[#c29a53] dark:text-[#dfb260]'
  },
  {
    id: 'tasks',
    label: 'Tasks',
    number: '5',
    unit: 'Remaining',
    icon: CheckSquare,
    iconColor: 'text-[#c29a53] dark:text-[#dfb260]'
  },
  {
    id: 'focus-time',
    label: 'Focus Time',
    number: '3.2h',
    unit: 'Today',
    icon: Zap,
    iconColor: 'text-[#c29a53] dark:text-[#dfb260]'
  },
  {
    id: 'ai-insights',
    label: 'AI Insights',
    number: '8',
    unit: 'New',
    icon: BarChart,
    iconColor: 'text-[#c29a53] dark:text-[#dfb260]'
  }
];

export default function FooterBar() {
  return (
    <div className="w-full max-w-5xl mx-auto px-6 md:px-8 mt-14 mb-10 select-none z-10">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35 }}
        className="w-full rounded-2xl border border-[#efeae2]/75 dark:border-[#3a332c]/75 bg-[#fdfcfa]/85 dark:bg-[#141211]/88 backdrop-blur-md shadow-[0_12px_40px_-6px_rgba(184,171,152,0.18)] dark:shadow-[0_12px_40px_-6px_rgba(0,0,0,0.6)] hover:shadow-[0_16px_48px_-6px_rgba(184,171,152,0.28)] dark:hover:shadow-[0_16px_48px_-6px_rgba(0,0,0,0.8)] flex flex-wrap md:flex-nowrap items-center justify-between p-4.5 gap-4 md:gap-2 ink-transition"
      >
        {/* Stats Grid */}
        <div className="flex flex-wrap md:flex-nowrap items-center w-full justify-between md:justify-start gap-4 md:gap-0">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <React.Fragment key={stat.id}>
                {/* Stat Item */}
                <div className="flex items-center space-x-3 px-3 md:px-6 min-w-[130px] md:min-w-fit flex-1 md:flex-none">
                  {/* Icon */}
                  <div className={`p-1 flex items-center justify-center shrink-0 ${stat.iconColor}`}>
                    <IconComponent className="h-5.5 w-5.5 stroke-[1.5]" />
                  </div>
                  
                  {/* Label & Numbers */}
                  <div className="flex flex-col">
                    <span className="text-[10px] md:text-[11px] font-bold text-[#8c7f70]/80 dark:text-[#8f8579] tracking-wider uppercase leading-none">
                      {stat.label}
                    </span>
                    <div className="flex items-baseline mt-1 leading-none">
                      <span className={`font-serif-sc font-bold text-xl md:text-2xl ${stat.id === 'emails' ? 'text-[#b81d22] dark:text-[#c82328]' : 'text-[#c29a53] dark:text-[#dfb260]'}`}>
                        {stat.number}
                      </span>
                      <span className="text-[11px] text-[#8c7f70] dark:text-[#8f8579] ml-1 font-semibold">
                        {stat.unit}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Vertical Divider */}
                {index < stats.length - 1 && (
                  <div className="hidden md:block h-9 w-[1px] bg-[#efeae2]/70 dark:bg-[#3a332c]/60" />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Action Button */}
        <div className="hidden md:block h-9 w-[1px] bg-[#efeae2]/70 dark:bg-[#3a332c]/60 mr-4 shrink-0" />
        <button className="w-full md:w-auto shrink-0 py-2 md:py-0 px-4 md:px-2 text-center text-[13px] font-bold text-[#b81d22] dark:text-[#c82328] hover:text-[#a0181d] dark:hover:text-[#e03035] flex items-center justify-center space-x-1.5 cursor-pointer group transition-colors duration-200">
          <span>View All Insights</span>
          <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform duration-200" />
        </button>
      </motion.div>
    </div>
  );
}
