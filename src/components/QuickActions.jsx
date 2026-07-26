'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Mail, Inbox, Sun } from 'lucide-react';

const actions = [
  {
    id: 'prepare-meeting',
    title: 'Prepare Meeting',
    desc: 'Brief, agenda, talking points',
    icon: Calendar,
    iconColor: 'text-[#b81d22] dark:text-[#c82328]',
    bgHover: 'hover:bg-red-50/10 dark:hover:bg-red-950/20'
  },
  {
    id: 'draft-reply',
    title: 'Draft Reply',
    desc: 'Smart email drafting',
    icon: Mail,
    iconColor: 'text-[#c29a53] dark:text-[#dfb260]',
    bgHover: 'hover:bg-[#fcf6e8]/20 dark:hover:bg-[#25211e]/40'
  },
  {
    id: 'summarize-inbox',
    title: 'Summarize Inbox',
    desc: 'Key emails, action items',
    icon: Inbox,
    iconColor: 'text-[#c29a53] dark:text-[#dfb260]',
    bgHover: 'hover:bg-[#fcf6e8]/20 dark:hover:bg-[#25211e]/40'
  },
  {
    id: 'plan-day',
    title: 'Plan My Day',
    desc: 'Schedule, tasks, focus',
    icon: Sun,
    iconColor: 'text-[#c29a53] dark:text-[#dfb260]',
    bgHover: 'hover:bg-[#fcf6e8]/20 dark:hover:bg-[#25211e]/40'
  }
];

export default function QuickActions() {
  return (
    <div className="w-full max-w-5xl mt-6 px-6 md:px-8 select-none z-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4.5">
        {actions.map((act) => {
          const IconComponent = act.icon;
          return (
            <motion.button
              key={act.id}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={`action-card flex items-center space-x-4 p-4 rounded-xl text-left cursor-pointer w-full ${act.bgHover}`}
            >
              {/* Icon Container */}
              <div className={`p-1 flex items-center justify-center shrink-0 ${act.iconColor}`}>
                <IconComponent className="h-6 w-6 stroke-[1.5]" />
              </div>
              
              {/* Text Container */}
              <div className="flex flex-col min-w-0">
                <h3 className="font-serif-sc font-semibold text-[#2a2421] dark:text-[#e8e0d5] text-[15px] leading-tight truncate">
                  {act.title}
                </h3>
                <p className="text-[12px] text-[#8c7f70] dark:text-[#8f8579] mt-0.5 leading-normal truncate">
                  {act.desc}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
