import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Play, ArrowRight, ChevronDown } from 'lucide-react';
import { Button } from './ui/Button';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  
  const yBg = useTransform(scrollY, [0, 1000], [0, 400]);
  const yText = useTransform(scrollY, [0, 500], [0, 200]);
  const opacityText = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-screen min-h-[800px] w-full overflow-hidden flex items-center justify-center">
      {/* Background Parallax Layer */}
      <motion.div 
        style={{ y: yBg }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-black/40 z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black z-10" />
        {/* Cinematic Background Image */}
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
          alt="Athlete sprinting"
          className="w-full h-[120%] object-cover object-center opacity-80"
        />
      </motion.div>

      {/* Decorative Glows */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-brand-500/20 rounded-full blur-[128px] z-20 animate-pulse-slow" />
      <div className="absolute bottom-1/4 -right-32 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[128px] z-20 animate-pulse-slow" style={{ animationDelay: '2s' }} />

      {/* Content Layer */}
      <motion.div 
        style={{ y: yText, opacity: opacityText }}
        className="relative z-30 container mx-auto px-6 text-center max-w-5xl"
      >
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8">
            <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
            <span className="text-sm font-medium text-gray-300 tracking-wide uppercase">Nexus AI Coaching 2.0 is live</span>
          </div>

          <h1 className="font-display font-bold text-6xl md:text-8xl lg:text-9xl leading-[0.9] tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-gray-400 mb-8">
            REDEFINE <br />
            <span className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">HUMAN LIMITS</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-12 font-light leading-relaxed">
            The first AI-driven coaching platform that adapts to your physiology in real-time. 
            Precision training for the modern athlete.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <Button size="lg" icon={<ArrowRight size={20} />}>
              Start Your Journey
            </Button>
            <button className="group flex items-center gap-4 text-white hover:text-brand-400 transition-colors">
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-brand-400 group-hover:scale-110 transition-all duration-300">
                <Play size={20} fill="currentColor" className="ml-1" />
              </div>
              <span className="font-medium tracking-wide text-sm uppercase">Watch The Film</span>
            </button>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 text-gray-500"
      >
        <span className="text-xs uppercase tracking-[0.2em]">Scroll</span>
        <ChevronDown className="animate-bounce" size={20} />
      </motion.div>
    </section>
  );
};