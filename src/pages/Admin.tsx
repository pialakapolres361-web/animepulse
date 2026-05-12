import React from 'react';
import { Upload, Save, Trash2, Plus, Image as ImageIcon, FileText } from 'lucide-react';
import { motion } from 'motion/react';
import { supabase } from '@/src/lib/supabase';
import { Post, CATEGORIES, Category } from '@/src/types';

export default function Admin() {
  const [posts, setPosts] = React.useState<Post[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [isEditing, setIsEditing] = React.useState(false);
  const [currentPost, setCurrentPost] = React.useState<Partial<Post>>({
    title: '',
    content: '',
    excerpt: '',
    cover_url: '',
    category: 'News'
  });
  const [uploading, setUploading] = React.useState(false);

  React.useEffect(() => {
    fetchPosts();
  }, []);

  async function fetchPosts() {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPosts(data || []);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    try {
      setUploading(true);
      const file = e.target.files?.[0];
      if (!file) return;

      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `post-covers/${fileName}`;

      const { error: uploadError, data } = await supabase.storage
        .from('images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('images')
        .getPublicUrl(filePath);

      setCurrentPost({ ...currentPost, cover_url: publicUrl });
    } catch (error) {
      console.error('Error uploading file:', error);
      alert('Gagal mengunggah gambar. Pastikan bucket "images" sudah publik di Supabase.');
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      setLoading(true);
      const { id, ...postData } = currentPost;
      
      if (id) {
        const { error } = await supabase
          .from('posts')
          .update(postData)
          .eq('id', id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('posts')
          .insert([postData]);
        if (error) throw error;
      }

      setIsEditing(false);
      setCurrentPost({
        title: '',
        content: '',
        excerpt: '',
        cover_url: '',
        category: 'News'
      });
      fetchPosts();
    } catch (error) {
      console.error('Error saving post:', error);
    } finally {
      setLoading(false);
    }
  }

  async function deletePost(id: string) {
    if (!confirm('Yakin ingin menghapus artikel ini?')) return;
    try {
      setLoading(true);
      const { error } = await supabase
        .from('posts')
        .delete()
        .eq('id', id);
      if (error) throw error;
      fetchPosts();
    } catch (error) {
      console.error('Error deleting post:', error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h1 className="text-4xl font-display font-black uppercase italic anime-gradient-text">Dashboard Admin</h1>
          <p className="text-anime-muted">Kelola koleksi artikel anime kamu di sini.</p>
        </div>
        {!isEditing && (
          <button 
            onClick={() => setIsEditing(true)}
            className="flex items-center space-x-2 px-6 py-3 bg-anime-accent text-white font-bold rounded-xl hover:scale-105 transition-transform uppercase tracking-widest text-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Tulis Artikel</span>
          </button>
        )}
      </div>

      {isEditing ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-anime-card p-8 rounded-3xl border border-white/10"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-anime-muted mb-2">Judul Artikel</label>
                  <input
                    type="text"
                    required
                    value={currentPost.title}
                    onChange={(e) => setCurrentPost({ ...currentPost, title: e.target.value })}
                    className="w-full bg-anime-bg border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-anime-accent transition-colors"
                    placeholder="Judul yang menarik..."
                  />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-anime-muted mb-2">Ringkasan (Excerpt)</label>
                  <textarea
                    required
                    value={currentPost.excerpt}
                    onChange={(e) => setCurrentPost({ ...currentPost, excerpt: e.target.value })}
                    className="w-full bg-anime-bg border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-anime-accent transition-colors h-24"
                    placeholder="Ulasan singkat artikel..."
                  />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-anime-muted mb-2">Kategori</label>
                  <select
                    value={currentPost.category}
                    onChange={(e) => setCurrentPost({ ...currentPost, category: e.target.value as Category })}
                    className="w-full bg-anime-bg border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-anime-accent transition-colors"
                  >
                    {CATEGORIES.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                <label className="block text-xs font-black uppercase tracking-widest text-anime-muted mb-2">Gambar Cover</label>
                <div className="relative group aspect-video bg-anime-bg border-2 border-dashed border-white/10 rounded-2xl flex items-center justify-center overflow-hidden">
                  {currentPost.cover_url ? (
                    <>
                      <img src={currentPost.cover_url} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                        <label className="cursor-pointer p-4 bg-white/10 rounded-full hover:bg-white/20">
                          <Upload className="w-6 h-6" />
                          <input type="file" className="hidden" onChange={handleFileUpload} accept="image/*" />
                        </label>
                      </div>
                    </>
                  ) : (
                    <label className="cursor-pointer flex flex-col items-center space-y-2">
                      {uploading ? (
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-anime-accent" />
                      ) : (
                        <>
                          <ImageIcon className="w-12 h-12 text-white/20" />
                          <span className="text-sm font-bold text-anime-muted">Klik untuk upload gambar</span>
                        </>
                      )}
                      <input type="file" className="hidden" onChange={handleFileUpload} accept="image/*" />
                    </label>
                  )}
                </div>
                <input 
                  type="text" 
                  value={currentPost.cover_url}
                  onChange={(e) => setCurrentPost({ ...currentPost, cover_url: e.target.value })}
                  placeholder="Atau masukkan URL gambar..."
                  className="w-full bg-anime-bg border border-white/10 rounded-xl px-4 py-2 text-xs focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-anime-muted mb-2">Konten (Markdown)</label>
              <textarea
                required
                value={currentPost.content}
                onChange={(e) => setCurrentPost({ ...currentPost, content: e.target.value })}
                className="w-full bg-anime-bg border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-anime-accent transition-colors font-mono h-64"
                placeholder="Tulis artikel kamu di sini menggunakan format Markdown..."
              />
            </div>

            <div className="flex items-center justify-end space-x-4 pt-6 border-t border-white/5">
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-6 py-3 text-anime-muted font-bold hover:text-white uppercase tracking-widest text-xs"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={loading || uploading}
                className="flex items-center space-x-2 px-8 py-3 bg-anime-accent text-white font-black rounded-xl hover:scale-105 transition-transform uppercase tracking-widest text-xs disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                <span>Simpan Artikel</span>
              </button>
            </div>
          </form>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {loading ? (
            [1, 2, 3].map(i => <div key={i} className="h-24 bg-anime-card animate-pulse rounded-2xl" />)
          ) : posts.length > 0 ? (
            posts.map(post => (
              <div 
                key={post.id}
                className="group flex items-center justify-between p-4 bg-anime-card border border-white/5 rounded-2xl hover:border-white/20 transition-all"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-anime-bg">
                    <img src={post.cover_url} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg line-clamp-1">{post.title}</h3>
                    <div className="flex items-center space-x-3 mt-1">
                      <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 bg-anime-accent/20 text-anime-accent rounded border border-anime-accent/30">
                        {post.category}
                      </span>
                      <span className="text-[10px] text-anime-muted uppercase font-bold tracking-widest italic">{new Date(post.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={() => {
                      setCurrentPost(post);
                      setIsEditing(true);
                    }}
                    className="p-3 bg-white/5 hover:bg-anime-secondary hover:text-black rounded-xl transition-all"
                  >
                    <FileText className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => deletePost(post.id)}
                    className="p-3 bg-white/5 hover:bg-red-500 rounded-xl transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-20 bg-anime-card rounded-3xl border border-white/5 border-dashed">
              <p className="text-anime-muted uppercase font-black tracking-widest text-sm">Belum ada artikel yang dibuat</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
