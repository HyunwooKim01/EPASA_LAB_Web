import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { NavHashLink } from 'react-router-hash-link';
import { LabData } from '../types/lab';
import { byDateDesc } from './NewsSection';

export default function Hero({ data }: { data: LabData }) {
  // 가장 최근 소식 1건을 대문 아래쪽에 띄웁니다.
  const latest = [...data.news].sort(byDateDesc)[0];

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src={data.heroImage} 
          alt="Hero" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-navy-dark/70 mix-blend-multiply" />
      </div>
      
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight"
        >
          {data.labName}
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-white/80 mb-10 font-light leading-relaxed"
        >
          {data.missionStatement}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <a href="#research" className="btn-primary inline-flex items-center space-x-2">
            <span>Explore Research</span>
            <ChevronRight size={18} />
          </a>
        </motion.div>
      </div>

      {/* 최신 소식: 클릭하면 아래 News 섹션으로 이동 */}
      {latest && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="absolute bottom-10 inset-x-0 mx-auto z-10 w-[calc(100%-3rem)] max-w-2xl"
        >
          <NavHashLink
            smooth
            to="/#news"
            className="group flex items-center gap-3 px-4 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-colors"
          >
            <span className="flex-shrink-0 px-3 py-0.5 rounded-full bg-white text-navy text-xs font-bold tracking-wider">
              {latest.type === 'award' ? 'AWARD' : 'NEWS'}
            </span>
            <span className="min-w-0 truncate text-sm md:text-base">{latest.content}</span>
            <ChevronRight size={18} className="flex-shrink-0 ml-auto group-hover:translate-x-1 transition-transform" />
          </NavHashLink>
        </motion.div>
      )}
    </section>
  );
}
