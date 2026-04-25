/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import { GalleryItem } from './types';
import { INITIAL_GALLERY } from './constants';
import { isAuthenticated } from './lib/auth';
import { galleryService } from './lib/supabaseService';

import { Toaster, toast } from 'sonner';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}

export default function App() {
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [artistImage, setArtistImage] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    
    async function loadData() {
      // Set a 5-second timeout to prevent getting stuck on loading
      const timeoutPromise = new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Timeout')), 5000)
      );

      try {
        const dataPromise = Promise.all([
          galleryService.getAll(),
          galleryService.getArtistImage()
        ]);

        const [items, image] = await Promise.race([dataPromise, timeoutPromise]) as [GalleryItem[], string];
        
        if (mounted) {
          if (items && items.length > 0) {
            setGalleryItems(items);
          } else {
            setGalleryItems(INITIAL_GALLERY);
          }
          if (image) setArtistImage(image);
        }
      } catch (error) {
        console.error('Failed to load data:', error);
        if (mounted) {
          setGalleryItems(INITIAL_GALLERY);
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    }

    loadData();
    return () => { mounted = false; };
  }, []);

  const handleAddItem = async (item: GalleryItem) => {
    const newItem = await galleryService.add(item);
    if (newItem) {
      setGalleryItems((prev) => [newItem, ...prev]);
      toast.success('Item added successfully');
    } else {
      toast.error('Failed to add item to Supabase. Check your configuration.');
      // Fallback for local experience
      setGalleryItems((prev) => [{ ...item, id: Math.random().toString() }, ...prev]);
    }
  };

  const handleDeleteItem = async (id: string) => {
    const success = await galleryService.delete(id);
    if (success) {
      setGalleryItems((prev) => prev.filter((item) => item.id !== id));
      toast.success('Item deleted successfully');
    } else {
      toast.error('Failed to delete item from Supabase.');
    }
  };

  const handleUpdateArtistImage = async (url: string) => {
    const success = await galleryService.updateArtistImage(url);
    if (success) {
      setArtistImage(url);
      toast.success('Artist image updated');
    } else {
      toast.error('Failed to update artist image in Supabase.');
      setArtistImage(url); // Still update locally
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fdfaf6]">
        <div className="animate-pulse flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-neutral-200 border-t-neutral-800 rounded-full animate-spin mb-4" />
          <p className="text-neutral-500 font-sans tracking-tight">Loading Gallery...</p>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home galleryItems={galleryItems} artistImage={artistImage} />} />
        </Route>
        
        <Route path="/login" element={<Login />} />
        
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute>
              <AdminDashboard 
                items={galleryItems} 
                onAddItem={handleAddItem} 
                onDeleteItem={handleDeleteItem} 
                artistImage={artistImage}
                onUpdateArtistImage={handleUpdateArtistImage}
              />
            </ProtectedRoute>
          } 
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toaster position="top-right" richColors />
    </BrowserRouter>
  );
}

