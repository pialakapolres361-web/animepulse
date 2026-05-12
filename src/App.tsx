/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import PostDetail from './pages/PostDetail';
import Admin from './pages/Admin';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-anime-bg selection:bg-anime-accent selection:text-white">
        <Navbar />
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/post/:id" element={<PostDetail />} />
            <Route path="/admin" element={<Admin />} />
            {/* Fallback pattern */}
            <Route path="*" element={
              <div className="flex flex-col items-center justify-center py-40">
                <h1 className="text-9xl font-display font-black anime-gradient-text italic">404</h1>
                <p className="text-anime-muted mt-4 uppercase tracking-[0.5em] font-bold">Laman Tidak Ditemukan</p>
                <a href="/" className="mt-8 px-8 py-3 bg-white text-black font-black uppercase tracking-widest text-xs rounded-full">Pulang ke Beranda</a>
              </div>
            } />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}
