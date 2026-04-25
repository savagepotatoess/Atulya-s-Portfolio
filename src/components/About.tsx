import { motion } from 'motion/react';
import { Award, Briefcase, Camera, Heart } from 'lucide-react';

export default function About({ artistImage }: { artistImage: string }) {
  const stats = [
    { label: 'Pro Projects', value: '10+', icon: Briefcase },
    { label: 'Exhibitions', value: '12', icon: Award },
    { label: 'Years Experience', value: '8', icon: Camera },
    { label: 'Awards Won', value: '25', icon: Heart },
  ];

  const expertise = [
    'Digital Color Mixing',
    'Low Light Photography',
    'Vector Illustration',
    'Visual Storytelling',
    'Branding & Identity',
    'Concept Art',
  ];

  return (
    <section id="about" className="py-24 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Image Column */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl bg-bg-warm aspect-[4/5] flex items-center justify-center border border-glass-border">
              {artistImage ? (
                <img 
                  src={artistImage} 
                  alt="Artist - Photographer & Illustrator" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center text-ink/20">
                  <Camera size={48} />
                  <p className="mt-4 text-xs font-bold uppercase tracking-widest">No Image</p>
                </div>
              )}
            </div>
            {/* Background decorative elements */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/5 rounded-full blur-2xl" />
            <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-white/5 rounded-full blur-3xl" />
          </motion.div>

          {/* Text Column */}
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-serif text-ink mb-6">
                Meet the <span className="italic">Visionary</span> behind the Lens
              </h2>
              <p className="text-ink-dim text-lg mb-8 leading-relaxed">
                Hello, I'm Atulya Jha. I've spent the last decade exploring the intersection of light and digital canvas. My work is driven by a desire to capture moments that feel both timeless and experimental.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-12">
                {stats.map((stat, index) => (
                  <div key={index} className="glass-card p-6 rounded-2xl flex flex-col items-center text-center">
                    <div className="mb-4 text-white">
                      <stat.icon size={20} />
                    </div>
                    <h4 className="text-2xl font-bold text-ink">{stat.value}</h4>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-ink-muted">{stat.label}</p>
                  </div>
                ))}
              </div>

              <h4 className="text-lg font-serif font-semibold text-ink mb-4 uppercase tracking-widest">
                Areas of Expertise
              </h4>
              <div className="flex flex-wrap gap-3">
                {expertise.map((tag) => (
                  <span 
                    key={tag}
                    className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-ink-dim text-sm hover:border-white/30 hover:text-white transition-all cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
