/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ComponentType } from 'react';
import { motion } from 'motion/react';
import { FlaskConical, Cpu, GraduationCap, CheckCircle2, Bookmark } from 'lucide-react';
import { SKILL_CATEGORIES, PERSONAL_INFO } from '../data';

const iconMap: Record<string, ComponentType<{ className?: string }>> = {
  FlaskConical: FlaskConical,
  Cpu: Cpu,
  GraduationCap: GraduationCap,
};

export default function About() {
  const statsList = [
    { value: 'B.Sc.', label: 'Applied Sciences', desc: 'Chemistry & CS Specialization' },
    { value: 'Lead Oxide', label: 'Anode Synthetics', desc: 'Electroplating Coating Mastery' },
    { value: 'Sustainable', label: 'Remediation Goal', desc: 'Advanced Oxidation Focus' },
    { value: 'M.Sc.', label: 'Chemistry Plan', desc: 'Postgrad Analytical Focus' },
  ];

  return (
    <section id="about" className="py-20 bg-[#0A0A0C] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-mono text-xs font-bold text-[#C5A059] uppercase tracking-widest mb-2">
            Academic & Industrial Profile
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl font-normal text-white tracking-tight">
            About Me & Scientific Focus
          </h3>
          <p className="text-[#94A3B8] mt-3 text-base">
            Developing solutions at the intersection of environmental electrochemistry and physical computation. Undergraduate background at <span className="text-white font-semibold">{PERSONAL_INFO.institution}</span>.
          </p>
        </div>

        {/* Info Grid: Profile Summary & Academic Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-stretch">
          
          <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <h4 className="font-display text-xl font-normal text-white">
                Bridging Two Dynamic Frontiers
              </h4>
              <p className="text-[#94A3B8] leading-relaxed text-sm">
                As an Applied Sciences undergraduate, my coursework and laboratory endeavors cover both molecular interactions and programmatic complexity. I believe the future of environmental protection relies heavily on computational modeling supporting physical chemistry innovations.
              </p>
              <p className="text-[#94A3B8] leading-relaxed text-sm">
                Electrochemistry offers incredibly neat, safe, and highly efficient mechanisms to destroy toxic dye components in municipal water loops, without introducing secondary chemical waste. My undergraduate research specializes in synthesizing durable <strong>lead-dioxide (PbO₂) anodes</strong> to unlock extremely high catalytic current thresholds.
              </p>
            </div>

            {/* Quick Academic Objectives */}
            <div className="bg-[#16161A] rounded-xl border border-[#2D2D35] p-5 mt-4">
              <span className="font-mono text-[10px] uppercase font-bold text-[#C5A059] tracking-wider flex items-center mb-3">
                <Bookmark className="w-3.5 h-3.5 mr-1" /> Core Goals & Visions
              </span>
              <ul className="space-y-2 text-xs text-[#94A3B8]">
                <li className="flex items-start">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059] mr-2 mt-0.5 shrink-0" />
                  <span>Synthesize robust, long-lived and high overpotential metal-oxide thin film catalysts ($PbO_2$).</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059] mr-2 mt-0.5 shrink-0" />
                  <span>Design low-footprint, solar-powered wastewater treatment reactors for dye factory runoff.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059] mr-2 mt-0.5 shrink-0" />
                  <span>Map catalytic pathway reactions using computational neural nets and chemical datasets.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Academic Stats Bento Cards */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            {statsList.map((stat, idx) => (
              <div 
                key={idx} 
                className="bg-[#16161A] border border-[#2D2D35] rounded-xl p-5 hover:border-[#C5A059] hover:-translate-y-0.5 transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-2xl font-bold text-[#C5A059] block mb-1">{stat.value}</span>
                  <span className="font-display font-medium text-white text-sm block leading-snug">{stat.label}</span>
                </div>
                <span className="font-mono text-[10px] text-[#4A5568] mt-4 block border-t border-[#2D2D35] pt-2">{stat.desc}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Skill Cards Row */}
        <div>
          <h4 className="font-display text-xl font-normal text-white mb-8 flex items-center">
            <span className="w-1.5 h-6 bg-[#C5A059] rounded-full mr-3"></span>
            Specialized Skill Categories & Competence Levels
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SKILL_CATEGORIES.map((cat, idx) => {
              const IconComp = iconMap[cat.iconName] || FlaskConical;
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-[#16161A] border border-[#2D2D35] rounded-2xl p-6 hover:border-[#2D2D35] hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Header */}
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="p-2.5 bg-[#0C0C0E] text-[#C5A059] rounded-xl border border-[#2D2D35]">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <h5 className="font-display text-sm font-bold text-white leading-tight">
                        {cat.title}
                      </h5>
                    </div>

                    <p className="text-[#94A3B8] text-xs mb-6 leading-relaxed">
                      {cat.description}
                    </p>

                    {/* Progress Bars */}
                    <div className="space-y-4">
                      {cat.skills.map((skill, sIdx) => (
                        <div key={sIdx} className="space-y-1">
                          <div className="flex justify-between items-center text-xs">
                            <span className="font-medium text-[#E2E8F0]">{skill.name}</span>
                            <span className="font-mono text-[#94A3B8] text-[10px]">{skill.level}%</span>
                          </div>
                          <div className="w-full h-1.5 bg-[#0A0A0C] rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, ease: 'easeOut', delay: sIdx * 0.05 }}
                              className="h-full bg-[#C5A059] rounded-full"
                            ></motion.div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="border-t border-[#2D2D35] mt-6 pt-4 text-center">
                    <span className="text-[10px] font-mono text-[#C5A059] uppercase font-semibold">Verified via hands-on lab trials</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
