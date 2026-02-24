import React from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      className={`glass-panel rounded-3xl p-8 relative overflow-hidden group hover:border-brand-400/30 transition-colors duration-500 ${className}`}
    >
      <div className="absolute top-0 right-0 p-20 bg-brand-500/10 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2 group-hover:bg-brand-400/20 transition-all duration-700" />
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};