import { Instagram, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-bg-warm border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-b border-white/5 pb-8 mb-8">
          <div>
            <h3 className="font-serif text-2xl font-bold text-white mb-2 tracking-tight">Atulya Jha</h3>
            <p className="text-ink-dim italic">Visualizing the invisible through digital art.</p>
          </div>
          
          <div className="flex gap-6">
            <a 
              href="https://www.instagram.com/aytea17/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-ink-dim hover:bg-white hover:text-black transition-all"
            >
              <Instagram size={20} />
            </a>
            <a 
              href="https://www.linkedin.com/in/atulya-jha-908162388/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-ink-dim hover:bg-white hover:text-black transition-all"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-ink-muted">
          <p>&copy; {currentYear} Atulya Jha. All rights reserved.</p>
          <div className="flex gap-8">
            <Link to="/login" className="hover:text-white transition-colors">Admin Dashboard</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
