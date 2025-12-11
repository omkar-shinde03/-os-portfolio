import { ExternalLink, Github, Sparkles, Ticket, Dna } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

const projects = [
  {
    icon: Sparkles,
    title: "Image Classifier - Face Clustering",
    description:
      "Reduced manual photo-sorting time by 40% using a pre-trained face recognition model to automatically group images of the same person into folders. Improved facial recognition accuracy using Python, OpenCV, and scikit-learn.",
    tech: ["Python", "OpenCV", "Scikit-learn", "Face Recognition"],
    github: "https://github.com/omkar-shinde03",
    color: "primary",
    metrics: ["40% Time Saved", "Enhanced Security"],
  },
  {
    icon: Ticket,
    title: "Ticket Swapper Platform",
    description:
      "Developed and executed a peer-to-peer platform for secure resale of travel tickets with PNR verification, user-authentication, and interactive dashboard. Full-stack implementation with modern technologies.",
    tech: ["JavaScript", "Supabase", "Tailwind CSS", "HTML/CSS", "Render"],
    github: "https://github.com/omkar-shinde03",
    color: "accent",
    metrics: ["Full Stack", "User Auth"],
  },
  {
    icon: Dna,
    title: "DNA Sequence Analysis",
    description:
      "Performed DNA sequence analysis using Python to detect and compare genetic mutations, improving interpretation accuracy by 20%. Created clear, data-driven visualizations using Matplotlib and Pandas.",
    tech: ["Python", "Pandas", "Matplotlib", "Data Analysis"],
    github: "https://github.com/omkar-shinde03",
    color: "primary",
    metrics: ["20% Accuracy", "Data Viz"],
  },
];

const Projects = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section id="projects" className="py-24 relative" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className={cn(
            "mb-16 text-center transition-all duration-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}>
            <span className="font-mono text-primary text-sm">// Projects</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2">
              Featured <span className="text-gradient">Work</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              A selection of projects showcasing data analysis, machine learning, and full-stack development
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid gap-8">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className={cn(
                  "group relative p-8 rounded-2xl bg-gradient-card border border-border card-hover overflow-hidden transition-all duration-700",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                )}
                style={{ transitionDelay: `${200 + index * 150}ms` }}
              >
                {/* Background Glow */}
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${
                    project.color === "accent" ? "bg-accent/5" : "bg-primary/5"
                  }`}
                />

                <div className="relative grid md:grid-cols-[1fr,auto] gap-8 items-start">
                  <div>
                    {/* Icon & Title */}
                    <div className="flex items-start gap-4 mb-4">
                      <div
                        className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                          project.color === "accent"
                            ? "bg-accent/10 text-accent"
                            : "bg-primary/10 text-primary"
                        }`}
                      >
                        <project.icon size={28} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-1">{project.title}</h3>
                        <div className="flex gap-2">
                          {project.metrics.map((metric) => (
                            <span
                              key={metric}
                              className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-mono"
                            >
                              {metric}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-lg bg-secondary border border-border text-sm font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex md:flex-col gap-3">
                    <Button variant="outline" size="sm" asChild>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gap-2"
                      >
                        <Github size={16} />
                        Code
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* GitHub CTA */}
          <div className={cn(
            "mt-12 text-center transition-all duration-700 delay-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}>
            <Button variant="hero" size="lg" asChild>
              <a
                href="https://github.com/omkar-shinde03"
                target="_blank"
                rel="noopener noreferrer"
                className="gap-2"
              >
                <Github size={20} />
                View All Projects on GitHub
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
