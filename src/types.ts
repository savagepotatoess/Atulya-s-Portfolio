export type Category = 'Photography' | 'Illustration';

export interface GalleryItem {
  id: string;
  title: string;
  category: Category;
  imageUrl: string;
  description?: string;
  createdAt: number;
}

export interface AdminUser {
  id: string;
  username: string;
}
