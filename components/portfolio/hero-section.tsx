"use client";

import { ArrowDown, FileText, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/20 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent/20 rounded-full blur-[128px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-primary font-mono text-sm tracking-wider uppercase">
                Backend developer
              </p>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight text-balance">
                Hi, I&apos;m{" "}
                <span className="text-primary text-glow-cyan">Shiva Prasad</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl text-pretty">
                Backend Developer passionate about designing efficient backend systems.
Skilled in APIs, databases, and server-side technologies.
Turning complex problems into robust backend solutions.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 neon-border-cyan"
              >
                <a href="#projects">
                  View My Work
                  <ArrowDown className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-border hover:bg-secondary hover:text-foreground bg-transparent"
              >
                <a
                  href="https://example.com/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText className="mr-2 h-4 w-4" />
                  Download Resume
                </a>
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 pt-4">
              <a
                href="https://github.com/navedhanahttps://github.com/navedhana-IT/frontend/tree/main/src/components"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-6 w-6" />
              </a>
              <a
                href="https://linkedin.com/in/shivaprasad2593"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a
                href="shivaprasadh2593@gmail.com"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Email"
              >
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Right Content - Code Block */}
          <div className="hidden lg:block">
            <div className="glass rounded-2xl p-6 neon-border-cyan">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <pre className="font-mono text-sm text-muted-foreground overflow-x-auto">
                <code>
                  <span className="text-accent">const</span>{" "}
                  <span className="text-foreground">developer</span> = {"{"}
                  {"\n"}
                  {"  "}name:{" "}
                  <span className="text-primary">&quot; Shiva Prasad &quot;</span>,
                  {"\n"}
                  {"  "}role:{" "}
                  <span className="text-primary">
                    &quot; Backend Developer &quot;
                  </span>
                  ,{"\n"}
                  {"  "}skills: [
                  <span className="text-primary">&quot;React&quot;</span>,{" "}
                  <span className="text-primary">&quot;Tailwind CSS &quot;</span>,{" "}
                  <span className="text-primary">&quot;Node.js&quot;</span>],
                  {"\n"}
                  {"  "}passion:{" "}
                  <span className="text-primary">
                    &quot;Building Applications &quot;
                  </span>
                  ,{"\n"}
                  {"  "}
                  <span className="text-accent">available</span>:{" "}
                  <span className="text-green-400">true</span>,{"\n"}
                  {"}"};
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <a href="#about" aria-label="Scroll to About section">
          <ArrowDown className="h-6 w-6 text-muted-foreground" />
        </a>
      </div>
    </section>
  );
}
