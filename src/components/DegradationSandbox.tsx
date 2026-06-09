/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Play, RotateCcw, Info, Settings, Zap, Beaker, HelpCircle, RefreshCw } from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { SimulationConfig, SimulationResultPoint } from '../types';

export default function DegradationSandbox() {
  const [config, setConfig] = useState<SimulationConfig>({
    currentDensity: 20,
    initialConc: 25,
    solutionPH: 'acidic',
    stirrerSpeed: 300,
    runTime: 0,
  });

  const [isRunning, setIsRunning] = useState(false);
  const [activeTab, setActiveTab] = useState<'simulation' | 'theory'>('simulation');
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Constants
  const minTime = 0;
  const maxTime = 60;
  const timeStep = 5;

  // Reactively calculate curve data based on config
  const getSimulatedData = (cfg: SimulationConfig): SimulationResultPoint[] => {
    const data: SimulationResultPoint[] = [];
    const phMult = cfg.solutionPH === 'acidic' ? 1.3 : cfg.solutionPH === 'neutral' ? 1.0 : 0.65;
    
    // Kinetic rate constant: pseudo-first order degradation
    // j increases k; RPM increases mass transfer; acidic is ideal for PbO2
    const baseK = 0.0012 * cfg.currentDensity * (cfg.stirrerSpeed / 250) * phMult;
    const k = Math.max(0.012, Math.min(0.14, baseK)); // clamped for stability and realism

    for (let t = minTime; t <= maxTime; t += timeStep) {
      const c = cfg.initialConc * Math.exp(-k * t);
      const ratio = c / cfg.initialConc;
      
      // radical generation depends heavily on current density and levels off
      const radical = 22 * (cfg.currentDensity / 25) * (1 - Math.exp(-0.15 * t));
      
      // COD removal rate lags dye chromophore destruction slightly
      const codVal = 100 * (1 - Math.exp(-k * 0.78 * t));

      data.push({
        time: t,
        concentration: parseFloat(c.toFixed(2)),
        cc0Ratio: parseFloat(ratio.toFixed(3)),
        hydroxylRadical: parseFloat(radical.toFixed(1)),
        codRemovalRate: parseFloat(codVal.toFixed(1)),
      });
    }
    return data;
  };

  const simulationData = getSimulatedData(config);
  
  // Get active point values based on current runTime
  const activeIndex = config.runTime / timeStep;
  const currentPoint = simulationData[activeIndex] || simulationData[0];

  // Beaker fluid color computation ( methylene blue dye decolorization )
  const getBeakerColor = () => {
    const ratio = currentPoint.cc0Ratio;
    // We blend from deep methylene blue (rgb(29, 78, 216)) to transparent light cyan/teal
    if (ratio >= 0.9) return `rgba(43, 85, 210, 0.8)`; // solid deep blue
    if (ratio >= 0.5) {
      const p = (ratio - 0.5) / 0.4; // 0 to 1
      return `rgba(${Math.round(43 + (40 * (1-p)))}, ${Math.round(85 + (90 * (1-p)))}, 210, ${0.4 + (0.4 * p)})`;
    }
    if (ratio >= 0.1) {
      const p = (ratio - 0.1) / 0.4; // 0 to 1
      return `rgba(32, ${Math.round(112 + (50 * p))}, ${Math.round(150 + (60 * p))}, ${0.12 + (0.28 * p)})`;
    }
    return `rgba(197, 160, 89, 0.08)`; // crystal golden tint from the electrodes
  };

  // Run or Pause simulation timer
  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setConfig((prev) => {
          if (prev.runTime >= maxTime) {
            setIsRunning(false);
            if (timerRef.current) clearInterval(timerRef.current);
            return prev;
          }
          return { ...prev, runTime: prev.runTime + timeStep };
        });
      }, 400);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning]);

  const toggleRun = () => {
    if (config.runTime >= maxTime) {
      setConfig(prev => ({ ...prev, runTime: 0 }));
    }
    setIsRunning(!isRunning);
  };

  const resetSimulation = () => {
    setIsRunning(false);
    setConfig((prev) => ({ ...prev, runTime: 0 }));
  };

  const handleSliderChange = (name: keyof SimulationConfig, val: any) => {
    setConfig((prev) => ({
      ...prev,
      [name]: val,
      // Reset timer if configuration is adjusted (except when adjusting runTime directly)
      ...(name !== 'runTime' ? { runTime: 0 } : {}),
    }));
    if (name !== 'runTime') {
      setIsRunning(false);
    }
  };

  return (
    <section id="sandbox" className="py-20 bg-[#0A0A0C] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="font-mono text-xs font-bold text-[#C5A059] uppercase tracking-widest mb-2">
            Dual-Specialization Exhibition
          </h2>
          <h3 className="font-display text-3xl sm:text-4xl font-normal text-white tracking-tight">
            Methylene Blue Electrochemistry Sandbox
          </h3>
          <p className="text-[#94A3B8] mt-3 text-sm sm:text-base">
            This simulator, coded entirely in React & TypeScript, models the electrochemical dye degradation kinetics on customized PbO₂-coated anode cells described in my research paper.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-10 border-b border-[#2D2D35] max-w-sm mx-auto p-1 bg-[#16161A] rounded-full">
          <button
            onClick={() => setActiveTab('simulation')}
            className={`w-1/2 py-2 text-xs font-semibold rounded-full transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
              activeTab === 'simulation'
                ? 'bg-white text-black font-semibold'
                : 'text-[#94A3B8] hover:text-white'
            }`}
          >
            <Beaker className="w-3.5 h-3.5" />
            <span>Interactive Reactor</span>
          </button>
          <button
            onClick={() => setActiveTab('theory')}
            className={`w-1/2 py-2 text-xs font-semibold rounded-full transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
              activeTab === 'theory'
                ? 'bg-white text-black font-semibold'
                : 'text-[#94A3B8] hover:text-white'
            }`}
          >
            <Info className="w-3.5 h-3.5" />
            <span>Chemical Theory</span>
          </button>
        </div>

        {activeTab === 'theory' ? (
          /* Theory Details */
          <motion.div
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#16161A] rounded-2xl p-6 sm:p-8 border border-[#2D2D35] grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <div className="space-y-4">
              <h4 className="font-display text-lg font-normal text-white flex items-center">
                <Zap className="w-5 h-5 text-[#C5A059] mr-2" />
                Catalytic Mechanism on PbO₂-Anodes
              </h4>
              <p className="text-[#94A3B8] text-xs sm:text-sm leading-relaxed">
                Lead diocese ($PbO_2$) anodes are classified as <strong>"non-active anodes"</strong>. In electrochemical systems, this means they possess a high overpotential for oxygen evolution, thereby inhibiting water splitting kinetics. Instead, water molecules adsorbed on their crystalline active sites undergo a single-electron transfer discharge to form reactive <strong>hydroxyl radicals ($\cdot OH$)</strong>.
              </p>
              <div className="bg-[#0A0A0C] p-4 rounded-xl border border-[#2D2D35] font-mono text-xs text-[#94A3B8] space-y-2">
                <p className="font-semibold text-[#E2E8F0]">Adsorption & Electron Discharge:</p>
                <div className="border-l-2 border-[#C5A059] pl-3">
                  <p>PbO₂ + H₂O → PbO₂[·OH] + H⁺ + e⁻</p>
                </div>
                <p className="font-semibold text-[#E2E8F0]">Dye Destruction Kinetics:</p>
                <div className="border-l-2 border-[#C5A059] pl-3">
                  <p>PbO₂[·OH] + Methylene Blue → Degradation Intermediates</p>
                  <p>Degradation Intermediates + ·OH → CO₂ + H₂O + NH₄⁺ + SO₄²⁻</p>
                </div>
              </div>
            </div>

            <div className="space-y-4 flex flex-col justify-between">
              <div>
                <h4 className="font-display text-lg font-normal text-white">
                  Critical Parametric Variables
                </h4>
                <ul className="space-y-3 mt-4 text-xs sm:text-sm text-[#94A3B8]">
                  <li>
                    <strong className="text-white">Current Density ($j$):</strong> Directly governs the rate of primary hydroxyl radical production. High currents increase reaction velocity but a threshold triggers competitive oxygen gas discharge, dropping efficiency.
                  </li>
                  <li>
                    <strong className="text-white">Stirring RPM:</strong> Highly critical due to <strong>mass transport limitations</strong>. Active radicals remain pinned to the electrode surface; dye particles must be swirled vigorously to hit these active spots.
                  </li>
                  <li>
                    <strong className="text-white">pH Levels:</strong> In highly basic environments, metal-oxide structures suffer electrostatic repulsion from negative hydroxyl species, slowing degradation compared to neutral or acidic states.
                  </li>
                </ul>
              </div>

              <div className="bg-[#09090B] border border-[#2D2D35] rounded-xl p-4 text-xs text-[#94A3B8]">
                <p className="font-semibold mb-1 text-white">Environmental Relevance</p>
                Traditional water filtering traps dyes (leaving toxic residues elsewhere). Advanced oxidation on PbO₂ electrode arrays <span className="text-[#C5A059] font-medium">mineralizes</span> dyes directly on-site, restoring pure pristine water securely.
              </div>
            </div>
          </motion.div>
        ) : (
          /* Live Reactor Simulator */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Control Panel Column (Col Span 4) */}
            <div className="lg:col-span-4 bg-[#16161A] rounded-2xl p-6 border border-[#2D2D35] flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="flex items-center space-x-2 text-white pb-2 border-b border-[#2D2D35]">
                  <Settings className="w-4 h-4 text-[#C5A059]" />
                  <span className="font-display font-medium text-sm uppercase tracking-wide">Reactor Parameters</span>
                </div>

                {/* Slider 1: Current Density */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <label className="font-medium text-[#E2E8F0]">Applied Current Density</label>
                    <span className="font-mono text-[#C5A059] font-semibold">{config.currentDensity} mA/cm²</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="50"
                    step="5"
                    value={config.currentDensity}
                    onChange={(e) => handleSliderChange('currentDensity', parseInt(e.target.value))}
                    className="w-full accent-[#C5A059] cursor-pointer"
                  />
                  <p className="text-[10px] text-[#4A5568]">Controls chemical potential & hydroxyl generation rates.</p>
                </div>

                {/* Slider 2: Initial Concentration */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <label className="font-medium text-[#E2E8F0]">Dye Initial Concentration ($C_0$)</label>
                    <span className="font-mono text-[#C5A059] font-semibold">{config.initialConc} mg/L</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="50"
                    step="5"
                    value={config.initialConc}
                    onChange={(e) => handleSliderChange('initialConc', parseInt(e.target.value))}
                    className="w-full accent-[#C5A059] cursor-pointer"
                  />
                  <p className="text-[10px] text-[#4A5568]">Represents factory effluent contamination opacity levels.</p>
                </div>

                {/* Slider 3: Stirrer Speed */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <label className="font-medium text-[#E2E8F0]">Solution Stirring Speed</label>
                    <span className="font-mono text-[#C5A059] font-semibold">{config.stirrerSpeed} RPM</span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="500"
                    step="50"
                    value={config.stirrerSpeed}
                    onChange={(e) => handleSliderChange('stirrerSpeed', parseInt(e.target.value))}
                    className="w-full accent-[#C5A059] cursor-pointer"
                  />
                  <p className="text-[10px] text-[#4A5568]">Controls radical diffusion and molecular turbulence coefficients.</p>
                </div>

                {/* Input 4: pH Level */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[#E2E8F0]">Dye Solution pH State</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['acidic', 'neutral', 'basic'] as const).map((ph) => (
                      <button
                        key={ph}
                        onClick={() => handleSliderChange('solutionPH', ph)}
                        className={`py-1.5 px-2 text-xs font-semibold capitalize rounded-lg transition-all border cursor-pointer ${
                          config.solutionPH === ph
                            ? 'bg-[#C5A059] text-black border-[#C5A059] font-bold'
                            : 'bg-[#0A0A0C] text-[#94A3B8] border-[#2D2D35] hover:bg-[#16161A]'
                        }`}
                      >
                        {ph}
                      </button>
                    ))}
                  </div>
                  <p className="text-[10px] text-[#4A5568]">Influences anode electrochemical catalyst life cycles.</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-[#2D2D35] space-y-2">
                <div className="flex space-x-2">
                  <button
                    onClick={toggleRun}
                    className="flex-1 py-3 px-4 bg-white text-black font-semibold text-xs rounded-xl flex items-center justify-center space-x-2 shadow-md hover:bg-[#C5A059] transition-all cursor-pointer"
                  >
                    {isRunning ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Running ({config.runTime}m)</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>{config.runTime >= maxTime ? 'Restart Run' : 'Start Oxidation'}</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={resetSimulation}
                    className="p-3 bg-[#0A0A0C] hover:bg-[#16161A] text-[#94A3B8] rounded-xl border border-[#2D2D35] flex items-center justify-center transition-all cursor-pointer"
                    title="Reset Simulator"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Simulated Beaker Graphic Column (Col Span 3) */}
            <div className="lg:col-span-3 bg-[#16161A] rounded-2xl p-6 border border-[#2D2D35] text-white flex flex-col justify-between items-center relative overflow-hidden">
              <span className="font-mono text-[9px] text-[#C5A059] font-bold uppercase tracking-widest absolute top-4 left-4">
                Cell Visualizer
              </span>

              {/* Simulated Reactor Beaker */}
              <div className="my-auto py-4 relative flex flex-col items-center">
                {/* Electrode leads connected to beaker top */}
                <div className="w-20 h-4 bg-[#2D2D35] rounded-t-lg mb-1 flex justify-around px-2 relative z-10 border-b border-gray-950">
                  <span className="text-[7.5px] font-bold font-mono text-[#C5A059]">{isRunning ? '+' : ''}A</span>
                  <span className="text-[7.5px] font-bold font-mono text-rose-500">{isRunning ? '-' : ''}C</span>
                </div>

                <div className="relative w-44 h-48 border-4 border-[#2D2D35]/60 border-t-0 rounded-b-3xl overflow-hidden shadow-2xl bg-neutral-950 flex flex-col justify-end">
                  {/* Fluid liquid level body with wave effects */}
                  <div
                    style={{
                      height: '82%',
                      backgroundColor: getBeakerColor(),
                    }}
                    className="w-full relative transition-all duration-300 overflow-hidden"
                  >
                    {/* Simulated Stirrer rotating bar inside liquid */}
                    <div
                      style={{
                        animationDuration: `${Math.max(0.2, 2.5 - (config.stirrerSpeed / 200))}s`,
                      }}
                      className="absolute bottom-4 left-1/2 -translate-x-1/2 w-28 h-2 bg-slate-100/35 rounded-full border border-slate-500/20 animate-[spin_2s_linear_infinite]"
                    ></div>

                    {/* Electrodes submerged inside the beaker */}
                    <div className="absolute top-0 inset-x-8 flex justify-between h-4/5 pb-2 z-10 pointer-events-none">
                      {/* Anode PbO2 */}
                      <div className="w-3.5 h-full bg-[#2D2D35] rounded-b relative border-r border-[#0A0A0C]">
                        <span className="absolute bottom-1 inset-x-0 text-center font-mono text-[6.5px] font-bold text-[#C5A059]">PbO₂</span>
                        {/* Radicals particle aura when running */}
                        {isRunning && (
                          <div className="absolute inset-0 bg-[#C5A059]/25 blur-xs animate-ping"></div>
                        )}
                      </div>
                      {/* Cathode Carbon Grid */}
                      <div className="w-3.5 h-full bg-[#16161A] rounded-b border border-[#2D2D35] relative">
                        <span className="absolute bottom-1 inset-x-0 text-center font-mono text-[6.5px] font-bold text-gray-500">Carbon</span>
                      </div>
                    </div>

                    {/* Rising Hydrogen and Oxygen Gas Bubbles */}
                    {isRunning && (
                      <div className="absolute inset-x-0 bottom-4 top-0 z-0">
                        <div className="absolute bottom-0 left-1/3 w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" style={{ animationDuration: '0.8s' }}></div>
                        <div className="absolute bottom-0 left-1/4 w-1 h-1 bg-white/30 rounded-full animate-bounce" style={{ animationDuration: '1.2s', animationDelay: '0.4s' }}></div>
                        <div className="absolute bottom-1/4 left-2/3 w-1.5 h-1.5 bg-[#C5A059]/30 rounded-full animate-bounce" style={{ animationDuration: '0.9s', animationDelay: '0.2s' }}></div>
                        <div className="absolute bottom-1/3 left-3/4 w-1 h-1 bg-[#C5A059]/20 rounded-full animate-bounce" style={{ animationDuration: '1.4s', animationDelay: '0.6s' }}></div>
                      </div>
                    )}
                  </div>

                  {/* Measurement Tic Marks on Glass Beaker */}
                  <div className="absolute right-2 top-4 flex flex-col space-y-4 text-[7px] font-mono text-slate-600 text-right pr-0.5">
                    <span>— 200 ml</span>
                    <span>— 150 ml</span>
                    <span>— 100 ml</span>
                    <span>— 50 ml</span>
                  </div>
                </div>
              </div>

              {/* Status Display footer inside column */}
              <div className="w-full text-center space-y-1 z-10">
                <p className="font-mono text-[10px] text-[#94A3B8] font-semibold mb-1">Live Cell Concentration</p>
                <div className="bg-[#0A0A0C] rounded-xl p-2.5 border border-[#2D2D35] text-center flex justify-around">
                  <div>
                    <span className="text-xs font-mono text-[#94A3B8] block">Dye MB</span>
                    <span className="text-sm font-semibold text-[#C5A059] font-display">
                      {currentPoint.concentration} <span className="text-[9px] text-slate-500 font-mono">mg/L</span>
                    </span>
                  </div>
                  <div className="w-[1px] bg-[#2D2D35]"></div>
                  <div>
                    <span className="text-xs font-mono text-[#94A3B8] block">COD Rem.</span>
                    <span className="text-sm font-semibold text-[#C5A059] font-display">
                      {currentPoint.codRemovalRate} <span className="text-[9px] text-slate-500 font-mono">%</span>
                    </span>
                  </div>
                </div>
              </div>

            </div>

            {/* Real-time Graph Visualizer Column (Col Span 5) */}
            <div className="lg:col-span-5 bg-[#16161A] rounded-2xl p-6 border border-[#2D2D35] flex flex-col justify-between">
              <div className="flex justify-between items-center pb-2 border-b border-[#2D2D35] mb-4">
                <span className="font-display font-medium text-white text-sm">Reaction Kinetic Graphs</span>
                <span className="font-mono text-[10px] text-[#94A3B8]">T = {config.runTime} min / 60 min</span>
              </div>

              <div className="h-64 sm:h-72 w-full mt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={simulationData}
                    margin={{ top: 5, right: 10, left: -22, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.03)" />
                    <XAxis
                      dataKey="time"
                      stroke="#4A5568"
                      fontSize={10}
                      tickLine={false}
                      label={{ value: 'Time (minutes)', position: 'insideBottom', offset: -5, fill: '#4A5568', fontSize: 9 }}
                    />
                    <YAxis
                      stroke="#4A5568"
                      fontSize={10}
                      tickLine={false}
                      domain={[0, 'auto']}
                    />
                    <Tooltip
                      contentStyle={{ background: '#0A0A0C', border: '1px solid #2D2D35', borderRadius: '12px', fontSize: '11px', color: '#E2E8F0' }}
                      itemStyle={{ color: '#C5A059' }}
                    />
                    <Legend wrapperStyle={{ fontSize: '9px', paddingTop: '10px' }} />
                    <Line
                      name="MB Dye Conc. (mg/L)"
                      type="monotone"
                      dataKey="concentration"
                      stroke="#C5A059"
                      strokeWidth={2.5}
                      dot={({ cx, cy, payload }) => {
                        if (payload.time === config.runTime) {
                          return (
                            <circle cx={cx} cy={cy} r={6} fill="#C5A059" stroke="#ffffff" strokeWidth={2} className="animate-ping" />
                          );
                        }
                        return payload.time % 20 === 0 ? <circle cx={cx} cy={cy} r={3} fill="#C5A059" /> : null;
                      }}
                      activeDot={{ r: 7 }}
                    />
                    <Line
                      name="[·OH] Radical Index"
                      type="monotone"
                      dataKey="hydroxylRadical"
                      stroke="#4A5568"
                      strokeWidth={1.5}
                      strokeDasharray="4 4"
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Informative overlay about active state degradation mechanism */}
              <div className="bg-[#0A0A0C] p-3 rounded-xl border border-[#2D2D35] text-[10.5px] text-[#94A3B8] mt-4 leading-relaxed">
                <p>
                  <strong className="text-white">Under the Hood:</strong> Pseudo first-order oxidation kinetics model. The rate constant is dynamically calculated at <span className="font-mono text-[#C5A059] font-semibold">{(0.0012 * config.currentDensity * (config.stirrerSpeed / 250) * (config.solutionPH === 'acidic' ? 1.3 : config.solutionPH === 'neutral' ? 1.0 : 0.65)).toFixed(4)} min⁻¹</span> given current parameter choices.
                </p>
              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
}
