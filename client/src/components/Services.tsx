import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Globe, 
  Smartphone, 
  Brain, 
  Cloud, 
  Shield, 
  BarChart3,
  ArrowRight 
} from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Globe,
      title: "Web Development",
      description: "Modern, responsive websites and web applications built with the latest frameworks.",
      features: ["React & Next.js", "TypeScript", "Responsive Design", "SEO Optimized"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Smartphone,
      title: "Mobile Development",
      description: "Native and cross-platform mobile applications for iOS and Android.",
      features: ["React Native", "Flutter", "Native iOS/Android", "App Store Publishing"],
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Brain,
      title: "AI Integration",
      description: "Intelligent features powered by machine learning and artificial intelligence.",
      features: ["ChatGPT Integration", "Custom AI Models", "Data Analytics", "Automation"],
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Cloud,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and deployment strategies for modern applications.",
      features: ["AWS & Azure", "Docker & Kubernetes", "CI/CD Pipelines", "Auto Scaling"],
      color: "from-orange-500 to-red-500"
    },
    {
      icon: Shield,
      title: "Cybersecurity",
      description: "Comprehensive security audits and implementation of best practices.",
      features: ["Security Audits", "Penetration Testing", "Compliance", "Data Protection"],
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: BarChart3,
      title: "Analytics & Insights",
      description: "Data-driven insights and analytics to optimize your business performance.",
      features: ["Custom Dashboards", "Real-time Analytics", "Business Intelligence", "Reports"],
      color: "from-teal-500 to-blue-500"
    }
  ];

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="py-24">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4" data-testid="badge-services">
              Our Services
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Comprehensive
              <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent ml-3">
                Tech Solutions
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              From concept to deployment, we offer end-to-end technology services that help 
              your business stay ahead of the curve in an ever-evolving digital landscape.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {services.map((service, index) => (
              <Card key={index} className="hover-elevate group" data-testid={`card-service-${index}`}>
                <CardHeader>
                  <div className={`w-12 h-12 bg-gradient-to-r ${service.color} rounded-lg flex items-center justify-center mb-4`}>
                    <service.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <Card className="bg-gradient-to-r from-primary/5 to-chart-2/5 border-primary/20">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Ready to Transform Your Business?
                </h3>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Let's discuss how our expertise can help you achieve your goals. 
                  Get a free consultation and project estimate today.
                </p>
                <Button 
                  size="lg" 
                  onClick={scrollToContact}
                  className="group"
                  data-testid="button-get-consultation"
                >
                  Get Free Consultation
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}