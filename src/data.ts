/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SkillCategory, RoadmapNode } from './types';

export const PERSONAL_INFO = {
  fullName: 'Kavindya Jayakody',
  title: 'Chemist of the Future',
  subTitle: 'Bridging Experimental Electrochemistry and Computational Computing',
  email: 'kavidyajayakodi68@gmail.com',
  location: 'Anuradhapura, Sri Lanka',
  currentRole: 'B.Sc. Applied Sciences Undergraduate',
  institution: 'Rajarata University of Sri Lanka',
  specialization: 'Chemistry & Computer Science',
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'chemistry',
    title: 'Experimental & Environmental Chemistry',
    description: 'Specializing in advanced electrochemical systems, wastewater treatment catalysts, and laboratory analysis.',
    iconName: 'FlaskConical',
    skills: [
      { name: 'Electrokinetic Oxidation', category: 'chemistry', level: 90 },
      { name: 'Lead Dioxide (PbO₂) Coating', category: 'chemistry', level: 85 },
      { name: 'UV-Vis Spectrophotometry', category: 'chemistry', level: 80 },
      { name: 'Chemical Kinetics & Mechanism', category: 'chemistry', level: 85 },
      { name: 'Chemical Oxygen Demand (COD)', category: 'chemistry', level: 78 },
      { name: 'Wastewater Treatment Systems', category: 'chemistry', level: 80 },
    ],
  },
  {
    id: 'computing',
    title: 'Computational Science & Technology',
    description: 'Combining computer science frameworks with chemical modeling to simulate and analyze physical reaction systems.',
    iconName: 'Cpu',
    skills: [
      { name: 'Data Visualization (Python/JS)', category: 'computing', level: 88 },
      { name: 'Computational Physics & Chemistry', category: 'computing', level: 75 },
      { name: 'Algorithm Optimization', category: 'computing', level: 80 },
      { name: 'React & TypeScript Development', category: 'computing', level: 82 },
      { name: 'Database Architecture (SQL)', category: 'computing', level: 70 },
      { name: 'Statistical Data Modeling', category: 'computing', level: 85 },
    ],
  },
  {
    id: 'professional',
    title: 'Research & Scholarly Competencies',
    description: 'Academic skills built on rigorous laboratory investigation, strict safety practices, and peer review methodologies.',
    iconName: 'GraduationCap',
    skills: [
      { name: 'Scientific Paper Writing', category: 'general', level: 92 },
      { name: 'Experimental Design (DoE)', category: 'general', level: 85 },
      { name: 'Academic Literature Synthesis', category: 'general', level: 88 },
      { name: 'Laboratory Safety Management', category: 'general', level: 95 },
      { name: 'Research Presentation', category: 'general', level: 86 },
    ],
  },
];

export const ROADMAP_DATA: RoadmapNode[] = [
  {
    id: 'bsc',
    phase: 'Phase 1',
    title: 'B.Sc. Applied Sciences (Undergraduate)',
    institution: 'Rajarata University of Sri Lanka',
    timeline: 'In Progress (Final Year)',
    status: 'active',
    details: [
      'Dual-majoring in Chemistry and Computer Science to synthesize digital-enabled laboratory workflows.',
      'Supervised Research Project: Electrochemical degradation of organic micro-pollutants using lead dioxide (PbO₂) electrodes.',
      'Formulating rigorous expertise in UV-vis spectroscopy, kinetics data processing, and physical chemistry methodologies.',
    ],
  },
  {
    id: 'msc',
    phase: 'Phase 2',
    title: 'Master of Science (M.Sc.) in Chemistry',
    institution: 'Postgraduate Institute of Science (Planned)',
    timeline: 'Upcoming Milestone',
    status: 'planned',
    details: [
      'Acquiring advanced research methodologies, analytical instrumentation mastery, and molecular thermodynamics.',
      'Specializing in Environmental Chemistry & electro-catalytic kinetics to target sustainable waste remediation.',
      'Integrating machine learning simulations to forecast active site formation on modified PbO₂ crystalline lattices.',
    ],
  },
  {
    id: 'publications',
    phase: 'Phase 3',
    title: 'Peer-Reviewed Research Publications',
    institution: 'International Journals of Electrochemistry & Environment',
    timeline: 'Mid-term Target',
    status: 'vision',
    details: [
      'Publishing clinical findings from Methylene Blue color-removal trials via electrochemical advanced oxidation processes (EAOPs).',
      'Expanding literature database on metal-oxide anode life cycles, oxygen evolution overpotential, and electron transfer dynamics.',
      'Enhancing visibility of Sri Lankan clean water and eco-remediation research on international science archives.',
    ],
  },
  {
    id: 'phd',
    phase: 'Phase 4',
    title: 'Doctor of Philosophy (Ph.D.) in Advanced Chemistry',
    institution: 'Leading Global Research University',
    timeline: 'Long-term Target',
    status: 'vision',
    details: [
      'Completing deep doctoral specialization in industrial-scale electro-coagulation and photocatalytic hygiene.',
      'Developing AI-driven real-time feedback loops that self-tune voltages to conserve utility footprints during pollutant degradation.',
    ],
  },
  {
    id: 'scientist',
    phase: 'Phase 5',
    title: 'Professional Research Scientist',
    institution: 'Global Advanced Environmental Labs / Academia',
    timeline: 'Ultimate Horizon',
    status: 'vision',
    details: [
      'Leading large academic initiatives to develop non-toxic, highly rugged, long-lasting anode compositions.',
      'Translating research insights into tangible, low-cost municipal clean water treatment reactors for water-stressed regions.',
      'Enabling cross-border collaborations between global universities and South Asian environmental policymakers.',
    ],
  },
];

export const INTEGRATION_STUDY = {
  title: 'Electrochemical Degradation of Organic Contaminants',
  subtitle: 'A Case Study on Methylene Blue using Lead Dioxide Anodes',
  context: 'Industrial effluents from textile manufacturing release complex organic dyes into waterways, which are highly resistant to biological degradation. Electro-catalytic remediation is a groundbreaking paradigm of the Future of Green Chemistry.',
  anodeStructure: {
    material: 'Lead Dioxide (PbO₂) Coated Electrodes',
    role: 'Provides an excellent catalytic surface with a high oxygen evolution potential. This high potential suppresses water electrolysis (the competitive side reaction that wastes energy) and maximizes the generation of hydroxyl radicals (·OH).',
    chemistry: '·OH, formed directly on the electrode surface via solvent water discharge, is an incredibly aggressive, non-selective chemical oxidant. It is capable of stripping hydrogen ions and breaking the refractory chromophore rings of methylene blue, eventually mineralizing the dye entirely into harmless CO₂ and H₂O molecules.',
  },
};
