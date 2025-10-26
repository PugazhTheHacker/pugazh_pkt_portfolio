import { Shield, Code, Terminal, Database, Search, Bug } from "lucide-react";

const skills = [
  { icon: Shield, name: "Web & API Pentesting", category: "Security" },
  { icon: Bug, name: "OWASP Top 10", category: "Vulnerabilities" },
  { icon: Search, name: "Recon & Enumeration", category: "Reconnaissance" },
  { icon: Shield, name: "WAF Fingerprinting", category: "Detection" },
  { icon: Terminal, name: "Burp Suite & Metasploit", category: "Tools" },
  { icon: Code, name: "Python & Bash Scripting", category: "Development" },
  { icon: Terminal, name: "Wireshark & Packet Analysis", category: "Forensics" },
  { icon: Database, name: "MongoDB & MySQL", category: "Databases" },
];

const Skills = () => {
  return (
    <section className="py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-glow">Core Skills</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Technical expertise in offensive security and development
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={index}
                className="group relative p-6 rounded-lg border border-primary/20 bg-card/50 backdrop-blur-sm card-glow hover:border-primary/50 transition-all"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative space-y-3">
                  <div className="flex items-center justify-between">
                    <Icon className="h-8 w-8 text-primary" />
                    <span className="text-xs text-muted-foreground font-mono px-2 py-1 rounded bg-muted/50">
                      {skill.category}
                    </span>
                  </div>
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {skill.name}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional tools */}
        <div className="mt-12 p-6 rounded-lg border border-primary/20 bg-card/30 backdrop-blur-sm">
          <h3 className="text-xl font-bold mb-4 text-primary font-mono">Tools & Arsenal</h3>
          <div className="flex flex-wrap gap-2">
            {["Kali Linux", "Nmap", "Postman", "sqlmap", "Metasploit", "Burp Suite", "Wireshark", "Flask", "Python", "Bash"].map((tool) => (
              <span
                key={tool}
                className="px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-sm font-mono hover:bg-primary/10 transition-colors"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
