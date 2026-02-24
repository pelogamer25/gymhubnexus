import React from 'react';
import { motion } from 'framer-motion';

export const StatsSection: React.FC = () => {
  return (
    <section className="py-24 relative bg-dark-900 border-y border-white/5 overflow-hidden">
      {/* Background abstract shape */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-brand-900/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-16">
        
        {/* Left Content */}
        <div className="lg:w-1/2">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-bold text-4xl md:text-5xl mb-6"
          >
            Data-Driven <br/>
            <span className="text-brand-400">Transformations</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg mb-8 leading-relaxed"
          >
            Our athletes don't just train; they evolve. Using millions of data points, Nexus optimizes your path to ensure linear progression.
          </motion.p>
          
          <div className="grid grid-cols-2 gap-8">
            {[
              { label: 'Active Users', value: '50K+' },
              { label: 'Workouts Logged', value: '2.4M' },
              { label: 'PRs Broken', value: '850K' },
              { label: 'Avg Strength Inc', value: '32%' },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="border-l-2 border-brand-500/30 pl-4"
              >
                <div className="text-3xl font-display font-bold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-gray-500 uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Visual - Simulated App Interface */}
        <div className="lg:w-1/2 w-full">
          <motion.div 
            initial={{ opacity: 0, x: 50, rotateY: -10 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
            style={{ perspective: 1000 }}
          >
            {/* Main Card */}
            <div className="relative z-20 bg-gray-900 border border-white/10 rounded-2xl p-6 shadow-2xl overflow-hidden">
               {/* Header of fake UI */}
               <div className="flex justify-between items-center mb-8">
                 <div>
                   <div className="text-xs text-gray-500 uppercase">Current Session</div>
                   <div className="text-xl font-bold text-white">Upper Body Power</div>
                 </div>
                 <div className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-mono">LIVE</div>
               </div>

               {/* Graph Area */}
               <div className="h-48 flex items-end justify-between gap-2 mb-8">
                 {[40, 65, 45, 80, 55, 90, 70, 95].map((h, i) => (
                   <motion.div 
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    transition={{ duration: 1, delay: i * 0.05 }}
                    className="w-full bg-brand-500/20 rounded-t-sm relative group"
                   >
                     <div className="absolute bottom-0 w-full bg-brand-400 transition-all duration-500 group-hover:bg-white" style={{ height: '100%', opacity: 0.6 }} />
                   </motion.div>
                 ))}
               </div>

               {/* Stats Row */}
               <div className="flex justify-between items-center bg-black/40 rounded-xl p-4 backdrop-blur-sm">
                 <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                     <div className="w-3 h-3 bg-brand-400 rounded-full animate-pulse" />
                   </div>
                   <div>
                     <div className="text-white font-bold">Zone 4</div>
                     <div className="text-xs text-gray-400">165 BPM</div>
                   </div>
                 </div>
                 <div className="text-right">
                   <div className="text-2xl font-mono text-white">42:10</div>
                   <div className="text-xs text-gray-400">Duration</div>
                 </div>
               </div>
            </div>

            {/* Floating Elements behind */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 w-48 h-32 bg-gray-800/80 backdrop-blur-xl border border-white/10 rounded-xl z-10 p-4 shadow-xl"
            >
              <div className="text-xs text-gray-400 mb-2">Recovery</div>
              <div className="text-2xl font-bold text-white mb-1">94%</div>
              <div className="h-1.5 w-full bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-green-400 w-[94%]" />
              </div>
            </motion.div>

             <motion.div 
              animate={{ y: [0, 25, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-5 -left-5 w-48 h-32 bg-gray-800/80 backdrop-blur-xl border border-white/10 rounded-xl z-30 p-4 shadow-xl"
            >
              <div className="text-xs text-gray-400 mb-2">Sleep</div>
              <div className="text-2xl font-bold text-white mb-1">8h 12m</div>
              <div className="flex gap-1 mt-2">
                <div className="h-6 w-1/4 bg-blue-500/20 rounded-sm" />
                <div className="h-6 w-1/4 bg-blue-500/40 rounded-sm" />
                <div className="h-6 w-1/2 bg-blue-500/80 rounded-sm" />
              </div>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};