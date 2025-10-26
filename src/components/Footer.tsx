import { Terminal } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 px-4 border-t border-primary/20">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Terminal className="h-5 w-5 text-primary" />
            <span className="font-mono text-sm">
              <span className="text-primary">root@pugazhenthi</span>
              <span className="text-muted-foreground">:~$ </span>
              <span className="text-foreground">whoami</span>
            </span>
          </div>
          
          <div className="text-center text-sm text-muted-foreground">
            <p>© 2025 Pugazhenthi J. All rights reserved.</p>
            <p className="mt-1 font-mono">Built with React + Tailwind CSS</p>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
            </span>
            <span className="text-sm text-muted-foreground font-mono">Status: Online</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
