import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Github, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import profileImg from "@/assets/profile.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 grid-cyber opacity-30" />
      
      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      <div className="container relative z-10 px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Profile Picture */}
          <div className="flex justify-center mb-6">
            <Avatar className="h-40 w-40 border-4 border-primary/30 shadow-lg ring-4 ring-primary/10">
              <AvatarImage src={profileImg} alt="Pugazhenthi J" />
              <AvatarFallback className="text-2xl bg-primary/20">PJ</AvatarFallback>
            </Avatar>
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 backdrop-blur-sm">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
            </span>
            <span className="text-sm text-primary font-mono">Available for Hire</span>
          </div>

          {/* Main heading */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              <span className="text-glow">Pugazhenthi J</span>
            </h1>
            <h2 className="text-2xl md:text-3xl text-muted-foreground font-mono">
              Junior Penetration Tester & Ethical Hacker
            </h2>
          </div>

          {/* Description */}
          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto leading-relaxed">
            Web development background with hands-on experience in web/API security, 
            packet analysis, and recon automation. Specialized in OWASP Top 10 vulnerabilities 
            and offensive security techniques.
          </p>

          {/* Contact info */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              <span>Chidambaram, India</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-primary" />
              <a href="mailto:pugazhenthij283@gmail.com" className="hover:text-primary transition-colors">
                pugazhenthij283@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary" />
              <span>+91 86084 42802</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-mono card-glow"
              asChild
            >
              <a href="#contact">Hire Me</a>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-primary/30 hover:bg-primary/5 font-mono"
              asChild
            >
              <a href="#projects">View Projects</a>
            </Button>
          </div>

          {/* Social links */}
          <div className="flex items-center justify-center gap-4 pt-8">
            <a 
              href="https://github.com/PugazhTheHacker" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-lg border border-primary/30 hover:bg-primary/5 hover:border-primary transition-all card-glow"
            >
              <Github className="h-6 w-6" />
            </a>
            <a 
              href="https://linkedin.com/in/pugazhenthi-j" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 rounded-lg border border-secondary/30 hover:bg-secondary/5 hover:border-secondary transition-all card-glow"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a 
              href="mailto:pugazhenthij283@gmail.com"
              className="p-3 rounded-lg border border-accent/30 hover:bg-accent/5 hover:border-accent transition-all card-glow"
            >
              <Mail className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
