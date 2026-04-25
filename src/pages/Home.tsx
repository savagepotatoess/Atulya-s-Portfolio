import Hero from '../components/Hero';
import Gallery from '../components/Gallery';
import About from '../components/About';
import Contact from '../components/Contact';
import { GalleryItem } from '../types';

interface HomeProps {
  galleryItems: GalleryItem[];
  artistImage: string;
}

export default function Home({ galleryItems, artistImage }: HomeProps) {
  return (
    <main>
      <Hero />
      <Gallery items={galleryItems} />
      <About artistImage={artistImage} />
      <Contact />
    </main>
  );
}
