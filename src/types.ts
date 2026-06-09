/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SkillItem {
  name: string;
  category: 'chemistry' | 'computing' | 'general';
  level: number; // 0-100 percentage for visual progress
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  iconName: string;
  skills: SkillItem[];
}

export interface RoadmapNode {
  id: string;
  phase: string;
  title: string;
  institution: string;
  timeline: string;
  details: string[];
  status: 'completed' | 'active' | 'planned' | 'vision';
}

export interface SimulationConfig {
  currentDensity: number; // 5 to 50 mA/cm^2
  initialConc: number; // 5 to 50 mg/L
  solutionPH: 'acidic' | 'neutral' | 'basic';
  stirrerSpeed: number; // 100 to 500 RPM
  runTime: number; // 0 to 60 minutes
}

export interface SimulationResultPoint {
  time: number; // in mins
  concentration: number; // absolute in mg/L
  cc0Ratio: number; // C / C0
  hydroxylRadical: number; // simulated concentration of .OH radicals
  codRemovalRate: number; // Chemical Oxygen Demand removal %
}
