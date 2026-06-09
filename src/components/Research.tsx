/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Layers, Lightbulb, Compass, Award, ExternalLink, HelpCircle, FileText } from 'lucide-react';
import { INTEGRATION_STUDY } from '../data';

export default function Research() {
  const steps = [
    {
      title: 'Lead Dioxide Anode Coating',
      metric: 'B-PbO₂ Phase Catalyst',
      desc: 'Formulating robust electro-catalytic surfaces via anodic electro-deposition of Lead Nitrate solutions onto conductive titanium mesh substrates, securing pristine overpotentials.',
    },
    {
      title: 'Active Oxidation Testing',
      metric: '664nm UV-Vis Analysis',
      desc: 'Assessing dye mineralization kinetics and chromophore ring cleavage pathways. Color decolorization is closely measured using real-time spectrophotometric absorption values.',
    },
    {
      title: 'Remediation Footprint',
      metric: '98%+ Dye Mineralization',
      desc: 'Securing efficient chemical oxidation threshold targets without deploying complex, toxic chemical additives, releasing non-hazardous, biological-safe wastewater components.',
    },
  ];

  return (
    <section id="research" className="py-20 bg-[#0C0C0E] text-white relative overflow-hidden">
      {/* Background ambient accents */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C5A059]/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-slate-900/40 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="font-mono text-xs font-bold text-[#C5A059] uppercase tracking-widest block mb-2">
            Supervised Scientific Project
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-normal tracking-tight text-white mb-4">
            Electrochemical Degradation Project Detail
          </h2>
          <p className="text-[#94A3B8] text-sm sm:text-base leading-relaxed">
            Unpacking the experimental procedures of the undergraduate thesis: <strong>"Electrochemical degradation of methylene blue using PbO₂-coated electrodes."</strong> Synthesizing catalytic surfaces to achieve total contaminant degradation.
          </p>
        </div>

        {/* Case Study Core Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          
          {/* Main Context Card */}
          <div className="lg:col-span-8 bg-[#16161A] rounded-2xl p-6 sm:p-8 border border-[#2D2D35] space-y-6">
            <div>
              <span className="text-[10px] font-mono text-[#C5A059] uppercase font-bold tracking-wider">PROJECT BACKGROUND</span>
              <h3 className="font-display text-2xl font-normal text-white mt-1">
                {INTEGRATION_STUDY.title}
              </h3>
              <p className="text-[#94A3B8] text-xs sm:text-sm mt-3 leading-relaxed">
                {INTEGRATION_STUDY.context}
              </p>
            </div>

            <div className="border-t border-[#2D2D35] pt-6 space-y-4">
              <h4 className="font-display text-sm font-normal text-white flex items-center">
                <Layers className="w-4 h-4 mr-2 text-[#C5A059]" /> Anode Preparation Strategy (Lead Dioxide)
              </h4>
              <p className="text-[#E2E8F0] text-xs sm:text-sm leading-relaxed">
                {INTEGRATION_STUDY.anodeStructure.role}
              </p>
              <p className="text-[#94A3B8] text-xs sm:text-sm leading-relaxed">
                {INTEGRATION_STUDY.anodeStructure.chemistry}
              </p>
            </div>

            <div className="pt-2">
              <span className="font-mono text-[10px] text-[#4A5568]">
                Key Parameters Analyzed: Chronoamperometry, Voltammetric cycles, Spectrophotometry profiles (UV-Vis 200-800nm)
              </span>
            </div>
          </div>

          {/* Quick Statistics/Metrics Card */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-[#16161A] rounded-2xl p-6 border border-[#2D2D35]">
              <h4 className="font-mono text-[10px] text-[#C5A059] uppercase font-bold tracking-widest mb-4">
                RESEARCH HIGHLIGHTS
              </h4>
              <div className="space-y-4 font-mono text-[#94A3B8] text-xs">
                <div className="flex justify-between pb-2 border-b border-[#2D2D35]">
                  <span>Chemical Class:</span>
                  <span className="text-white">Phenothiazine Dye</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-[#2D2D35]">
                  <span>Oxidation Potential:</span>
                  <span className="text-white">High (1.9 V vs SCE)</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-[#2D2D35]">
                  <span>Anode Composition:</span>
                  <span className="text-white">Electro-deposited B-PbO₂</span>
                </div>
                <div className="flex justify-between">
                  <span>Target Pollutant:</span>
                  <span className="text-white">C₁₆H₁₈ClN₃S</span>
                </div>
              </div>
            </div>

            {/* Scientific writing and publication focus */}
            <div className="bg-[#16161A] border border-[#2D2D35] rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <span className="p-2 bg-[#0A0A0C] text-[#C5A059] rounded-xl w-fit flex items-center justify-center mb-4 border border-[#2D2D35]">
                  <FileText className="w-5 h-5 animate-pulse" />
                </span>
                <h5 className="font-display font-semibold text-white text-sm mb-1">
                  Scientific Writing Focus
                </h5>
                <p className="text-[#94A3B8] text-xs leading-relaxed">
                  Integrating quantitative laboratory findings with mathematical kinetics modeling using computer science workflows to prepare drafts suitable for high-impact chemistry journals.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Staggered Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="bg-[#16161A] rounded-xl p-6 border border-[#2D2D35] hover:border-[#C5A059]/40 hover:scale-101 transition-all"
            >
              <div className="flex justify-between items-center mb-4">
                <span className="font-mono text-xs text-[#C5A059] font-bold uppercase">{step.metric}</span>
                <span className="text-xs text-[#4A5568] font-mono">Step 0{idx + 1}</span>
              </div>
              <h4 className="font-display text-base font-bold text-white mb-2">{step.title}</h4>
              <p className="text-[#94A3B8] text-xs sm:text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
