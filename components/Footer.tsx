import React from 'react';
import { Twitter, Instagram, Linkedin, Github } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-full bg-brand-400 flex items-center justify-center">
                <span className="font-display font-bold text-black text-lg">N</span>
              </div>
              <span className="font-display font-bold text-xl tracking-wide text-white">NEXUS</span>
            </div>
            <p className="text-gray-500 max-w-xs text-sm">
              Pushing the boundaries of human performance through artificial intelligence and physiological data.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-24">
            {[
              { title: "Platform", links: ["Features", "Pricing", "Integrations", "API"] },
              { title: "Company", links: ["About", "Careers", "Blog", "Press"] },
              { title: "Legal", links: ["Privacy", "Terms", "Security"] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="font-bold text-white mb-4">{col.title}</h4>
                <ul className="space-y-3">
                  {col.links.map(link => (
                    <li key={link}>
                      <a href="#" className="text-sm text-gray-500 hover:text-brand-400 transition-colors">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5">
          <div className="text-xs text-gray-600 mb-4 md:mb-0">
            © 2024 Nexus Performance Inc. All rights reserved.
          </div>
          <div className="flex gap-6">
            <Twitter className="text-gray-500 hover:text-white cursor-pointer transition-colors" size={20} />
            <Instagram className="text-gray-500 hover:text-white cursor-pointer transition-colors" size={20} />
            <Linkedin className="text-gray-500 hover:text-white cursor-pointer transition-colors" size={20} />
            <Github className="text-gray-500 hover:text-white cursor-pointer transition-colors" size={20} />
          </div>
        </div>
      </div>
    </footer>
  );
};