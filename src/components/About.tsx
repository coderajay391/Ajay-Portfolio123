import { motion } from 'motion/react';
import { User, Award, GraduationCap, Briefcase, Code, MapPin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function About() {
  const stats = [
    { label: 'Experience', value: '1+ Years', icon: Briefcase, color: 'text-cyan-400', bg: 'bg-cyan-950/40 border-cyan-800/50' },
    { label: 'Role', value: 'Full Stack', icon: Code, color: 'text-purple-400', bg: 'bg-purple-950/40 border-purple-800/50' },
    { label: 'Degree', value: 'B.Tech CS', icon: GraduationCap, color: 'text-teal-400', bg: 'bg-teal-950/40 border-teal-800/50' },
    { label: 'Location', value: 'Gorakhpur, UP', icon: MapPin, color: 'text-blue-400', bg: 'bg-blue-950/40 border-blue-800/50' },
  ];

  return (
    <section id="about" className="py-24 bg-[#090c17] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-800/60 text-cyan-400 text-xs font-mono mb-4">
            <User className="w-3.5 h-3.5" />
            <span>GET TO KNOW ME</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Bio Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 bg-slate-900/60 border border-slate-800/80 rounded-2xl p-8 sm:p-10 shadow-xl backdrop-blur-md relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="w-3 h-3 rounded-full bg-cyan-400" />
              Building Digital Solutions with Passion & Precision
            </h3>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-6 font-light">
              I'm <strong className="text-white font-semibold">{personalInfo.name}</strong>, a <strong className="text-cyan-400 font-semibold">{personalInfo.occupation}</strong> based in <strong className="text-white font-semibold">{personalInfo.location}</strong>. I specialize in building modern, scalable, and responsive web applications using React.js, Node.js, Express.js, MongoDB, and other web technologies.
            </p>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8 font-light">
              With 1 year of professional experience at <strong className="text-cyan-400 font-semibold">{personalInfo.currentWork}</strong>, I enjoy transforming ideas into responsive, functional, and visually engaging digital experiences that solve real-world problems.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-950/60 border border-cyan-800/60 flex items-center justify-center text-cyan-400">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono">Education</div>
                  <div className="text-sm font-semibold text-white">B.Tech in Computer Science</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-950/60 border border-purple-800/60 flex items-center justify-center text-purple-400">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-mono">Certification</div>
                  <div className="text-sm font-semibold text-white">Frontend Development</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 grid grid-cols-2 gap-4"
          >
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  whileHover={{ scale: 1.03 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className={`p-6 rounded-2xl bg-slate-900/80 border border-slate-800/80 shadow-lg flex flex-col justify-between backdrop-blur-md relative overflow-hidden group`}
                >
                  <div className={`absolute -right-4 -bottom-4 w-24 h-24 rounded-full opacity-10 group-hover:opacity-20 transition-opacity bg-gradient-to-br from-cyan-500 to-purple-500`} />
                  
                  <div className={`w-12 h-12 rounded-xl ${stat.bg} border flex items-center justify-center ${stat.color} mb-6 shadow-sm`}>
                    <Icon className="w-6 h-6" />
                  </div>

                  <div>
                    <div className="text-2xl sm:text-3xl font-black text-white mb-1 tracking-tight">
                      {stat.value}
                    </div>
                    <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

        </div>

      </div>
    </section>
  );
}
