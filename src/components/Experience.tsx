import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { experienceData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-[#090c17] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-800/60 text-cyan-400 text-xs font-mono mb-4">
            <Briefcase className="w-3.5 h-3.5" />
            <span>PROFESSIONAL JOURNEY</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Work Experience
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            My professional contributions and technical responsibilities.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Timeline center line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500 via-purple-500 to-slate-800 -translate-x-1/2 hidden md:block" />

          {experienceData.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.2 }}
              className="relative flex flex-col md:flex-row items-center mb-12"
            >
              {/* Timeline node icon */}
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 p-0.5 shadow-lg shadow-cyan-500/30 z-25 hidden md:flex items-center justify-center">
                <div className="w-full h-full bg-[#0b0f19] rounded-full flex items-center justify-center">
                  <Briefcase className="w-4 h-4 text-cyan-400" />
                </div>
              </div>

              {/* Content Card */}
              <div className="w-full md:w-1/2 md:pr-12 md:text-right">
                <div className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-6 sm:p-8 shadow-xl backdrop-blur-md hover:border-cyan-500/40 transition-all text-left">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/50 text-cyan-400 text-xs font-mono">
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-slate-400 font-mono">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                      {exp.location}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
                    {exp.role}
                  </h3>
                  <div className="text-cyan-400 font-semibold mb-4 text-sm sm:text-base flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {exp.company}
                  </div>

                  <ul className="space-y-3 mb-6 text-slate-300 text-sm font-light">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-1 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="w-full md:w-1/2 md:pl-12 hidden md:block" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
