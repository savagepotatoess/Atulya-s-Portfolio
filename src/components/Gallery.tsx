import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { GalleryItem, Category } from '../types';
import { cn } from '../lib/utils';
import { ExternalLink, Maximize2 } from 'lucide-react';

interface GalleryProps {
  items: GalleryItem[];
}

export default function Gallery({ items }: GalleryProps) {
  const [activeTab, setActiveTab] = useState<Category | 'All'>('Photography');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const filteredItems = items.filter(item => 
    activeTab === 'All' ? true : item.category === activeTab
  );

  const tabs: (Category | 'All')[] = ['Photography', 'Illustration'];

  return (
    <section id="gallery" className="py-24 bg-bg-alt">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-ink mb-4">Selected Works</h2>
          <div className="flex justify-center gap-4">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 border",
                  "hover:scale-105 active:scale-95 hover:shadow-lg hover:shadow-white/5",
                  activeTab === tab 
                    ? "bg-white text-black border-white shadow-sm" 
                    : "bg-transparent text-ink/60 border-glass-border hover:border-white/40"
                )}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-bg-warm border border-glass-border cursor-pointer shadow-sm"
                onClick={() => setSelectedImage(item)}
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Overlay with Badge effect from design */}
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded border border-white/30 text-white text-[10px] font-bold uppercase tracking-widest">
                    {item.title}, {item.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-text-dark/95 p-6 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full max-h-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white/70 hover:text-white transition-colors"
              >
                Close (ESC)
              </button>
              
              <img
                src={selectedImage.imageUrl}
                alt={selectedImage.title}
                referrerPolicy="no-referrer"
                className="w-full h-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
              />
              
              <div className="mt-8 text-center text-white">
                <h3 className="text-3xl font-serif mb-2">{selectedImage.title}</h3>
                <p className="text-white/60 max-w-xl mx-auto">{selectedImage.description}</p>
                <div className="mt-4 inline-block px-4 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs uppercase tracking-widest">
                  {selectedImage.category}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
