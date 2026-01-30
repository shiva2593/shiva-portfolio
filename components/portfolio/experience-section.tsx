"use client";

import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const experiences = [
  {
    period: "2026 — Present",
    role: "Backend developer Intern",
    company: "Navedhana-IT",
    companyUrl: "https://navedhana.com",
    description:
      "Currently working as a Backend Developer at Navedhana, contributing to real-world backend development tasks.I focus on understanding system workflows, writing backend logic, and  API development. ",
    achievements: [
      "Assisting in building and maintaining backend APIs. ",
      "Working with databases and server-side logic. ",
      "Learning best practices in backend development and system design. ",
    ],
    technologies: ["React", "TypeScript", "Node.js", "Tailwind CSS",],
  },
  {
    period: "June 2025 - Augest 2025",
    role: "Frontend Developer Intern",
    company: "Vaarahi",
    companyUrl: "https://Vaarahi.info",
    description:
      "Developed responsive web interfaces and contributed to the design system.focusing on building clean and responsive user interfaces.",
    achievements: [
      "Developed responsive and reusable UI components.",
      "Collaborated with designers and backend teams for smooth integration.",
      "Optimized frontend performance and ensured cross-browser compatibility.",
    ],
    technologies: ["React", "Tailwind CSS", "Figma", "Storybook"],
  },
    
];

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mb-16">
          <p className="text-primary font-mono text-sm tracking-wider uppercase mb-3">
            Experience
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Where I&apos;ve Worked
          </h2>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="glass rounded-2xl p-6 md:p-8 hover:neon-border-cyan transition-all duration-300 group"
            >
              <div className="grid md:grid-cols-[200px_1fr] gap-6">
                {/* Timeline */}
                <div className="space-y-1">
                  <p className="text-sm font-mono text-muted-foreground">
                    {exp.period}
                  </p>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {exp.role}
                      <span className="text-muted-foreground"> · </span>
                      <a
                        href={exp.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline inline-flex items-center gap-1"
                      >
                        {exp.company}
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </h3>
                  </div>

                  <p className="text-muted-foreground leading-relaxed text-pretty">
                    {exp.description}
                  </p>

                  {/* Achievements */}
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, i) => (
                      <li
                        key={i}
                        className="text-sm text-muted-foreground flex items-start gap-2"
                      >
                        <span className="text-primary mt-1.5">▹</span>
                        {achievement}
                      </li>
                    ))}
                  </ul>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {exp.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="bg-primary/10 text-primary hover:bg-primary/20 border-none"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
