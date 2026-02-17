import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Logic: Show header only after user has scrolled past the main visual (approx 100vh)
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      
      setIsVisible(scrollPosition > windowHeight * 0.8);
      setScrolled(scrollPosition > windowHeight + 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Removed broken Docs link
  const navItems = ['Features', 'How it Works', 'Pricing'];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.header 
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
            scrolled || mobileMenuOpen ? 'bg-black/80 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-6'
          }`}
        >
          <div className="container mx-auto px-6 flex justify-between items-center relative">
            <div className="flex items-center gap-2 z-50">
              <span className="font-mono text-xl font-bold tracking-tighter cursor-pointer select-none" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                NexBot
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase().replace(/\s/g, '-')}`} 
                  onClick={(e) => handleNavClick(e, item.toLowerCase().replace(/\s/g, '-'))}
                  className="text-sm text-gray-400 hover:text-white transition-colors relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand-purple transition-all group-hover:w-full" />
                </a>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-4">
              <button className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
                Sign In
              </button>
              <button className="relative px-6 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-brand-purple/50 transition-all overflow-hidden group">
                <span className="relative z-10 text-sm font-medium">Get Started</span>
                <div className="absolute inset-0 bg-gradient-to-r from-brand-purple/20 to-brand-pink/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden z-50">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-white p-2"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

            {/* Mobile Nav Overlay */}
            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="fixed inset-0 top-0 bg-black/95 pt-24 px-6 md:hidden flex flex-col items-center gap-8 h-screen z-40"
                >
                  {navItems.map((item) => (
                    <a 
                      key={item} 
                      href={`#${item.toLowerCase().replace(/\s/g, '-')}`} 
                      onClick={(e) => handleNavClick(e, item.toLowerCase().replace(/\s/g, '-'))}
                      className="text-2xl font-medium text-white hover:text-brand-purple transition-colors"
                    >
                      {item}
                    </a>
                  ))}
                  <div className="w-full h-px bg-white/10 my-4" />
                  <button className="text-lg font-medium text-gray-300 hover:text-white transition-colors">
                    Sign In
                  </button>
                  <button className="w-full relative px-6 py-3 rounded-full bg-brand-purple/20 border border-brand-purple/50 text-white font-medium">
                    Get Started
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.header>
      )}
    </AnimatePresence>
  );
};

export default Header;