import { Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative py-12 px-6 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-t from-arctic-blue/10 to-transparent" />
      
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="flex flex-col items-center space-y-6">
          {/* Social links */}
          <div className="flex items-center gap-2">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors duration-300"
            >
              <Instagram className="w-5 h-5" />
              <span className="text-sm font-medium">Follow us on Instagram</span>
            </a>
          </div>
          
          {/* Divider */}
          <div className="w-full max-w-md h-px bg-gradient-to-r from-transparent via-border to-transparent" />
          
          {/* Copyright */}
          <p className="text-muted-foreground text-sm text-center">
            © 2025 Arctic Fawn | Launching December 2025
          </p>
          
          {/* Decorative snowflakes */}
          <div className="flex gap-3 mt-4">
            <span className="text-primary/40 text-xl">❄</span>
            <span className="text-gold/40 text-xl">✨</span>
            <span className="text-blush/60 text-xl">❄</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
