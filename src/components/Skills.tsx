import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

const skillCategories = [
  {
    title: "Languages & Core",
    skills: [
      { name: "Python", level: 90 },
      { name: "SQL", level: 90 },
      { name: "PostgreSQL", level: 70 },
    ],
  },
  {
    title: "Data & ML",
    skills: [
      { name: "Pandas", level: 90 },
      { name: "NumPy", level: 85 },
      { name: "Scikit-learn", level: 75 },
      { name: "TensorFlow", level: 65 },
    ],
  },
  {
    title: "Visualization",
    skills: [
      { name: "Matplotlib", level: 85 },
      { name: "Power BI", level: 80 },
      { name: "Tableau", level: 75 },
      { name: "Figma", level: 70 },
    ],
  },
  {
    title: "Web & Tools",
    skills: [
      { name: "HTML/CSS", level: 85 },
      { name: "Tailwind CSS", level: 80 },
      { name: "OpenCV", level: 70 },
      { name: "ETL", level: 75 },
    ],
  },
];

const techBadges = [
  "Python", "SQL", "PostgreSQL", "JavaScript", "HTML", "CSS", "Bootstrap",
  "Tailwind", "NumPy", "Pandas", "Scikit-learn", "Matplotlib", "Figma",
  "OpenCV", "ETL", "Power BI", "Tableau", "TensorFlow", "PyTorch", "GitHub"
];

const Skills = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section id="skills" className="py-24 relative bg-secondary/30" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className={cn(
            "mb-16 text-center transition-all duration-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}>
            <span className="font-mono text-primary text-sm">// Skills</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2">
              Technical <span className="text-gradient">Arsenal</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              A comprehensive toolkit for data analysis, visualization, and development
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {skillCategories.map((category, catIndex) => (
              <div
                key={category.title}
                className={cn(
                  "p-6 rounded-2xl bg-gradient-card border border-border transition-all duration-700",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                )}
                style={{ transitionDelay: `${200 + catIndex * 100}ms` }}
              >
                <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  {category.title}
                </h3>
                <div className="space-y-5">
                  {category.skills.map((skill, index) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">{skill.name}</span>
                        <span className="text-sm text-muted-foreground font-mono">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <div
                          className={cn(
                            "h-full rounded-full bg-gradient-primary transition-all duration-1000 ease-out",
                            isVisible ? "" : "!w-0"
                          )}
                          style={{
                            width: isVisible ? `${skill.level}%` : '0%',
                            transitionDelay: `${400 + catIndex * 100 + index * 50}ms`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Tech Badges */}
          <div className="flex flex-wrap justify-center gap-3">
            {techBadges.map((badge, index) => (
              <span
                key={badge}
                className={cn(
                  "px-4 py-2 rounded-full bg-secondary border border-border text-sm font-mono hover:border-primary hover:text-primary transition-all duration-300 cursor-default",
                  isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
                )}
                style={{ transitionDelay: `${600 + index * 30}ms` }}
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
