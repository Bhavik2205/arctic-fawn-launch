import Snowfall from '@/components/Snowfall';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import MusicToggle from '@/components/MusicToggle';

const Index = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-b from-background via-arctic-white to-background">
      {/* Snowfall animation overlay */}
      <Snowfall />
      
      {/* Music toggle button */}
      <MusicToggle />
      
      {/* Main content */}
      <main>
        <HeroSection />
        <AboutSection />
        <ContactSection />
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
