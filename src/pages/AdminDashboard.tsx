import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Trash2, 
  LogOut, 
  Image as ImageIcon, 
  Upload, 
  Grid, 
  LayoutDashboard,
  CheckCircle2,
  XCircle,
  FileImage,
  Camera,
  Palette,
  User
} from 'lucide-react';
import { logout } from '../lib/auth';
import { GalleryItem, Category } from '../types';
import { toast } from 'sonner';
import { cn } from '../lib/utils';

interface AdminDashboardProps {
  items: GalleryItem[];
  onAddItem: (item: GalleryItem) => void;
  onDeleteItem: (id: string) => void;
  artistImage: string;
  onUpdateArtistImage: (url: string) => void;
}

export default function AdminDashboard({ 
  items, 
  onAddItem, 
  onDeleteItem,
  artistImage,
  onUpdateArtistImage
}: AdminDashboardProps) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'config' | 'profile'>('dashboard');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  
  // Gallery item form state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<Category>('Photography');
  const [newDescription, setNewDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Profile image form state
  const [profileImageUrl, setProfileImageUrl] = useState(artistImage);
  const [profileImagePreview, setProfileImagePreview] = useState<string | null>(artistImage);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const profileFileInputRef = useRef<HTMLInputElement>(null);

  const handleLogout = () => {
    logout();
    toast.info('Logged out successfully');
    navigate('/login');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setImageUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProfileFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImagePreview(reader.result as string);
        setProfileImageUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileImageUrl) {
      toast.error('Please provide an image URL or upload a file');
      return;
    }

    onUpdateArtistImage(profileImageUrl);
    toast.success('Artist image updated successfully');
    setShowProfileModal(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageUrl || !newTitle) {
      toast.error('Please provide a title and an image');
      return;
    }

    const newItem: GalleryItem = {
      id: Math.random().toString(36).substr(2, 9),
      title: newTitle,
      category: newCategory,
      description: newDescription,
      imageUrl: imageUrl,
      createdAt: Date.now(),
    };

    onAddItem(newItem);
    toast.success('Gallery item added successfully');
    
    // Reset form
    setNewTitle('');
    setNewDescription('');
    setImageUrl('');
    setImagePreview(null);
    setShowUploadModal(false);
  };

  return (
    <div className="min-h-screen bg-bg-warm flex">
      {/* Sidebar */}
      <aside className="w-64 bg-bg-alt border-r border-white/5 hidden md:flex flex-col">
        <div className="p-8 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-black">
              <Camera size={20} />
            </div>
            <div>
              <h2 className="font-serif font-bold text-ink italic">Atulya Jha</h2>
              <p className="text-[10px] uppercase tracking-widest text-ink-muted font-bold">Admin Panel</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-6 space-y-2">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all",
              activeTab === 'dashboard' 
                ? "bg-white text-black shadow-sm" 
                : "text-ink/60 hover:bg-white/5 hover:text-white"
            )}
          >
            <LayoutDashboard size={18} />
            Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('config')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all",
              activeTab === 'config' 
                ? "bg-white text-black shadow-sm" 
                : "text-ink/60 hover:bg-white/5 hover:text-white"
            )}
          >
            <Grid size={18} />
            Gallery Config
          </button>
          <button 
            onClick={() => setActiveTab('profile')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all",
              activeTab === 'profile' 
                ? "bg-white text-black shadow-sm" 
                : "text-ink/60 hover:bg-white/5 hover:text-white"
            )}
          >
            <User size={18} />
            Artist Profile
          </button>
        </nav>

        <div className="p-6 border-t border-white/5">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-950/30 transition-all font-bold text-xs uppercase tracking-widest"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 md:p-12 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {activeTab === 'dashboard' ? (
            <>
              <header className="sticky top-0 z-10 -mx-4 px-4 py-6 mb-12 bg-bg-warm/80 backdrop-blur-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <div>
                  <h1 className="text-4xl font-serif text-ink italic mb-2">Gallery Management</h1>
                  <p className="text-ink/60 text-sm">Control center for your portfolio assets.</p>
                </div>
                <button
                  onClick={() => setShowUploadModal(true)}
                  className="flex items-center gap-2 px-8 py-3 bg-white text-black rounded-full shadow-lg shadow-white/10 hover:scale-105 transition-all active:scale-95 font-bold text-xs uppercase tracking-widest"
                >
                  <Plus size={18} />
                  Add New Work
                </button>
              </header>

              {/* Stats Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12 text-center">
                <div className="glass-card p-6 rounded-[2rem] border-white/5">
                  <p className="text-[10px] text-ink-muted font-bold uppercase tracking-widest mb-2">Total Items</p>
                  <h4 className="text-3xl font-serif font-bold text-white italic">{items.length}</h4>
                </div>
                <div className="glass-card p-6 rounded-[2rem] border-white/5 text-center">
                  <p className="text-[10px] text-ink-muted font-bold uppercase tracking-widest mb-2">Photography</p>
                  <h4 className="text-3xl font-serif font-bold text-white italic">
                    {items.filter(i => i.category === 'Photography').length}
                  </h4>
                </div>
                <div className="glass-card p-6 rounded-[2rem] border-white/5 text-center">
                  <p className="text-[10px] text-ink-muted font-bold uppercase tracking-widest mb-2">Illustrations</p>
                  <h4 className="text-3xl font-serif font-bold text-white italic">
                    {items.filter(i => i.category === 'Illustration').length}
                  </h4>
                </div>
              </div>

              {/* Gallery Items Table/Grid */}
              <div className="glass-card rounded-[2.5rem] overflow-hidden border-white/5 shadow-2xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-white/5 border-b border-white/10">
                        <th className="px-8 py-5 text-[10px] uppercase tracking-widest font-bold text-ink-muted">Artwork</th>
                        <th className="px-8 py-5 text-[10px] uppercase tracking-widest font-bold text-ink-muted">Category</th>
                        <th className="px-8 py-5 text-[10px] uppercase tracking-widest font-bold text-ink-muted text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 font-sans">
                      {items.length === 0 ? (
                        <tr>
                          <td colSpan={4} className="px-8 py-20 text-center text-ink-muted italic">
                            No items in your gallery yet. Start by adding one!
                          </td>
                        </tr>
                      ) : (
                        items.sort((a, b) => b.createdAt - a.createdAt).map((item) => (
                          <tr key={item.id} className="hover:bg-white/5 transition-colors group">
                            <td className="px-8 py-4">
                              <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-xl overflow-hidden bg-bg-alt border border-white/10 shadow-sm">
                                  <img 
                                    src={item.imageUrl} 
                                    alt={item.title} 
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <span className="font-serif font-semibold text-ink">{item.title}</span>
                              </div>
                            </td>
                            <td className="px-8 py-4">
                              <span className={cn(
                                "px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest",
                                item.category === 'Photography' ? "bg-white/10 text-white" : "bg-white/5 text-white/70"
                              )}>
                                {item.category}
                              </span>
                            </td>
                            <td className="px-8 py-4 text-right">
                              <button
                                onClick={() => onDeleteItem(item.id)}
                                className="p-2 text-ink-muted hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
                                title="Delete artwork"
                              >
                                <Trash2 size={18} />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : activeTab === 'profile' ? (
            <>
              <header className="sticky top-0 z-10 -mx-4 px-4 py-6 mb-12 bg-bg-warm/80 backdrop-blur-md flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <div>
                  <h1 className="text-4xl font-serif text-ink italic mb-2">Artist Profile</h1>
                  <p className="text-ink-dim text-sm">Manage your personal brand and representative imagery.</p>
                </div>
                <button
                  onClick={() => setShowProfileModal(true)}
                  className="flex items-center gap-2 px-8 py-3 bg-white text-black rounded-full shadow-lg shadow-white/10 hover:scale-105 transition-all active:scale-95 font-bold text-xs uppercase tracking-widest"
                >
                  <Plus size={18} />
                  Change Artist Image
                </button>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                <div className="glass-card p-10 rounded-[2.5rem] border-white/5 shadow-2xl overflow-hidden relative group">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-bg-alt border border-white/10 shadow-inner">
                    <img 
                      src={artistImage} 
                      alt="Current Artist Profile" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="mt-8 text-center">
                    <h3 className="text-2xl font-serif text-ink italic mb-2">Atulya Jha</h3>
                    <p className="text-xs uppercase tracking-[0.2em] font-bold text-ink-muted">Photographer & Illustrator</p>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="glass-card p-8 rounded-[2rem] border-white/5 shadow-xl">
                    <h4 className="text-xs uppercase tracking-widest font-bold text-ink mb-6 flex items-center gap-2">
                       <FileImage size={14} className="text-white" />
                       Profile Image Details
                    </h4>
                    <div className="space-y-4">
                       <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                          <p className="text-[10px] uppercase font-bold text-ink-muted mb-1">Source URL</p>
                          <p className="text-xs text-ink break-all font-mono">
                            {artistImage.startsWith('data:') ? 'Custom Upload (Base64)' : artistImage}
                          </p>
                       </div>
                       <p className="text-xs text-ink-dim leading-relaxed italic">
                         "This image appears in your 'About' section. For best results, use a high-resolution portrait with a dark or cinematic vibe."
                       </p>
                    </div>
                  </div>
                  
                  <div className="glass-card p-8 rounded-[2rem] border-white/5 opacity-50 cursor-not-allowed">
                    <h4 className="text-xs uppercase tracking-widest font-bold text-ink mb-6 flex items-center gap-2">
                       <Palette size={14} className="text-white" />
                       Biography Edit
                    </h4>
                    <p className="text-xs text-ink-muted">
                      Ability to edit the "About Me" text directly from the dashboard is coming soon in the next update.
                    </p>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center text-white mb-6">
                <Grid size={40} />
              </div>
              <h1 className="text-3xl font-serif text-ink italic mb-4">Gallery Configuration</h1>
              <p className="text-ink-dim text-center max-w-md mb-8">
                Customize your public portfolio landing page settings, tab titles, and display preferences.
              </p>
              
              <div className="glass-card p-8 rounded-[2rem] w-full max-w-2xl border-white/5">
                <div className="space-y-6">
                   <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10">
                      <div>
                        <h4 className="font-bold text-xs uppercase tracking-widest text-ink">Enable Hover Effects</h4>
                        <p className="text-ink-muted text-xs">Toggle artwork hover info badges</p>
                      </div>
                      <div className="w-12 h-6 bg-white/20 rounded-full relative cursor-pointer shadow-inner">
                         <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                      </div>
                   </div>
                   <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10 opacity-50">
                      <div>
                        <h4 className="font-bold text-xs uppercase tracking-widest text-ink">Custom Tab Names</h4>
                        <p className="text-ink-muted text-xs">Rename 'Photography' and 'Illustration'</p>
                      </div>
                      <span className="text-[10px] font-bold text-white uppercase tracking-tighter">Pro Feature</span>
                   </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Upload Modal */}
      <AnimatePresence>
        {showUploadModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-text-dark/40 backdrop-blur-md"
            onClick={() => setShowUploadModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-bg-alt rounded-[2.5rem] shadow-2xl w-full max-w-xl p-10 overflow-y-auto max-h-[90vh] border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-serif text-white">New Work</h2>
                <button 
                  onClick={() => setShowUploadModal(false)}
                  className="text-ink-muted hover:text-white"
                >
                  <XCircle size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-semibold text-ink-muted ml-1">Title</label>
                  <input
                    required
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="E.g., Sunset Over Manhattan"
                    className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-white/30 focus:bg-white/10 focus:outline-none transition-all text-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-semibold text-ink-muted ml-1">Category</label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value as Category)}
                      className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-white/30 focus:bg-white/10 focus:outline-none transition-all appearance-none cursor-pointer text-white"
                    >
                      <option value="Photography" className="bg-bg-alt">Photography</option>
                      <option value="Illustration" className="bg-bg-alt">Illustration</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-semibold text-ink-muted ml-1">Source</label>
                    <div className="flex gap-2">
                       <button
                         type="button"
                         onClick={() => fileInputRef.current?.click()}
                         className="flex-1 flex items-center justify-center gap-2 px-4 py-4 rounded-2xl bg-white/10 text-white hover:bg-white/20 transition-all text-sm font-medium"
                       >
                         <Upload size={16} /> Upload
                       </button>
                    </div>
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      className="hidden" 
                      accept="image/*"
                      onChange={handleFileChange}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-semibold text-ink-muted ml-1">Image URL (Optional if uploading)</label>
                  <input
                    type="url"
                    value={imagePreview?.startsWith('data:') ? 'Local file selected' : imageUrl}
                    onChange={(e) => {
                      setImageUrl(e.target.value);
                      setImagePreview(e.target.value);
                    }}
                    placeholder="https://example.com/image.jpg"
                    disabled={imagePreview?.startsWith('data:')}
                    className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-white/30 focus:bg-white/10 focus:outline-none transition-all disabled:opacity-50 text-white"
                  />
                </div>

                {imagePreview && (
                  <div className="relative aspect-video rounded-2xl overflow-hidden bg-bg-alt border border-white/10">
                    <img src={imagePreview} className="w-full h-full object-cover" alt="Preview" referrerPolicy="no-referrer" />
                    <button
                      onClick={() => {
                        setImagePreview(null);
                        setImageUrl('');
                      }}
                      className="absolute top-2 right-2 p-1 bg-black/80 rounded-full text-red-400 shadow-sm"
                    >
                      <XCircle size={16} />
                    </button>
                  </div>
                )}

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-semibold text-ink-muted ml-1">Description</label>
                  <textarea
                    rows={3}
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                    placeholder="Short story about this work..."
                    className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-white/30 focus:bg-white/10 focus:outline-none transition-all resize-none text-white"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-white text-black rounded-2xl py-4 font-semibold hover:bg-white/90 transition-all shadow-lg hover:shadow-white/10 flex items-center justify-center gap-2 mt-4"
                >
                  <CheckCircle2 size={20} />
                  Confirm Upload
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Profile Image Modal */}
      <AnimatePresence>
        {showProfileModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-text-dark/40 backdrop-blur-md"
            onClick={() => setShowProfileModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-xl p-10 overflow-y-auto max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-serif text-text-dark">Change Artist Image</h2>
                <button 
                  onClick={() => setShowProfileModal(false)}
                  className="text-text-muted hover:text-text-dark"
                >
                  <XCircle size={24} />
                </button>
              </div>

              <form onSubmit={handleProfileSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-semibold text-ink-muted ml-1">Source Selection</label>
                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => profileFileInputRef.current?.click()}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-4 rounded-2xl bg-white/10 text-white hover:bg-white/20 transition-all text-sm font-bold uppercase tracking-widest"
                    >
                      <Upload size={16} /> Upload Photo
                    </button>
                  </div>
                  <input 
                    type="file" 
                    ref={profileFileInputRef} 
                    className="hidden" 
                    accept="image/*"
                    onChange={handleProfileFileChange}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-semibold text-ink-muted ml-1">Image URL (Optional if uploading)</label>
                  <input
                    type="url"
                    value={profileImagePreview?.startsWith('data:') ? 'Local file selected' : profileImageUrl}
                    onChange={(e) => {
                      setProfileImageUrl(e.target.value);
                      setProfileImagePreview(e.target.value);
                    }}
                    placeholder="https://example.com/portrait.jpg"
                    disabled={profileImagePreview?.startsWith('data:')}
                    className="w-full px-6 py-4 rounded-2xl bg-white/5 border border-white/10 focus:border-white/30 focus:bg-white/10 focus:outline-none transition-all disabled:opacity-50 text-white"
                  />
                </div>

                {profileImagePreview && (
                  <div className="relative aspect-[3/4] max-w-[200px] mx-auto rounded-2xl overflow-hidden bg-bg-alt border border-white/10 shadow-lg">
                    <img src={profileImagePreview} className="w-full h-full object-cover" alt="Preview" referrerPolicy="no-referrer" />
                    <button
                      type="button"
                      onClick={() => {
                        setProfileImagePreview(null);
                        setProfileImageUrl('');
                      }}
                      className="absolute top-2 right-2 p-1 bg-black/80 rounded-full text-red-400 shadow-sm"
                    >
                      <XCircle size={16} />
                    </button>
                  </div>
                )}

                <p className="text-[10px] text-ink-muted text-center italic">
                  Note: Changes are synced to your Supabase project in real-time.
                </p>

                <button
                  type="submit"
                  className="w-full bg-white text-black rounded-2xl py-4 font-bold uppercase tracking-widest hover:bg-white/90 transition-all shadow-lg hover:shadow-white/10 flex items-center justify-center gap-2 mt-4"
                >
                  <CheckCircle2 size={20} />
                  Update Profile Image
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
