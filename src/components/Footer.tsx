import { Github, Linkedin, Mail, Heart } from "lucide-react";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background/80 backdrop-blur-xl border-t border-border">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {/* Logo & Description */}
            <div className="space-y-4">
              <a href="#" className="font-mono text-xl font-bold text-primary">
                &lt;OS /&gt;
              </a>
              <p className="text-sm text-muted-foreground max-w-xs">
                Data Analyst passionate about transforming data into actionable insights.
              </p>
            </div>

            {/* Navigation Links */}
            <div className="flex flex-col items-start md:items-center">
              <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            {/* Social Links */}
            <div className="flex flex-col items-start md:items-end">
              <h4 className="font-semibold text-foreground mb-4">Connect</h4>
              <div className="flex items-center gap-4">
                <a
                  href="https://github.com/omkar-shinde03"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-secondary border border-border hover:border-primary hover:text-primary transition-all duration-300"
                  aria-label="GitHub Profile"
                >
                  <Github size={18} />
                </a>
                <a
                  href="https://linkedin.com/in/shindeomkar03"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-secondary border border-border hover:border-primary hover:text-primary transition-all duration-300"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href="mailto:omkartsshinde@gmail.com"
                  className="p-3 rounded-full bg-secondary border border-border hover:border-primary hover:text-primary transition-all duration-300"
                  aria-label="Email"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              © {currentYear} Omkar Shinde. Built with{" "}
              <Heart size={14} className="text-destructive fill-destructive" /> in Bengaluru
            </p>
            <p className="text-sm text-muted-foreground">
              Designed & Developed by Omkar Shinde
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
