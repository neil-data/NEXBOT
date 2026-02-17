import React from 'react';
import { Github, Twitter, Linkedin, Disc } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <span className="font-mono text-xl font-bold">NexBot</span>
            </div>
            <p className="text-gray-500 text-sm max-w-sm">
              Empowering the next generation of builders with autonomous AI infrastructure. 
              Designed for performance, scalability, and developer experience.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-6">Platform</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-brand-purple transition-colors">Bot Studio</a></li>
              <li><a href="#" className="hover:text-brand-purple transition-colors">Marketplace</a></li>
              <li><a href="#" className="hover:text-brand-purple transition-colors">Analytics</a></li>
              <li><a href="#" className="hover:text-brand-purple transition-colors">Documentation</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-brand-purple transition-colors">About</a></li>
              <li><a href="#" className="hover:text-brand-purple transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-brand-purple transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-brand-purple transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-600">
            © 2024 NexBot Inc. All rights reserved.
          </p>
          
          <div className="flex gap-6">
            <a href="#" className="text-gray-500 hover:text-white transition-colors"><Twitter size={20} /></a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors"><Github size={20} /></a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="text-gray-500 hover:text-white transition-colors"><Disc size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;