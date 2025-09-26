import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Zap, Users, Target } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: Code,
      title: "Cutting-Edge Technology",
      description: "We use the latest technologies and frameworks to build scalable, performant solutions."
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Our optimized development process delivers results quickly without compromising quality."
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Our diverse team of specialists brings years of experience in modern development."
    },
    {
      icon: Target,
      title: "Results Focused",
      description: "Every project is designed to achieve measurable business outcomes and ROI."
    }
  ];

  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4" data-testid="badge-about">
              About InnovateTech
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Building the Future with
              <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent ml-3">
                Innovation
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Founded in 2025, InnovateTech is at the forefront of digital transformation. 
              We combine creativity with technical expertise to deliver solutions that not only meet today's needs 
              but anticipate tomorrow's challenges.
            </p>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Left Column - Story */}
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-6">Our Story</h3>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  We started with a simple belief: technology should empower businesses, not complicate them. 
                  Today, we're a team of passionate developers, designers, and strategists who turn complex 
                  challenges into elegant solutions.
                </p>
                <p>
                  Our approach combines the latest in AI, cloud computing, and modern web technologies to 
                  create experiences that users love and businesses depend on. From startups to enterprises, 
                  we've helped companies across industries achieve their digital transformation goals.
                </p>
                <p>
                  Every line of code we write, every design we create, and every strategy we develop is 
                  focused on one thing: your success.
                </p>
              </div>
            </div>

            {/* Right Column - Mission & Vision */}
            <div className="space-y-8">
              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <h4 className="text-xl font-semibold text-foreground mb-4">Our Mission</h4>
                  <p className="text-muted-foreground">
                    To democratize cutting-edge technology by making it accessible, understandable, 
                    and actionable for businesses of all sizes.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-elevate">
                <CardContent className="p-6">
                  <h4 className="text-xl font-semibold text-foreground mb-4">Our Vision</h4>
                  <p className="text-muted-foreground">
                    A world where every business can leverage the power of modern technology to 
                    create meaningful impact and drive sustainable growth.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="hover-elevate" data-testid={`card-feature-${index}`}>
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="text-lg font-semibold text-foreground mb-3">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}