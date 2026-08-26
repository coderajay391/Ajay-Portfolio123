import { motion } from 'motion/react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.8, delay: 2.2 }}
      onAnimationComplete={onComplete}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070913] text-white overflow-hidden pointer-events-none"
    >
      {/* Background glow */}
      <div className="absolute w-96 h-96 rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute w-96 h-96 rounded-full bg-purple-500/10 blur-[120px] pointer-events-none translate-x-32" />

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center relative z-10 px-4"
      >
        <div className="inline-block px-3 py-1 mb-4 text-xs font-mono tracking-widest text-cyan-400 uppercase bg-cyan-950/50 border border-cyan-800/50 rounded-full">
          INITIALIZING PORTFOLIO
        </div>
        <h1 className="text-4xl md:text-6xl font-black tracking-tight bg-gradient-to-r from-cyan-400 via-teal-200 to-purple-500 bg-clip-text text-transparent mb-3">
          AJAY KUMAR
        </h1>
        <p className="text-lg md:text-xl font-mono text-slate-400 tracking-wider">
          FULL STACK DEVELOPER
        </p>

        <div className="w-48 h-1 bg-slate-800 rounded-full mx-auto mt-8 overflow-hidden relative">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
