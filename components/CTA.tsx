import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/Button';
import { ArrowRight } from 'lucide-react';

export const CTA: React.FC = () => {
  return (
    <section className="py-32 relative flex items-center justify-center overflow-hidden">
      {/* Background with huge glow */}
      <div className="absolute inset-0 bg-black" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-500/20 blur-[150px] rounded-full pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative z-10 text-center container mx-auto px-6 max-w-4xl"
      >
        <h2 className="font-display font-bold text-5xl md:text-7xl mb-8 leading-tight">
          Ready to Break Your <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-cyan-300">Physiological Limits?</span>
        </h2>
        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
          Join the 1% of athletes using AI to optimize every millisecond of their training.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Button size="lg" className="w-full sm:w-auto" icon={<ArrowRight size={20} />}>
            Start Free 14-Day Trial
          </Button>
          <Button variant="outline" size="lg" className="w-full sm:w-auto">
            View Live Demo
          </Button>
        </div>
      </motion.div>
    </section>
  );
};