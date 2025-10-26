import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Package, Smartphone, Shield, Database, FileSearch, Activity } from "lucide-react";

const projects = [
  {
    title: "WebPyS v3.1",
    icon: Package,
    description: "Web passive scanner & recon tool — SSL/header analysis, subdomain enumeration, WAF fingerprinting, HTML/XML reports; PyPI-packaged, lightweight Python3 codebase.",
    tags: ["passive recon", "subdomain enumeration", "WAF", "SSL", "PyPI"],
    link: "https://github.com/PugazhTheHacker/Webpys",
    featured: true,
  },
  {
    title: "Android Wireless Debugging Tool",
    icon: Smartphone,
    description: "Terminal tool to automate adb pair + adb connect for wireless Android debugging; minimal dependencies, attacker-friendly for mobile pentesting labs.",
    tags: ["adb", "wireless debugging", "mobile pentesting", "CLI"],
    link: "https://github.com/PugazhTheHacker/Android-Wireless-Debugging-2025",
    featured: true,
  },
  {
    title: "Flask Login Authentication Audit",
    icon: Shield,
    description: "Developed and audited a Flask login system; found weak session handling and predictable reset tokens; implemented secure cookie flags and session fixes.",
    tags: ["Flask", "auth", "session security", "PoC"],
  },
  {
    title: "Google Lens API Product Analysis",
    icon: Database,
    description: "API security review focusing on auth, rate limits, and data exposure; automated endpoint checks and mitigation suggestions.",
    tags: ["API security", "rate-limiting", "automation"],
  },
  {
    title: "Ilanthoodhu Magazine Audit",
    icon: FileSearch,
    description: "File upload and IDOR audit for a college magazine site; demonstrated safe server-side validation and sanitization fixes.",
    tags: ["Student magazine", "college magazine", "web app audit"],
  },
  {
    title: "Wireshark Packet Forensics Lab",
    icon: Activity,
    description: "Capture analysis, TCP session reconstruction, protocol anomaly detection, and writeups for detection guidance.",
    tags: ["Wireshark", "tcpdump", "forensics"],
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-glow">Featured Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Security research, tools development, and vulnerability assessments
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <Card
                key={index}
                className={`group border-primary/20 bg-card/50 backdrop-blur-sm card-glow hover:border-primary/50 transition-all ${
                  project.featured ? "lg:col-span-1" : ""
                }`}
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-3">
                    <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg hover:bg-primary/10 transition-colors"
                      >
                        <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      </a>
                    )}
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <CardDescription className="text-foreground/70 leading-relaxed">
                    {project.description}
                  </CardDescription>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="border-primary/30 text-xs font-mono"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Start for WebPyS */}
        <div className="mt-12 p-6 rounded-lg border border-primary/20 bg-card/30 backdrop-blur-sm">
          <h3 className="text-xl font-bold mb-4 text-primary font-mono flex items-center gap-2">
            <Package className="h-5 w-5" />
            Quick Start - WebPyS v3.1
          </h3>
          <div className="space-y-3">
            <div className="p-4 rounded-lg bg-muted/50 border border-primary/10 font-mono text-sm">
              <code className="text-primary">$ pip install webpys</code>
            </div>
            <div className="p-4 rounded-lg bg-muted/50 border border-primary/10 font-mono text-sm">
              <code className="text-foreground">$ webpys -u https://target.com -o report.html</code>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
