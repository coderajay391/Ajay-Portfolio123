import { motion } from 'motion/react';
import { Award, CheckCircle2, ShieldCheck } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Certification() {
  return (
    <section className="py-24 bg-[#090c17] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-800/60 text-cyan-400 text-xs font-mono mb-4">
            <Award className="w-3.5 h-3.5" />
            <span>CREDENTIALS & AWARDS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Certification
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Professional certification verified by industry institutions.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            whileHover={{ scale: 1.02 }}
            className="relative p-1 rounded-2xl bg-gradient-to-r from-cyan-500 via-purple-600 to-blue-600 shadow-2xl group"
          >
            <div className="bg-[#0b0f19] rounded-2xl p-8 sm:p-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-purple-600 p-0.5 shadow-lg">
                    <div className="w-full h-full bg-[#070913] rounded-[14px] flex items-center justify-center text-cyan-400">
                      <ShieldCheck className="w-7 h-7" />
                    </div>
                  </div>
                  <div>
                    <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block mb-1">
                      Verified Certificate
                    </span>
                    <h3 className="text-2xl font-bold text-white tracking-tight">
                      {personalInfo.certification.title}
                    </h3>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-950/60 border border-cyan-800/60 text-cyan-300 font-mono text-xs shadow-sm">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span>Verified Credential</span>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-slate-400 font-mono uppercase">Issued By</div>
                  <div className="text-lg font-semibold text-white mt-0.5">
                    {personalInfo.certification.issuer}
                  </div>
                </div>
                <div className="text-xs font-mono text-slate-400 bg-slate-900 px-3.5 py-2 rounded-xl border border-slate-800">
                  Recipient: <span className="text-cyan-300 font-semibold">{personalInfo.name}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
