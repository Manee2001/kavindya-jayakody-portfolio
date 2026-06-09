/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Calendar, Circle, ArrowRight, ClipboardList, CheckCircle2, FlaskConical, Target } from 'lucide-react';
import { ROADMAP_DATA } from '../data';

export default function Roadmap() {
  return (
    <section id="roadmap" className="py-20 bg-[#0C0C0E] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-mono text-xs font-bold text-[#C5A059] uppercase tracking-widest mb-2">
            Strategic Milestones
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl font-normal text-white tracking-tight">
            Career Roadmap & Postgrad Plan
          </h3>
          <p className="text-[#94A3B8] mt-3 text-sm sm:text-base">
            Translating immediate undergraduate discoveries into a long-term academic and industrial scientific vision to treat global water systems.
          </p>
        </div>

        {/* Timeline Construction */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Connecting Line */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-0.5 bg-[#2D2D35] -translate-x-1/2 hidden sm:block"></div>

          <div className="space-y-12 relative z-10">
            {ROADMAP_DATA.map((node, idx) => {
              const isEven = idx % 2 === 0;
              const isActive = node.status === 'active';
              const isPlanned = node.status === 'planned';

              return (
                <div 
                  key={node.id} 
                  className={`flex flex-col sm:flex-row items-stretch sm:justify-between relative ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Spacer (opposite side of the card) */}
                  <div className="hidden sm:block w-[45%]" />

                  {/* Centered Timeline Icon Node */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 flex items-center justify-center z-20">
                    <div 
                      className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                        isActive 
                          ? 'bg-[#C5A059] border-[#C5A059] text-black font-bold shadow-md shadow-[#C5A059]/25 animate-pulse'
                          : isPlanned
                          ? 'bg-[#16161A] border-[#C5A059] text-[#C5A059]'
                          : 'bg-[#0A0A0C] border-[#2D2D35] text-slate-500'
                      }`}
                    >
                      {isActive ? (
                        <FlaskConical className="w-4 h-4" />
                      ) : isPlanned ? (
                        <Target className="w-4 h-4" />
                      ) : (
                        <Circle className="w-3 h-3 fill-current" />
                      )}
                    </div>
                  </div>

                  {/* Active Step Content Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.6 }}
                    className={`ml-12 sm:ml-0 w-full sm:w-[45%] bg-[#16161A] rounded-2xl p-6 border transition-all hover:scale-[1.01] ${
                      isActive 
                        ? 'border-[#C5A059] shadow-sm shadow-[#C5A059]/10' 
                        : 'border-[#2D2D35] hover:border-[#C5A059]/30'
                    }`}
                  >
                    {/* Header Details */}
                    <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3">
                      <span className={`font-mono text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full ${
                        isActive
                          ? 'bg-[#C5A059]/10 text-[#C5A059]'
                          : isPlanned
                          ? 'bg-slate-800/40 text-slate-200'
                          : 'bg-[#0C0C0E] text-slate-450'
                      }`}>
                        {node.phase}
                      </span>
                      <div className="flex items-center space-x-1 text-[11px] font-mono text-slate-400">
                        <Calendar className="w-3.5 h-3.5 text-[#C5A059]/80" />
                        <span>{node.timeline}</span>
                      </div>
                    </div>

                    <h4 className="font-display font-medium text-white text-base sm:text-lg mb-1 leading-snug">
                      {node.title}
                    </h4>
                    <span className="font-mono text-[10.5px] text-[#C5A059] font-bold block mb-4 border-b border-[#2D2D35] pb-2.5">
                      {node.institution}
                    </span>

                    {/* Bullet Milestones */}
                    <ul className="space-y-2.5 text-[#94A3B8] text-xs sm:text-sm">
                      {node.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex items-start">
                          <CheckCircle2 className={`w-3.5 h-3.5 mr-2 shrink-0 mt-0.5 ${
                            isActive ? 'text-[#C5A059]' : 'text-[#4A5568]'
                          }`} />
                          <span className="leading-snug">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Master's Degree Plan Embedded Summary */}
        <div className="bg-[#16161A] text-white rounded-2xl p-6 sm:p-8 max-w-4xl mx-auto mt-20 border border-[#2D2D35] shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 text-[#C5A059]/5 pointer-events-none transform translate-x-1/2 -translate-y-1/2">
            <FlaskConical className="w-72 h-72" />
          </div>

          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#C5A059]">M.Sc. Strategy Core</span>
            <h4 className="font-display text-2xl font-normal tracking-tight text-white">Post-Graduation Academic Plan</h4>
            <p className="text-[#94A3B8] text-xs sm:text-sm leading-relaxed">
              Upon final publication of my undergraduate trials, my immediate target is seeking a Master’s of Science degree. I plan to refine lead-dioxide catalytic composites by injecting trace doping agents (such as iron or fluorine), testing whether they lengthen catalytic lifespans under aggressive industrial effluents.
            </p>
            <div className="flex items-center space-x-2 text-xs text-[#C5A059] font-mono pt-2 font-bold uppercase tracking-wider">
              <span>EXPLORING SUSTAINABLE TECHNOLOGIES</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
