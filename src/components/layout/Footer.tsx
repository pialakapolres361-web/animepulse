import { Zap, Github, Twitter, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <>
      <footer className="bg-[#0a0a0a] border-t border-white/10 py-16 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <Link to="/" className="flex items-center space-x-2 mb-8">
                <span className="text-3xl font-display font-black text-white uppercase italic">
                  ANIME<span className="text-anime-accent">PULSE.</span>
                </span>
              </Link>
              <p className="text-anime-muted max-w-md text-xs tracking-wider border-l-2 border-anime-accent pl-6 py-1">
                Exploration of how modern cyberpunk narratives and intimate character studies 
                are shifting the landscape of Japanese animation today.
              </p>
            </div>

            <div>
              <h4 className="editorial-accent mb-6 border-b border-white/5 pb-2">Navigation</h4>
              <ul className="space-y-3 text-[10px] font-bold uppercase tracking-[0.2em] text-anime-muted">
                <li><Link to="/" className="hover:text-anime-accent transition-colors">Archive</Link></li>
                <li><Link to="/categories" className="hover:text-anime-accent transition-colors">Series Lists</Link></li>
                <li><Link to="/trending" className="hover:text-anime-accent transition-colors">Studio Dives</Link></li>
                <li><Link to="/about" className="hover:text-anime-accent transition-colors">About Journal</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="editorial-accent mb-6 border-b border-white/5 pb-2">Connection</h4>
              <div className="flex space-x-4">
                <a href="#" className="p-3 border border-white/10 hover:border-anime-accent text-white transition-all">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="#" className="p-3 border border-white/10 hover:border-anime-accent text-white transition-all">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="#" className="p-3 border border-white/10 hover:border-anime-accent text-white transition-all">
                  <Github className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
          
          <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[9px] font-mono uppercase tracking-widest text-white/30">
            <p>© {new Date().getFullYear()} ANIMEPULSE JOURNAL. ALL RIGHTS RESERVED.</p>
            <div className="flex space-x-8 mt-4 md:mt-0">
              <a href="#" className="hover:text-anime-accent transition-colors">Supabase Cluster Status: Active</a>
              <a href="#" className="hover:text-anime-accent transition-colors">API v2.4.0</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Editorial Decorative Rail */}
      <div className="bg-anime-accent h-10 flex items-center overflow-hidden border-t border-black/20">
        <div className="flex gap-16 whitespace-nowrap text-black font-black text-[10px] uppercase tracking-[0.4em] animate-pulse-slow px-12">
          <span>Realtime Database Connected</span>
          <span>Postgres Instance: Active</span>
          <span>CDN Edge Caching: Enabled</span>
          <span>Secure Image Hosting: Supabase Storage</span>
          <span>Realtime Database Connected</span>
          <span>Postgres Instance: Active</span>
          <span>CDN Edge Caching: Enabled</span>
          <span>Secure Image Hosting: Supabase Storage</span>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}} />
    </>
  );
}
