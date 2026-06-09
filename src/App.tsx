/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Research from './components/Research';
import DegradationSandbox from './components/DegradationSandbox';
import Roadmap from './components/Roadmap';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0C] text-[#E2E8F0] font-sans selection:bg-brand-gold selection:text-black flex flex-col antialiased">
      {/* Dynamic Navigation */}
      <Header />

      {/* Main Sections */}
      <main className="flex-1 w-full">
        {/* Intro Hero banner */}
        <Hero />

        {/* Detailed stats and skill profiles */}
        <About />

        {/* Detailed analysis of the thesis project */}
        <Research />

        {/* Dynamic simulator model demonstrating CS meets Chemistry */}
        <DegradationSandbox />

        {/* Historical/future milestone trajectory tracking */}
        <Roadmap />

        {/* Professional invitation networks/forms */}
        <Contact />
      </main>

      {/* Footer information */}
      <Footer />
    </div>
  );
}
