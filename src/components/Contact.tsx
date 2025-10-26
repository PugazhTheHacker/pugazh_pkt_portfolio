import { Button } from "@/components/ui/button";
import { Mail, Github, Linkedin, Phone, MapPin, ArrowRight } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
      
      <div className="container mx-auto max-w-4xl relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-glow">Let's Work Together</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Open to freelance pentesting projects, security audits, and full-time opportunities. 
            Let's secure the digital world together.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <a 
            href="mailto:pugazhenthij283@gmail.com"
            className="group p-6 rounded-lg border border-primary/20 bg-card/50 backdrop-blur-sm card-glow hover:border-primary/50 transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">Email</h3>
                <p className="text-sm text-muted-foreground">pugazhenthij283@gmail.com</p>
              </div>
              <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
            </div>
          </a>

          <a 
            href="tel:+918608442802"
            className="group p-6 rounded-lg border border-secondary/20 bg-card/50 backdrop-blur-sm card-glow hover:border-secondary/50 transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-secondary/10 border border-secondary/20">
                <Phone className="h-6 w-6 text-secondary" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-1 group-hover:text-secondary transition-colors">Phone</h3>
                <p className="text-sm text-muted-foreground">+91 86084 42802</p>
              </div>
              <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-secondary group-hover:translate-x-1 transition-all" />
            </div>
          </a>

          <a 
            href="https://github.com/PugazhTheHacker"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 rounded-lg border border-primary/20 bg-card/50 backdrop-blur-sm card-glow hover:border-primary/50 transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                <Github className="h-6 w-6 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">GitHub</h3>
                <p className="text-sm text-muted-foreground">@PugazhTheHacker</p>
              </div>
              <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
            </div>
          </a>

          <a 
            href="https://linkedin.com/in/pugazh28"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 rounded-lg border border-secondary/20 bg-card/50 backdrop-blur-sm card-glow hover:border-secondary/50 transition-all"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-lg bg-secondary/10 border border-secondary/20">
                <Linkedin className="h-6 w-6 text-secondary" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-1 group-hover:text-secondary transition-colors">LinkedIn</h3>
                <p className="text-sm text-muted-foreground">pugazhenthi-j</p>
              </div>
              <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-secondary group-hover:translate-x-1 transition-all" />
            </div>
          </a>
        </div>

        <div className="text-center p-6 rounded-lg border border-accent/20 bg-card/30 backdrop-blur-sm">
          <div className="flex items-center justify-center gap-2 text-muted-foreground mb-4">
            <MapPin className="h-5 w-5 text-accent" />
            <span>Based in Chidambaram, India</span>
          </div>
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-mono card-glow"
            asChild
          >
            <a href="mailto:pugazhenthij283@gmail.com">
              Start a Conversation
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
