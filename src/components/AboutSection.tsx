import { Sparkles } from 'lucide-react';

const AboutSection = () => {
  return (
    <section className="relative py-24 px-6 overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blush/5 to-transparent" />
      
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="flex items-center justify-center gap-6 mb-8">
          <Sparkles className="w-8 h-8 text-gold animate-sparkle" />
          <h2 className="font-playfair text-4xl md:text-5xl font-semibold text-foreground">
            Coming December 2025
          </h2>
          <Sparkles className="w-8 h-8 text-gold animate-sparkle" style={{ animationDelay: '0.5s' }} />
        </div>
        
        <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed max-w-2xl mx-auto">
          A new era of winter fashion is arriving this December.
        </p>
        
        {/* Decorative elements */}
        <div className="mt-12 flex justify-center gap-4">
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
          <div className="w-2 h-2 bg-gold rounded-full animate-pulse" />
          <div className="w-20 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
