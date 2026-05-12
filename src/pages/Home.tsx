import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { TrendingUp, Sparkles, Filter } from 'lucide-react';
import { supabase } from '@/src/lib/supabase';
import { Post, CATEGORIES } from '@/src/types';
import PostCard from '@/src/components/blog/PostCard';
import { cn } from '@/src/lib/utils';

export default function Home() {
  const [posts, setPosts] = React.useState<Post[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [selectedCategory, setSelectedCategory] = React.useState<string>('Semua');

  React.useEffect(() => {
    async function fetchPosts() {
      try {
        setLoading(true);
        let query = supabase
          .from('posts')
          .select('*')
          .order('created_at', { ascending: false });

        if (selectedCategory !== 'Semua') {
          query = query.eq('category', selectedCategory);
        }

        const { data, error } = await query;

        if (error) throw error;
        setPosts(data || []);
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, [selectedCategory]);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex flex-col justify-end editorial-grid border-b border-white/10">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-t from-anime-bg via-anime-bg/20 to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1541562232579-512a21360020?q=80&w=2000" 
            className="w-full h-full object-cover opacity-40 grayscale"
            alt="Hero Background"
          />
        </div>

        <div className="relative z-20 px-12 pb-24 md:px-20 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="editorial-accent">
              // FEATURED_ENTRY_001
            </div>
            <h1 className="text-7xl md:text-[10rem] font-display font-black leading-[0.8] tracking-tighter uppercase italic text-white drop-shadow-2xl">
              THE NEON<br/><span className="text-anime-accent">CATHARSIS.</span>
            </h1>
            <div className="flex flex-col md:flex-row md:items-end gap-12">
              <p className="text-anime-muted text-xl leading-snug max-w-xl italic border-l-2 border-white/20 pl-8">
                An exploration of how modern cyberpunk narratives in Japanese animation are shifting from dystopian warnings to intimate character studies.
              </p>
              <div className="flex items-center space-x-6 min-w-fit">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-anime-accent to-orange-400 p-0.5">
                  <div className="w-full h-full rounded-full bg-anime-bg" />
                </div>
                <div>
                  <p className="editorial-accent mb-0.5">Editor-in-Chief</p>
                  <p className="text-white font-bold uppercase tracking-widest text-[10px]">Kenta Sato</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
          
          {/* Feed */}
          <div className="md:col-span-8 space-y-16">
            <div className="flex items-center justify-between mb-12 border-b border-white/10 pb-6">
              <h2 className="editorial-accent !text-xl">Latest Archive</h2>
              <div className="flex items-center space-x-8">
                {CATEGORIES.slice(0, 3).map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={cn(
                      "editorial-accent cursor-pointer hover:text-white transition-colors",
                      selectedCategory === cat ? "text-white" : "text-white/30"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {loading ? (
              <div className="space-y-12">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-64 bg-white/5 animate-pulse" />
                ))}
              </div>
            ) : posts.length > 0 ? (
              <div className="space-y-12">
                {posts.map((post, index) => (
                  <PostCard key={post.id} post={post} index={index} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 border border-white/10 border-dashed">
                <span className="editorial-accent">No entries found in storage</span>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="md:col-span-4 space-y-16">
            <div className="bg-[#0a0a0a] p-8 space-y-12 sticky top-32 border border-white/5">
              <h3 className="editorial-accent !text-anime-accent">Supabase Feed</h3>
              
              <div className="space-y-10">
                {posts.slice(0, 3).map((p, i) => (
                  <Link key={p.id} to={`/post/${p.id}`} className="group block">
                    <span className="editorial-accent !text-[8px] opacity-40">0{i+1} / RETRIEVED</span>
                    <h4 className="text-lg font-bold leading-tight group-hover:text-anime-accent transition-colors mt-2 uppercase tracking-tight italic">
                      {p.title}
                    </h4>
                    <p className="text-[10px] font-mono text-anime-muted mt-3 underline underline-offset-4 decoration-white/10 truncate">
                      BUCKET/media/asset_{i}.webp
                    </p>
                  </Link>
                ))}
              </div>

              <div className="pt-8 border-t border-white/10">
                <div className="flex justify-between items-center mb-4">
                  <span className="editorial-accent !text-[9px] opacity-40">Storage Usage</span>
                  <span className="editorial-accent !text-[9px] text-anime-accent">0.82 GB / 5 GB</span>
                </div>
                <div className="w-full h-[3px] bg-white/5 rounded-full overflow-hidden">
                  <div className="w-[16%] h-full bg-anime-accent" />
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
