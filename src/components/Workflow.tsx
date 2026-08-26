import { motion } from 'motion/react';
import { Lightbulb, Layout, Code, Server, Database, ShieldCheck, Cpu, Rocket } from 'lucide-react';
import { workflowSteps } from '../data/portfolioData';

export default function Workflow() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Lightbulb': return Lightbulb;
      case 'Layout': return Layout;
      case 'Code': return Code;
      case 'Server': return Server;
      case 'Database': return Database;
      case 'ShieldCheck': return ShieldCheck;
      case 'Cpu': return Cpu;
      default: return Rocket;
    }
  };

  return (
    <section id="workflow" className="py-24 bg-[#070913] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-800/60 text-cyan-400 text-xs font-mono mb-4">
            <Rocket className="w-3.5 h-3.5" />
            <span>DEVELOPMENT LIFECYCLE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Developer Workflow
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            My step-by-step pipeline from conceptual idea to production deployment.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {workflowSteps.map((step, idx) => {
            const Icon = getIcon(step.iconName);
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-slate-900/70 border border-slate-800/80 rounded-2xl p-6 shadow-xl backdrop-blur-md flex flex-col justify-between group hover:border-cyan-500/50 transition-all relative overflow-hidden"
              >
                <div className="absolute top-3 right-3 text-xs font-mono text-slate-600 font-bold">
                  0{idx + 1}
                </div>

                <div>
                  <div className="w-12 h-12 rounded-xl bg-cyan-950/60 border border-cyan-800/60 flex items-center justify-center text-cyan-400 mb-5 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 tracking-tight">
                    {step.title}
                  </h3>

                  <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-cyan-400">
                  <span>Phase {idx + 1} of 8</span>
                  <span className="text-slate-500">Active</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
