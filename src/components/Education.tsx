import { GraduationCap, Award, Calendar } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Bangalore Institute of Technology",
    location: "Bangalore",
    period: "2023 - 2025",
    cgpa: "8.7",
    highlight: "Advanced concepts of programming",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Sharanabasava University",
    location: "Kalaburagi",
    period: "2020 - 2023",
    cgpa: "8.5",
    highlight: "Basics of Programming",
  },
];

const certifications = [
  {
    title: "Data Analytics & Visualization",
    issuer: "Accenture & Forage",
    icon: "📊",
  },
  {
    title: "Cybersecurity Job Simulation",
    issuer: "New York CEO Council & Forage",
    icon: "🔐",
  },
  {
    title: "Developer Student Clubs",
    issuer: "Devtown",
    icon: "💻",
  },
];

const Education = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section id="education" className="py-24 relative bg-secondary/30" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className={cn(
            "mb-16 text-center transition-all duration-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}>
            <span className="font-mono text-primary text-sm">// Education</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2">
              Academic <span className="text-gradient">Journey</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Education Timeline */}
            <div className={cn(
              "transition-all duration-700 delay-200",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            )}>
              <h3 className="text-xl font-semibold mb-8 flex items-center gap-3">
                <GraduationCap className="text-primary" />
                Education
              </h3>
              <div className="relative">
                {/* Timeline Line */}
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />

                {education.map((edu, index) => (
                  <div 
                    key={edu.degree} 
                    className={cn(
                      "relative pl-16 pb-12 last:pb-0 transition-all duration-500",
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                    )}
                    style={{ transitionDelay: `${300 + index * 150}ms` }}
                  >
                    {/* Timeline Dot */}
                    <div className="absolute left-4 top-1 w-5 h-5 rounded-full bg-primary border-4 border-background" />

                    <div className="p-6 rounded-2xl bg-gradient-card border border-border card-hover">
                      <div className="flex items-center gap-2 text-sm text-primary font-mono mb-2">
                        <Calendar size={14} />
                        {edu.period}
                      </div>
                      <h4 className="text-lg font-bold mb-1">{edu.degree}</h4>
                      <p className="text-muted-foreground mb-3">
                        {edu.institution}, {edu.location}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                          {edu.highlight}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-bold">
                          CGPA: {edu.cgpa}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div className={cn(
              "transition-all duration-700 delay-400",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            )}>
              <h3 className="text-xl font-semibold mb-8 flex items-center gap-3">
                <Award className="text-primary" />
                Certifications
              </h3>
              <div className="space-y-4">
                {certifications.map((cert, index) => (
                  <div
                    key={cert.title}
                    className={cn(
                      "p-6 rounded-2xl bg-gradient-card border border-border card-hover flex items-start gap-4 transition-all duration-500",
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                    )}
                    style={{ transitionDelay: `${500 + index * 100}ms` }}
                  >
                    <span className="text-3xl">{cert.icon}</span>
                    <div>
                      <h4 className="font-semibold mb-1">{cert.title}</h4>
                      <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Languages */}
              <div className={cn(
                "mt-8 p-6 rounded-2xl bg-gradient-card border border-border transition-all duration-700 delay-700",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              )}>
                <h4 className="font-semibold mb-4 flex items-center gap-2">
                  🌐 Languages
                </h4>
                <div className="flex flex-wrap gap-3">
                  {[
                    { lang: "Marathi", level: "Proficient" },
                    { lang: "English", level: "Proficient" },
                    { lang: "Kannada", level: "Advanced" },
                    { lang: "Hindi", level: "Proficient" },
                  ].map((item) => (
                    <div
                      key={item.lang}
                      className="px-4 py-2 rounded-lg bg-secondary border border-border"
                    >
                      <span className="font-medium">{item.lang}</span>
                      <span className="text-xs text-muted-foreground ml-2">
                        ({item.level})
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
