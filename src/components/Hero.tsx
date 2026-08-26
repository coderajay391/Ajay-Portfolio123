import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Download, Github, Mail, Phone, MapPin, FileText } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import HeroScene from '../components3d/HeroScene';
import ResumeModal from './ResumeModal';

export default function Hero() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const techBadges = ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript'];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-32 pb-20 overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 text-left space-y-8"
          >
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-6">
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                <span className="text-cyan-400 text-xs font-bold uppercase tracking-wider">
                  Available for New Projects • 1 Year Experience
                </span>
              </div>

              <h1 className="text-5xl sm:text-7xl font-bold leading-[1.05] tracking-tight mb-6 text-white">
                Building Digital <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
                  Experiences
                </span>
              </h1>

              <p className="text-lg text-gray-400 max-w-xl leading-relaxed">
                {personalInfo.bio}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="px-8 py-4 bg-cyan-500 text-black font-bold rounded-xl shadow-lg shadow-cyan-500/20 hover:scale-105 transition-transform flex items-center gap-2"
              >
                View Projects
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={() => setResumeModalOpen(true)}
                className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-all flex items-center gap-2 group"
              >
                <FileText className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                Download PDF Resume
              </button>
            </div>

            {/* Stats / Quick Info */}
            <div className="grid grid-cols-3 gap-6 pt-4 border-t border-white/5">
              <div className="bg-[#101015]/80 backdrop-blur-md border border-white/10 p-4 rounded-2xl">
                <h4 className="text-2xl font-bold text-white">1+</h4>
                <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">Year Experience</p>
              </div>
              <div className="bg-[#101015]/80 backdrop-blur-md border border-white/10 p-4 rounded-2xl">
                <h4 className="text-2xl font-bold text-white">Full Stack</h4>
                <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">Core Specialty</p>
              </div>
              <div className="bg-[#101015]/80 backdrop-blur-md border border-white/10 p-4 rounded-2xl">
                <h4 className="text-2xl font-bold text-white">B.Tech</h4>
                <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">Computer Science</p>
              </div>
            </div>

            {/* Contact Info Pills */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-gray-400">
              <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                <span>{personalInfo.location}</span>
              </div>
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                <span>{personalInfo.email}</span>
              </a>
              <a
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg border border-white/10 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-cyan-400" />
                <span>{personalInfo.phone}</span>
              </a>
            </div>

          </motion.div>

          {/* Right 3D Visual & Floating Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl bg-[#101015]/90 border border-white/10 shadow-2xl overflow-hidden backdrop-blur-md">
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-20 px-2">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="text-xs font-mono text-gray-500 uppercase tracking-wider">workspace.three.js</div>
              </div>

              <HeroScene />

              {/* Floating tech badges */}
              <div className="p-4 bg-[#0a0a0f]/80 border-t border-white/10 flex flex-wrap gap-2 justify-center">
                {techBadges.map((tech, idx) => (
                  <motion.span
                    key={tech}
                    initial={{ y: 0 }}
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 3, repeat: Infinity, delay: idx * 0.4 }}
                    className="px-3 py-1 rounded-xl bg-[#1a1a25]/80 border border-white/10 text-cyan-400 text-xs font-mono shadow-sm"
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
      <ResumeModal isOpen={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
    </section>
  );
}
