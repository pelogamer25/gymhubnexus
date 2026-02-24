import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Alex Rivera",
    role: "Pro Crossfit Athlete",
    content: "The predictive algorithms are terrifyingly accurate. It knew I needed a deload week before I even felt the fatigue.",
    image: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&h=100&fit=crop"
  },
  {
    name: "Sarah Chen",
    role: "Marathon Runner",
    content: "Finally, a platform that understands the difference between 'tired' and 'overtrained'. My VO2 max is up 12% in 3 months.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop"
  },
  {
    name: "Marcus Johnson",
    role: "Hybrid Athlete",
    content: "The interface is beautiful, but the data is beastly. It's like having a team of sports scientists in my pocket.",
    image: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=100&h=100&fit=crop"
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-32 relative bg-black overflow-hidden">
       <div className="container mx-auto px-6 mb-16 relative z-10">
         <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center font-display font-bold text-3xl md:text-5xl"
         >
           Trusted by the <span className="text-brand-400">World's Elite</span>
         </motion.h2>
       </div>

       <div className="relative w-full overflow-hidden">
         <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-20" />
         <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-20" />
         
         <motion.div 
           className="flex gap-8 px-8 w-max"
           animate={{ x: ["0%", "-50%"] }}
           transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
         >
           {[...testimonials, ...testimonials, ...testimonials].map((t, i) => (
             <div key={i} className="w-[400px] bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-md hover:bg-white/10 transition-colors">
               <div className="flex gap-1 mb-4 text-brand-400">
                 {[1,2,3,4,5].map(s => <Star key={s} size={14} fill="currentColor" />)}
               </div>
               <p className="text-lg text-gray-300 mb-6 italic">"{t.content}"</p>
               <div className="flex items-center gap-4">
                 <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover border border-white/20" />
                 <div>
                   <div className="font-bold text-white">{t.name}</div>
                   <div className="text-xs text-gray-500 uppercase tracking-wide">{t.role}</div>
                 </div>
               </div>
             </div>
           ))}
         </motion.div>
       </div>
    </section>
  );
};