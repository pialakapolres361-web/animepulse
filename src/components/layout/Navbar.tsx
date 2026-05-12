import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Zap, Search, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Kategori', path: '/categories' },
    { name: 'Trending', path: '/trending' },
    { name: 'Tentang', path: '/about' },
  ];

  return (
    <nav className="sticky top-0 z-50 glass-morphism">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center space-x-3 group">
            <span className="text-2xl font-display font-black tracking-tighter text-white uppercase italic">
              ANIME<span className="text-anime-accent">PULSE.</span>
            </span>
            <span className="hidden sm:block bg-white/10 text-[9px] px-2 py-0.5 rounded uppercase tracking-widest text-anime-muted">
              Editorial v2.0
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-[10px] font-bold uppercase tracking-[0.3em] transition-colors hover:text-anime-accent",
                  location.pathname === link.path ? "text-anime-accent" : "text-white/60"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <button className="p-2 text-white/40 hover:text-white transition-colors">
              <Search className="w-4 h-4" />
            </button>
            <Link to="/admin" className="px-6 py-2 border border-white/30 text-[10px] uppercase font-bold tracking-widest hover:bg-white hover:text-black transition-all">
              Write Article
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-anime-muted hover:text-white"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-anime-card border-b border-white/5 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2 text-center">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "block px-3 py-4 text-base font-medium rounded-xl",
                    location.pathname === link.path 
                      ? "bg-anime-accent/10 text-anime-accent" 
                      : "text-anime-muted hover:bg-white/5 hover:text-white"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 flex flex-col space-y-2">
                <Link 
                  to="/admin" 
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-3 bg-anime-accent text-white rounded-xl font-bold uppercase tracking-widest text-xs"
                >
                  Masuk ke Dashboard
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
