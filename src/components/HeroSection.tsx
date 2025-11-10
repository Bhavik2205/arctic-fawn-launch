import { Button } from '@/components/ui/button';
import fawnLogo from '@/assets/fawn-logo.png';

const HeroSection = () => {
  const handleNotifyClick = () => {
    const contactSection = document.getElementById('contact');
    contactSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Aurora background */}
      <div className="absolute inset-0 bg-gradient-to-br from-arctic-blue/20 via-blush/10 to-background animate-aurora-glow" />
      
      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(200,230,255,0.3),transparent_70%)]" />
      
      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <img 
            src={fawnLogo} 
            alt="Arctic Fawn Logo" 
            className="w-40 h-40 mx-auto object-contain drop-shadow-2xl animate-float"
          />
        </div>
        
        <h1 
          className="font-playfair text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent animate-fade-in-up"
          style={{ animationDelay: '0.4s' }}
        >
          Arctic Fawn
        </h1>
        
        <p 
          className="text-2xl md:text-3xl text-muted-foreground mb-12 font-light tracking-wide animate-fade-in-up"
          style={{ animationDelay: '0.6s' }}
        >
          Where Winter Meets Style
        </p>
        
        <Button
          onClick={handleNotifyClick}
          size="lg"
          className="bg-gold hover:bg-gold/90 text-accent-foreground font-poppins font-medium px-8 py-6 text-lg rounded-full shadow-2xl hover:shadow-gold/50 transition-all duration-300 hover:scale-105 animate-fade-in-up"
          style={{ animationDelay: '0.8s' }}
        >
          Notify Me When We Launch
        </Button>
        
        {/* Decorative sparkles */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-gold rounded-full animate-sparkle" style={{ animationDelay: '0s' }} />
        <div className="absolute top-1/3 right-1/4 w-3 h-3 bg-blush rounded-full animate-sparkle" style={{ animationDelay: '0.5s' }} />
        <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-primary rounded-full animate-sparkle" style={{ animationDelay: '1s' }} />
      </div>
    </section>
  );
};

export default HeroSection;
