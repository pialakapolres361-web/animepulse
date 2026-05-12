import { Link } from 'react-router-dom';
import { Calendar, Clock, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Post } from '@/src/types';
import { formatDate } from '@/src/lib/utils';

interface PostCardProps {
  post: Post;
  index: number;
}

export default function PostCard({ post, index }: PostCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="group bg-transparent flex flex-col border-b border-white/10 pb-12 last:border-0"
    >
      <Link to={`/post/${post.id}`} className="block relative overflow-hidden aspect-[21/9] mb-8 grayscale hover:grayscale-0 transition-all duration-700 bg-anime-card">
        <img
          src={post.cover_url}
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute top-6 left-6">
          <span className="editorial-accent bg-black/80 px-4 py-1 backdrop-blur-sm">
            {post.category}
          </span>
        </div>
      </Link>

      <div className="flex flex-col flex-1">
        <div className="flex items-center space-x-4 editorial-accent opacity-40 mb-3 font-mono">
          <span>{index + 1 < 10 ? `0${index + 1}` : index + 1} / RETRIEVED</span>
          <span>{formatDate(post.created_at)}</span>
        </div>

        <Link to={`/post/${post.id}`} className="block group/title mb-4">
          <h3 className="text-3xl md:text-4xl font-display font-black leading-[0.9] tracking-tighter uppercase italic group-hover/title:text-anime-accent transition-colors">
            {post.title}
          </h3>
        </Link>
        <p className="text-anime-muted text-sm leading-relaxed max-w-2xl mb-6">
          {post.excerpt}
        </p>

        <Link
          to={`/post/${post.id}`}
          className="editorial-accent hover:text-white transition-colors flex items-center group/link"
        >
          <span>Read Full Entry</span>
          <ChevronRight className="w-3 h-3 ml-2 group-hover/link:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}
