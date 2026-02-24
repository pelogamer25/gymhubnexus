import React from 'react';
import { GlassCard } from './ui/GlassCard';
import { Activity, Brain, Zap, Target, BarChart2, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: <Brain className="text-brand-400" size={32} />,
    title: "Neural Adaptation",
    description: "Our AI analyzes your fatigue levels daily to adjust sets, reps, and intensity in real-time."
  },
  {
    icon: <Activity className="text-cyan-400" size={32} />,
    title: "Biometric Sync",
    description: "Seamlessly integrates with Apple Health, Whoop, and Oura for a holistic view of recovery."
  },
  {
    icon: <Target className="text-purple-400" size={32} />,
    title: "Precision Nutrition",
    description: "Dynamic macro adjustments based on your daily caloric expenditure and training load."
  },
  {
    icon: <BarChart2 className="text-orange-400" size={32} />,
    title: "Predictive Analytics",
    description: "Visualize your future progress. Know exactly when you'll hit your PRs before you lift."
  },
  {
    icon: <Zap className="text-yellow-400" size={32} />,
    title: "Velocity Tracking",
    description: "Measure bar speed through your camera to auto-regulate training intensity."
  },
  {
    icon: <Users className="text-pink-400" size={32} />,
    title: "Elite Community",
    description: "Compete on global leaderboards and join squads with similar performance goals."
  }
];

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-32 relative overflow-hidden bg-black">
      {/* Background Noise Texture */}
      <div className="absolute inset-0 opacity-20 bg-noise pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-20 max-w-3xl">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-brand-400 font-mono text-sm uppercase tracking-wider mb-4 block"
          >
            System Features
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-4xl md:text-6xl text-white mb-6"
          >
            Engineered for <br/> <span className="text-gray-500">Peak Performance.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-400"
          >
            A complete ecosystem designed to remove the guesswork from your training.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <GlassCard key={index} delay={index * 0.1}>
              <div className="mb-6 w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                {feature.icon}
              </div>
              <h3 className="font-display font-bold text-xl text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                {feature.description}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
};