import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { toast } from 'sonner';

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      toast.success('Message sent! I will get back to you soon.');
      setIsSubmitting(false);
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-bg-warm">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto bg-bg-alt text-ink p-12 rounded-[2.5rem] border border-white/5 shadow-2xl relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl opacity-50" />
          
          <div className="text-left mb-12 relative z-10">
            <h2 className="text-3xl md:text-4xl font-serif mb-2 italic">Let's Collaborate</h2>
            <p className="text-ink-dim text-sm font-medium tracking-wide">Available for fresh creative journeys starting Q3 2026.</p>
          </div>

          <div className="grid md:grid-cols-5 gap-12 items-start relative z-10">
            {/* Info */}
            <div className="md:col-span-2 space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-white">
                  <Mail size={18} />
                </div>
                <p className="text-sm text-ink-dim">atulyajha.at@gmail.com</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-white">
                  <MapPin size={18} />
                </div>
                <p className="text-sm text-ink-dim">Dehradun, India</p>
              </div>
            </div>

            {/* Form */}
            <div className="md:col-span-3">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input 
                    required 
                    type="text" 
                    placeholder="Name"
                    className="w-full px-5 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-white/30 focus:outline-none transition-all placeholder:text-white/20 text-sm text-white"
                  />
                  <input 
                    required 
                    type="email" 
                    placeholder="Email Address"
                    className="w-full px-5 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-white/30 focus:outline-none transition-all placeholder:text-white/20 text-sm text-white"
                  />
                </div>
                <textarea 
                  required 
                  rows={4} 
                  placeholder="Message"
                  className="w-full px-5 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-white/30 focus:outline-none transition-all resize-none placeholder:text-white/20 text-sm text-white"
                ></textarea>
                <button
                  disabled={isSubmitting}
                  type="submit"
                  className="w-full bg-white text-black rounded-xl py-3.5 font-bold text-xs uppercase tracking-widest hover:bg-white/90 transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
                >
                  {isSubmitting ? 'Sending...' : 'Send Inquiry'}
                  <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
