import { motion } from 'motion/react';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="py-24 bg-[#070913] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-800/60 text-cyan-400 text-xs font-mono mb-4">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC BACKGROUND</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Education
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            My academic foundation and technical studies.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            whileHover={{ scale: 1.02 }}
            className="bg-slate-900/80 border border-slate-800/80 rounded-2xl p-8 sm:p-10 shadow-2xl backdrop-blur-md relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-cyan-500/10 transition-colors" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-cyan-950/80 border border-cyan-800/80 flex items-center justify-center text-cyan-400 shadow-lg">
                  <GraduationCap className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    {personalInfo.education.degree}
                  </h3>
                  <div className="text-cyan-400 font-semibold text-base mt-0.5">
                    {personalInfo.education.institution}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-cyan-300 font-mono text-xs shadow-inner shrink-0">
                <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                <span>{personalInfo.education.duration}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-slate-400 text-sm font-mono pt-4 border-t border-slate-800/80">
              <MapPin className="w-4 h-4 text-cyan-400" />
              <span>Faridabad, Haryana, India</span>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
