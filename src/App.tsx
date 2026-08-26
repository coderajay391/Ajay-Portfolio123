/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import Certification from './components/Certification';
import Projects from './components/Projects';
import GithubSection from './components/GithubSection';
import Workflow from './components/Workflow';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loadingDone, setLoadingDone] = useState(false);

  return (
    <div className="min-h-screen bg-[#050507] text-white font-sans selection:bg-cyan-500 selection:text-black relative overflow-hidden">
      {/* Immersive UI ambient glow blobs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[160px] pointer-events-none" />

      <LoadingScreen onComplete={() => setLoadingDone(true)} />
      
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Certification />
        <Projects />
        <GithubSection />
        <Workflow />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
