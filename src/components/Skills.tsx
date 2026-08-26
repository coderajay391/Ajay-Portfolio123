import { motion } from 'motion/react';
import { Code2, Server, Database, Shield, Wrench, Layers } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

export default function Skills() {
  const getCategoryIcon = (title: string) => {
    switch (title) {
      case 'Frontend': return Code2;
      case 'Backend': return Server;
      case 'Database': return Database;
      case 'Authentication': return Shield;
      default: return Wrench;
    }
  };

  return (
    <section id="skills" className="py-24 bg-[#070913] relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#090c17] via-[#070913] to-[#090c17] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-800/60 text-cyan-400 text-xs font-mono mb-4">
            <Layers className="w-3.5 h-3.5" />
            <span>TECHNICAL EXPERTISE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Skills & Technologies
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Tools and technologies I use to build robust full-stack web applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, catIndex) => {
            const IconComponent = getCategoryIcon(category.title);
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 sm:p-8 shadow-xl backdrop-blur-md flex flex-col justify-between group hover:border-cyan-500/50 transition-all"
              >
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-cyan-950/60 border border-cyan-800/60 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-bold text-white tracking-tight">
                      {category.title}
                    </h3>
                  </div>

                  <div className="space-y-4">
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="p-3.5 rounded-xl bg-slate-950/50 border border-slate-800/60 hover:border-cyan-500/30 transition-colors"
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold text-white text-sm">
                            {skill.name}
                          </span>
                        </div>
                        {skill.description && (
                          <p className="text-xs text-slate-400 font-light">
                            {skill.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-500">
                  <span>Category {catIndex + 1}</span>
                  <span className="text-cyan-400">{category.skills.length} Items</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
