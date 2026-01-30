import { Badge } from "@/components/ui/badge";

const skillCategories = [
  {
    name: "Frontend",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],
  },
  {
    name: "Backend",
    skills: ["Node.js", "Express", "PostgreSQL", "MongoDB", ],
  },
  {
    name: "DevOps & Tools",
    skills: ["Git", "V0", "Loveable", "Vercel", "GitHub"],
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mb-16">
          <p className="text-primary font-mono text-sm tracking-wider uppercase mb-3">
            Skills
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Technologies I Work With
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.name}
              className="glass rounded-2xl p-6 md:p-8 hover:neon-border-cyan transition-all duration-300"
            >
              <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-primary" />
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="bg-secondary/80 text-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-200 px-4 py-2 text-sm cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
