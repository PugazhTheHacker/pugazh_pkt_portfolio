import { Award, GraduationCap } from "lucide-react";

const certifications = [
  "API Security Testing Guide — The XSS Rat",
  "Wireshark Ninja | Mastering Real Wireshark & Packet Analysis",
  "Offensive Security Pathway",
  "Introduction to Bug Bounties - Main Web App Hacking",
  "Guvi: Flask, Frontend, JavaScript, Python (Zero to Hero), Generative AI Model",
  "MongoDB: SQL & Document Model Fundamentals",
];

const Certifications = () => {
  return (
    <section className="py-24 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-secondary/10 border border-secondary/20">
                <GraduationCap className="h-6 w-6 text-secondary" />
              </div>
              <h2 className="text-3xl font-bold text-glow">Education</h2>
            </div>
            <div className="p-6 rounded-lg border border-secondary/20 bg-card/50 backdrop-blur-sm card-glow">
              <h3 className="text-xl font-semibold mb-2">B.Sc. Computer Science</h3>
              <p className="text-muted-foreground">AVC College (Autonomous)</p>
              <p className="text-sm text-muted-foreground mt-1">Mayiladuthurai, India</p>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-accent/10 border border-accent/20">
                <Award className="h-6 w-6 text-accent" />
              </div>
              <h2 className="text-3xl font-bold text-glow">Certifications</h2>
            </div>
            <div className="space-y-3">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="group p-4 rounded-lg border border-accent/20 bg-card/30 backdrop-blur-sm hover:bg-card/50 hover:border-accent/40 transition-all"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-1 p-1 rounded bg-accent/10">
                      <Award className="h-4 w-4 text-accent" />
                    </div>
                    <p className="text-sm leading-relaxed group-hover:text-accent transition-colors">
                      {cert}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
