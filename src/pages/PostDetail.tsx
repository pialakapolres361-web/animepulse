import React from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { Calendar, User, Clock, ArrowLeft, Share2, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';
import { supabase } from '@/src/lib/supabase';
import { Post } from '@/src/types';
import { formatDate } from '@/src/lib/utils';

export default function PostDetail() {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = React.useState<Post | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    async function fetchPost() {
      try {
        const { data, error } = await supabase
          .from('posts')
          .select('*')
          .eq('id', id)
          .single();

        if (error) throw error;
        setPost(data);
      } catch (error) {
        console.error('Error fetching post:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchPost();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 space-y-8">
        <div className="h-10 w-32 bg-white/5 animate-pulse rounded-full" />
        <div className="h-96 w-full bg-white/5 animate-pulse rounded-3xl" />
        <div className="h-12 w-3/4 bg-white/5 animate-pulse rounded-xl" />
        <div className="space-y-4">
          <div className="h-4 w-full bg-white/5 animate-pulse rounded" />
          <div className="h-4 w-full bg-white/5 animate-pulse rounded" />
          <div className="h-4 w-5/6 bg-white/5 animate-pulse rounded" />
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="text-center py-40">
        <h2 className="text-2xl font-bold">Artikel tidak ditemukan</h2>
        <Link to="/" className="text-anime-accent mt-4 inline-block underline">Kembali ke Beranda</Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto px-4 py-8"
    >
      <Link to="/" className="inline-flex items-center space-x-2 text-anime-muted hover:text-white mb-8 transition-colors">
        <ArrowLeft className="w-5 h-5" />
        <span className="text-sm font-bold uppercase tracking-widest">Kembali</span>
      </Link>

      <header className="space-y-8 mb-16 pt-12">
        <span className="editorial-accent text-anime-accent">
          // ARCHIVE_ENTRY / {post.category}
        </span>
        <h1 className="text-5xl md:text-8xl font-display font-black leading-[0.85] uppercase tracking-tighter italic text-white">
          {post.title}
        </h1>
        
        <div className="flex flex-wrap items-center gap-10 editorial-accent opacity-60 pt-8 border-t border-white/10">
          <div className="flex items-center space-x-3">
            <div className="w-6 h-6 rounded-full bg-anime-accent" />
            <span className="text-white font-mono">STAFF_ADMIN</span>
          </div>
          <div className="flex items-center space-x-2">
            <span>DATE_RETRIEVED:</span>
            <span className="text-white font-mono">{new Date(post.created_at).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center space-x-2">
            <span>LENGTH:</span>
            <span className="text-white font-mono">1.2k WORDS</span>
          </div>
        </div>
      </header>

      <div className="relative aspect-[21/9] overflow-hidden grayscale border border-white/10 mb-20 bg-anime-card">
        <img src={post.cover_url} alt={post.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-anime-bg via-transparent to-transparent " />
      </div>

      <article className="prose prose-invert prose-anime max-w-none prose-headings:editorial-accent !prose-headings:text-anime-accent prose-p:text-anime-muted prose-p:text-lg prose-p:leading-relaxed prose-strong:text-white prose-blockquote:border-anime-accent prose-blockquote:italic italic">
        <div className="markdown-body space-y-10 font-sans tracking-tight">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </div>
      </article>

      <footer className="mt-24 pt-16 border-t border-white/10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 editorial-accent opacity-40">
          <div className="flex items-center space-x-12">
            <button className="flex items-center space-x-2 hover:text-white transition-colors">
              <MessageSquare className="w-4 h-4" />
              <span>Comments (12)</span>
            </button>
            <button className="flex items-center space-x-2 hover:text-white transition-colors">
              <Share2 className="w-4 h-4" />
              <span>Distribute</span>
            </button>
          </div>
          <div className="italic text-[9px]">SUPABASE_DB_INSTANCE_02.94</div>
        </div>
      </footer>
    </motion.div>
  );
}
