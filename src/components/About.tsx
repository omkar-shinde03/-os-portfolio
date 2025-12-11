import { Code2, Database, LineChart, Sparkles } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

const highlights = [
  {
    icon: LineChart,
    title: "Data Analysis",
    description: "Transforming raw data into actionable insights",
  },
  {
    icon: Code2,
    title: "Python Development",
    description: "Building efficient data pipelines and tools",
  },
  {
    icon: Database,
    title: "Database Management",
    description: "Designing and optimizing SQL databases",
  },
  {
    icon: Sparkles,
    title: "Visualization",
    description: "Creating compelling data stories",
  },
];

const About = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section id="about" className="py-24 relative" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className={cn(
            "mb-16 transition-all duration-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}>
            <span className="font-mono text-primary text-sm">// About Me</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2">
              Turning Data Into <span className="text-gradient">Decisions</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className={cn(
              "space-y-6 transition-all duration-700 delay-200",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            )}>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Analytical data enthusiast with strong skills in Python, SQL, and data
                analysis, specializing in cleaning, organizing, and interpreting structured
                datasets.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Experienced in database management, ETL processes, and writing optimized
                SQL queries. Proficient in data visualization, automation, and developing
                Python-based tools using libraries like{" "}
                <span className="text-primary font-medium">Pandas</span>,{" "}
                <span className="text-primary font-medium">NumPy</span>, and{" "}
                <span className="text-primary font-medium">Matplotlib</span>.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Adept at transforming raw data into actionable insights to support
                data-driven decision-making and improve operational efficiency.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
                <div>
                  <div className="text-3xl font-bold text-gradient">3+</div>
                  <div className="text-sm text-muted-foreground">Projects Completed</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gradient">8.7</div>
                  <div className="text-sm text-muted-foreground">MCA CGPA</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gradient">40%</div>
                  <div className="text-sm text-muted-foreground">Time Saved</div>
                </div>
              </div>
            </div>

            {/* Highlight Cards */}
            <div className="grid grid-cols-2 gap-4">
              {highlights.map((item, index) => (
                <div
                  key={item.title}
                  className={cn(
                    "group p-6 rounded-2xl bg-gradient-card border border-border card-hover transition-all duration-500",
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                  )}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="text-primary" size={24} />
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
