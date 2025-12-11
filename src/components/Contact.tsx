import { Mail, Phone, MapPin, Github, Linkedin, Send, Gamepad2, Bike, Music, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

const hobbies = [
  { icon: Gamepad2, label: "Video Gaming" },
  { icon: Bike, label: "Bike Riding" },
  { icon: Music, label: "Listening Music" },
  { icon: Palette, label: "3D Art & Canva" },
];

const Contact = () => {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section id="contact" className="py-24 relative" ref={ref as React.RefObject<HTMLElement>}>
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className={cn(
            "mb-16 text-center transition-all duration-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          )}>
            <span className="font-mono text-primary text-sm">// Contact</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2">
              Let's <span className="text-gradient">Connect</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              Open to opportunities in data analysis, Python development, and database management
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className={cn(
              "space-y-8 transition-all duration-700 delay-200",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            )}>
              <div className="p-8 rounded-2xl bg-gradient-card border border-border">
                <h3 className="text-xl font-semibold mb-6">Get in Touch</h3>
                <div className="space-y-6">
                  <a
                    href="mailto:omkartsshinde@gmail.com"
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Mail className="text-primary" size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <p className="font-medium group-hover:text-primary transition-colors">
                        omkartsshinde@gmail.com
                      </p>
                    </div>
                  </a>

                  <a
                    href="tel:+917019812805"
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Phone className="text-primary" size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <p className="font-medium group-hover:text-primary transition-colors">
                        +91 7019812805
                      </p>
                    </div>
                  </a>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                      <MapPin className="text-primary" size={20} />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Location</p>
                      <p className="font-medium">Bengaluru, India</p>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="mt-8 pt-6 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-4">Find me online</p>
                  <div className="flex gap-4">
                    <Button variant="outline" size="icon" asChild>
                      <a
                        href="https://github.com/omkar-shinde03"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github size={20} />
                      </a>
                    </Button>
                    <Button variant="outline" size="icon" asChild>
                      <a
                        href="https://linkedin.com/in/shindeomkar03"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Linkedin size={20} />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Hobbies */}
              <div className={cn(
                "p-8 rounded-2xl bg-gradient-card border border-border transition-all duration-700 delay-400",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              )}>
                <h3 className="text-xl font-semibold mb-6">When I'm Not Coding</h3>
                <div className="grid grid-cols-2 gap-4">
                  {hobbies.map((hobby, index) => (
                    <div
                      key={hobby.label}
                      className={cn(
                        "flex items-center gap-3 p-4 rounded-xl bg-secondary border border-border transition-all duration-500",
                        isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
                      )}
                      style={{ transitionDelay: `${500 + index * 75}ms` }}
                    >
                      <hobby.icon className="text-primary" size={20} />
                      <span className="text-sm font-medium">{hobby.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA Card */}
            <div className={cn(
              "relative transition-all duration-700 delay-300",
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            )}>
              <div className="sticky top-24 p-8 rounded-2xl bg-gradient-card border border-border overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 grid-pattern opacity-20" />
                
                {/* Glow Effect */}
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/30 rounded-full blur-3xl" />
                
                <div className="relative">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center mb-6">
                    <Send className="text-primary-foreground" size={28} />
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4">
                    Ready to Work Together?
                  </h3>
                  <p className="text-muted-foreground mb-8 leading-relaxed">
                    I'm currently looking for opportunities in data analysis and Python development. 
                    Whether you have a question or just want to say hi, I'll do my best to get back to you!
                  </p>

                  <Button variant="hero" size="xl" className="w-full" asChild>
                    <a href="mailto:omkartsshinde@gmail.com">
                      Send me an Email
                    </a>
                  </Button>

                  <p className="text-center text-sm text-muted-foreground mt-4">
                    or drop a message on{" "}
                    <a
                      href="https://linkedin.com/in/shindeomkar03"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      LinkedIn
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
