import { Button } from "@/components/ui/button";
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Mail,
  ArrowUp
} from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSocialClick = (platform: string) => {
    console.log(`Opening ${platform}`);
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-6">
        {/* Main Footer Content */}
        <div className="py-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-chart-2 rounded-lg"></div>
                <span className="text-xl font-bold text-foreground">InnovateTech</span>
              </div>
              <p className="text-muted-foreground mb-6 max-w-md leading-relaxed">
                Leading technology company delivering innovative solutions with cutting-edge 
                design and development services. Transform your business with modern tech solutions.
              </p>
              <div className="flex space-x-2">
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={() => handleSocialClick('GitHub')}
                  data-testid="button-footer-github"
                >
                  <Github className="h-4 w-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={() => handleSocialClick('LinkedIn')}
                  data-testid="button-footer-linkedin"
                >
                  <Linkedin className="h-4 w-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={() => handleSocialClick('Twitter')}
                  data-testid="button-footer-twitter"
                >
                  <Twitter className="h-4 w-4" />
                </Button>
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={() => handleSocialClick('Email')}
                  data-testid="button-footer-email"
                >
                  <Mail className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Navigation Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Navigation</h4>
              <div className="space-y-3">
                <button 
                  onClick={() => scrollToSection('hero')}
                  className="block text-muted-foreground hover:text-primary transition-colors text-left"
                  data-testid="footer-nav-home"
                >
                  Home
                </button>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="block text-muted-foreground hover:text-primary transition-colors text-left"
                  data-testid="footer-nav-about"
                >
                  About
                </button>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="block text-muted-foreground hover:text-primary transition-colors text-left"
                  data-testid="footer-nav-services"
                >
                  Services
                </button>
                <button 
                  onClick={() => scrollToSection('team')}
                  className="block text-muted-foreground hover:text-primary transition-colors text-left"
                  data-testid="footer-nav-team"
                >
                  Team
                </button>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="block text-muted-foreground hover:text-primary transition-colors text-left"
                  data-testid="footer-nav-contact"
                >
                  Contact
                </button>
              </div>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Services</h4>
              <div className="space-y-3">
                <div className="text-muted-foreground">Web Development</div>
                <div className="text-muted-foreground">Mobile Apps</div>
                <div className="text-muted-foreground">AI Integration</div>
                <div className="text-muted-foreground">Cloud Solutions</div>
                <div className="text-muted-foreground">Consulting</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-border/50">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-muted-foreground">
              © {currentYear} InnovateTech. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-6">
              <button className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </button>
              <button className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Terms of Service
              </button>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={scrollToTop}
                data-testid="button-scroll-to-top"
              >
                <ArrowUp className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}