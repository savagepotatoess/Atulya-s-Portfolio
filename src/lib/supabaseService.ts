import { supabase } from './supabase';
import { GalleryItem } from '../types';

export const galleryService = {
  async getAll(): Promise<GalleryItem[]> {
    const { data, error } = await supabase
      .from('gallery_items')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching gallery items:', error);
      return [];
    }

    return data.map(item => ({
      id: item.id,
      title: item.title,
      category: item.category,
      imageUrl: item.image_url,
      description: item.description,
      createdAt: new Date(item.created_at).getTime(),
    }));
  },

  async uploadImage(base64: string, name: string): Promise<string | null> {
    if (!base64.startsWith('data:')) return base64;

    try {
      const base64Data = base64.split(',')[1];
      const contentType = base64.split(';')[0].split(':')[1];
      const binary = atob(base64Data);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: contentType });

      const sanitizedName = name
        .replace(/[^a-z0-9]/gi, '') // Even stricter sanitization
        .toLowerCase()
        .slice(0, 50); // Limit length
      const extension = contentType.split('/')[1]?.split('+')[0] || 'png';
      const fileName = `${Date.now()}-${sanitizedName}.${extension}`;
      
      console.log(`Uploading to bucket 'portfolio' with path: ${fileName}`);
      
      const { data, error } = await supabase.storage
        .from('portfolio')
        .upload(fileName, blob, { 
          contentType,
          upsert: true 
        });

      if (error) {
        console.error('Supabase Storage Error:', error);
        throw error;
      }

      const { data: { publicUrl } } = supabase.storage
        .from('portfolio')
        .getPublicUrl(data.path);

      return publicUrl;
    } catch (error) {
      console.error('Upload failed:', error);
      return null;
    }
  },

  async add(item: Omit<GalleryItem, 'id' | 'createdAt'>): Promise<GalleryItem | null> {
    // Attempt to upload image if it's a base64 string
    const finalImageUrl = await this.uploadImage(item.imageUrl, item.title);
    if (!finalImageUrl) return null;

    const { data, error } = await supabase
      .from('gallery_items')
      .insert({
        title: item.title,
        category: item.category,
        image_url: finalImageUrl,
        description: item.description,
      })
      .select()
      .single();

    if (error) {
      console.error('Error adding gallery item:', error);
      return null;
    }

    return {
      id: data.id,
      title: data.title,
      category: data.category,
      imageUrl: data.image_url,
      description: data.description,
      createdAt: new Date(data.created_at).getTime(),
    };
  },

  async delete(id: string): Promise<boolean> {
    const { error } = await supabase
      .from('gallery_items')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting gallery item:', error);
      return false;
    }

    return true;
  },

  async getArtistImage(): Promise<string> {
    const { data, error } = await supabase
      .from('settings')
      .select('value')
      .eq('key', 'artist_image')
      .single();

    if (error || !data) {
      return '/atulya.png';
    }

    return data.value;
  },

  async updateArtistImage(url: string): Promise<boolean> {
    // Attempt to upload if base64
    const finalImageUrl = await this.uploadImage(url, 'artist-image');
    if (!finalImageUrl) return false;

    const { error } = await supabase
      .from('settings')
      .upsert({ key: 'artist_image', value: finalImageUrl });

    if (error) {
      console.error('Error updating artist image:', error);
      return false;
    }

    return true;
  }
};
