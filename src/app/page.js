'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import SearchBar from '@/components/SearchBar';
import QuickActions from '@/components/QuickActions';
import DashboardCards from '@/components/DashboardCards';
import FooterBar from '@/components/FooterBar';

export default function Home() {
  return (
    <motion.main 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="flex flex-col items-center min-h-screen w-full relative"
    >
      <Header />
      <SearchBar />
      <QuickActions />
      <DashboardCards />
      <FooterBar />
    </motion.main>
  );
}

