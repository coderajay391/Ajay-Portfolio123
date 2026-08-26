import { motion } from 'motion/react';
import { Github, ExternalLink, Code2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function GithubSection() {
  return (
    <section className="py-20 bg-[#090c17] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-950/20 via-purple-950/20 to-slate-950/20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-slate-900/80 border border-slate-800/80 rounded-3xl p-8 sm:p-12 shadow-2xl backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 rounded-2xl bg-cyan-950/80 border border-cyan-800/80 flex items-center justify-center text-cyan-400 shrink-0 shadow-lg">
              <Github className="w-8 h-8" />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/60 text-cyan-400 text-xs font-mono mb-3">
                <Code2 className="w-3.5 h-3.5" />
                <span>OPEN SOURCE</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">
                Explore My Code
              </h3>
              <p className="text-slate-300 text-sm sm:text-base font-light max-w-xl">
                Check out my GitHub profile to explore my repositories, code experiments, and full-stack development work.
              </p>
            </div>
          </div>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-sm hover:from-cyan-400 hover:to-blue-500 shadow-lg shadow-cyan-500/30 transition-all transform hover:-translate-y-0.5 shrink-0"
          >
            <Github className="w-5 h-5" />
            Visit GitHub
            <ExternalLink className="w-4 h-4 ml-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
