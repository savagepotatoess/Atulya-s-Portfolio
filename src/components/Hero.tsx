import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-[85vh] flex flex-col items-center justify-center bg-black overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center justify-center text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-white text-5xl md:text-7xl lg:text-8xl font-sans tracking-[0.3em] font-light uppercase mb-12"
        >
          Atulya Jha
        </motion.h1>

        <div className="flex flex-col items-center gap-6">
          <motion.div
            animate={{ 
              rotateY: 360,
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="text-white/80"
          >
            <Star size={48} strokeWidth={1} className="drop-shadow-[0_0_15px_rgba(255,255,255,0.4)] fill-white/10" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-white/40 text-[10px] md:text-xs uppercase tracking-[0.4em] font-light"
          >
            Creative Director | Designer
          </motion.p>
        </div>
      </div>

      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px]" />
    </section>
  );
}
