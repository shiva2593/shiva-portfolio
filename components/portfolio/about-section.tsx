import { Code2, Lightbulb, Users, Zap } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable, scalable code following best practices",
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Optimizing applications for speed and efficiency",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working effectively in cross-functional agile teams",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Exploring new technologies and creative solutions",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 relative">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mb-16">
          <p className="text-primary font-mono text-sm tracking-wider uppercase mb-3">
            About Me
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Building the Logic Behind the Applications
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
              I&apos;m a backend developer who enjoys building the logic and systems that power applications behind the scenes.
              I focus on writing clean, efficient code that ensures performance and reliability.
              
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
              My journey in tech started with curiosity about how websites work,
              which led me to dive deep into
              <span className="text-primary">frontend development</span>,{" "}
              <span className="text-primary">backend systems</span>, and
              everything in between.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
              I’m motivated to build real-world solutions that create impact and add value.
I believe in writing maintainable code and following best development practices.
Currently, I’m focused on strengthening my backend skills and growing as a developer.
            </p>
          </div>

          {/* Highlight Cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="glass rounded-xl p-6 hover:neon-border-purple transition-all duration-300 group"
              >
                <item.icon className="h-8 w-8 text-primary mb-4 group-hover:text-accent transition-colors" />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
