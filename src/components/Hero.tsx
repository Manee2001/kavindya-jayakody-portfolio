/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowDownRight, Award, Brain, Code, FlaskConical, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

const avatarImg = '/src/assets/images/kavindya_profile_1780980779005.png';

export default function Hero() {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center bg-[#0A0A0C] overflow-hidden">
      {/* Decorative background grid and molecular blobs */}
      <div className="absolute inset-0 z-0 opacity-30">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255, 255, 255, 0.02)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-slate-900/40 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-[#16161A] border border-[#2D2D35] text-[#C5A059] w-fit"
            >
              <Brain className="w-4 h-4 text-[#C5A059]" />
              <span className="text-xs uppercase tracking-wider font-mono font-semibold">
                Chemistry + Computer Science Dualist
              </span>
            </motion.div>

            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-normal text-white tracking-tight leading-[1.1]"
              >
                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#E2E8F0]">{PERSONAL_INFO.fullName}</span>
              </motion.h1>

              <motion.h2
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-display text-2xl sm:text-3xl font-light text-white tracking-tight"
              >
                Let's model <span className="italic font-serif text-[#C5A059]">{PERSONAL_INFO.title}</span> concepts
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-base sm:text-lg text-[#94A3B8] max-w-xl font-sans leading-relaxed"
              >
                {PERSONAL_INFO.subTitle}. Final year B.Sc. undergraduate at the{' '}
                <span className="font-semibold text-white">{PERSONAL_INFO.institution}</span>, crafting <span className="italic font-serif text-[#C5A059]">intentional</span> digital integrations for advanced oxidation eco-remediation.
              </motion.p>
            </div>

            {/* Quick Context Chips */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-2 pt-2"
            >
              <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#16161A] border border-[#2D2D35] text-xs text-[#94A3B8]">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
              <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#16161A] border border-[#2D2D35] text-xs text-[#94A3B8]">
                <Award className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Rajarata Applied Sciences Specialist</span>
              </div>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <button
                onClick={scrollToAbout}
                className="px-8 py-4 bg-white hover:bg-[#C5A059] text-black font-semibold text-sm rounded-full flex items-center justify-center space-x-2 transition-all cursor-pointer"
              >
                <span>Explore Portfolio</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => document.getElementById('sandbox')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-[#16161A] hover:bg-[#16161A]/80 text-white font-semibold text-sm rounded-full border border-[#2D2D35] hover:border-[#C5A059] flex items-center justify-center space-x-2 transition-all cursor-pointer"
              >
                <Code className="w-4 h-4 text-[#C5A059]" />
                <span>Launch Interactive Lab</span>
              </button>
            </motion.div>
          </div>

          {/* Hero Right Visual Column */}
          <div className="lg:col-span-5 flex justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative w-72 h-72 sm:w-85 sm:h-85 md:w-96 md:h-96"
            >
              {/* Spinning Chemical Rings around headshot */}
              <div className="absolute inset-0 rounded-full border border-dashed border-[#C5A059]/20 animate-[spin_40s_linear_infinite] -m-4"></div>
              <div className="absolute inset-0 rounded-full border border-[#C5A059]/10 animate-[spin_20s_linear_infinite] -m-8"></div>
              
              {/* Micro chemical nodes */}
              <div className="absolute top-0 right-4 p-2 bg-[#16161A] text-[#C5A059] rounded-full shadow-lg border-2 border-[#2D2D35] animate-bounce" style={{ animationDuration: '4s' }}>
                <FlaskConical className="w-4 h-4" />
              </div>
              <div className="absolute bottom-8 left-0 p-2 bg-[#16161A] text-[#C5A059] rounded-full shadow-lg border-2 border-[#2D2D35] animate-bounce" style={{ animationDuration: '6s', animationDelay: '1s' }}>
                <Code className="w-4 h-4" />
              </div>

              {/* Main Avatar Card Frame */}
              <div className="w-full h-full rounded-2xl overflow-hidden p-[2px] bg-gradient-to-tr from-[#C5A059] via-[#4A5568] to-[#2D2D35] shadow-2xl">
                <div className="w-full h-full bg-[#16161A] rounded-2xl overflow-hidden relative group">
                  <img
                    src={avatarImg}
                    alt={PERSONAL_INFO.fullName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out brightness-95"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
                  
                  {/* Floating ID Tag */}
                  <div className="absolute bottom-4 left-4 right-4 bg-[#16161A]/85 backdrop-blur-md border border-white/5 rounded-xl p-3">
                    <p className="font-mono text-[10px] text-[#C5A059] font-bold uppercase tracking-wider">Research Undergrad Profile</p>
                    <p className="font-display font-medium text-white text-sm leading-tight">{PERSONAL_INFO.fullName}</p>
                    <p className="font-mono text-[9px] text-[#94A3B8]">Rajarata Univ. • Chemistry & CS</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
