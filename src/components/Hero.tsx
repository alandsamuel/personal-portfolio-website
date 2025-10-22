import { 
  ArrowDown, MapPin, Mail, 
  Github, Linkedin, ExternalLink 
} from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[var(--gradient-primary)]" />
      
      <div className="container mx-auto px-6 relative z-10 animate-fade-in">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            Hi, I'm{" "}
            <span className="text-gradient">Aland Samuel Tiwa</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
            Fullstack Developer with 7+ years building REST APIs, microservices, and digital banking systems
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center mb-12">
            <span className="px-4 py-2 bg-secondary rounded-full text-sm font-medium">
              React.js & React Native
            </span>
            <span className="px-4 py-2 bg-secondary rounded-full text-sm font-medium">
              TypeScript & Node.js
            </span>
            <span className="px-4 py-2 bg-secondary rounded-full text-sm font-medium">
              Azure & GCP
            </span>
            <span className="px-4 py-2 bg-secondary rounded-full text-sm font-medium">
              Banking Systems
            </span>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className='flex items-center gap-1'><MapPin className='w-4 h-4'/> Jakarta, Indonesia</span>
            </div>
            <div className="flex items-center gap-2 underline">
              <a href="mailto:aland.samuel.tiwa@gmail.com" className="hover:text-primary transition-colors">
                 <span className='flex items-center gap-1'><Mail className='w-4 h-4'/> aland.samuel.tiwa@gmail.com</span>
              </a>
            </div>
            <div className="flex items-center gap-2 underline">
              <a 
                href="https://github.com/alandsamuel" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                <span className='flex items-center gap-1'><Github className='w-4 h-4'/> GitHub <ExternalLink className='w-4 h-4'/></span>
              </a>
            </div>
            <div className="flex items-center gap-2 underline">
              <a 
                href="https://www.linkedin.com/in/alandtiwa" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                <span className='flex items-center gap-1'><Linkedin className='w-4 h-4'/> LinkedIn <ExternalLink className='w-4 h-4'/></span>
              </a>
            </div>
            
          </div>
        </div>
      </div>

      <a
        href="#experience"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
        aria-label="Scroll to experience section"
      >
        <ArrowDown className="w-6 h-6 text-primary" />
      </a>
    </section>
  );
};

export default Hero;
