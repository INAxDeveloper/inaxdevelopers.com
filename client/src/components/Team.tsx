import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Github, Linkedin, Twitter } from "lucide-react";
import teamImage from "@assets/generated_images/Professional_team_photo_31184f4f.png";

export default function Team() {
  // Todo: remove mock functionality - replace with real team data
  const teamMembers = [
    {
      name: "Sarah Chen",
      role: "CEO & Founder",
      bio: "Visionary leader with 10+ years in tech startups and enterprise software.",
      avatar: "SC",
      skills: ["Strategy", "Leadership", "Product Vision"]
    },
    {
      name: "Marcus Rodriguez",
      role: "CTO",
      bio: "Full-stack architect specializing in scalable cloud solutions and AI integration.",
      avatar: "MR",
      skills: ["Cloud Architecture", "AI/ML", "DevOps"]
    },
    {
      name: "Emma Thompson",
      role: "Lead Designer",
      bio: "Creative designer focused on user experience and modern interface design.",
      avatar: "ET",
      skills: ["UI/UX Design", "Prototyping", "Design Systems"]
    },
    {
      name: "David Kim",
      role: "Senior Developer",
      bio: "Frontend specialist with expertise in React, TypeScript, and modern web technologies.",
      avatar: "DK",
      skills: ["React", "TypeScript", "Performance"]
    }
  ];

  const handleSocialClick = (platform: string, member: string) => {
    console.log(`Opening ${platform} for ${member}`);
  };

  return (
    <section id="team" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4" data-testid="badge-team">
              Our Team
            </Badge>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Meet the
              <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent ml-3">
                Innovators
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Our diverse team of experts brings together years of experience in technology, 
              design, and business strategy to deliver exceptional results.
            </p>
          </div>

          {/* Team Photo */}
          <div className="mb-16">
            <div className="relative rounded-2xl overflow-hidden">
              <img 
                src={teamImage} 
                alt="InnovateTech team in modern office environment" 
                className="w-full h-64 md:h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent"></div>
            </div>
          </div>

          {/* Team Members Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {teamMembers.map((member, index) => (
              <Card key={index} className="hover-elevate group" data-testid={`card-team-member-${index}`}>
                <CardContent className="p-6 text-center">
                  <Avatar className="w-20 h-20 mx-auto mb-4">
                    <AvatarImage src="" alt={member.name} />
                    <AvatarFallback className="text-lg font-semibold bg-primary/10 text-primary">
                      {member.avatar}
                    </AvatarFallback>
                  </Avatar>
                  
                  <h3 className="text-xl font-semibold text-foreground mb-1">{member.name}</h3>
                  <p className="text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {member.bio}
                  </p>
                  
                  {/* Skills */}
                  <div className="flex flex-wrap gap-1 mb-4 justify-center">
                    {member.skills.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  
                  {/* Social Links */}
                  <div className="flex justify-center space-x-2">
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={() => handleSocialClick('LinkedIn', member.name)}
                      data-testid={`button-linkedin-${index}`}
                    >
                      <Linkedin className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={() => handleSocialClick('GitHub', member.name)}
                      data-testid={`button-github-${index}`}
                    >
                      <Github className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={() => handleSocialClick('Twitter', member.name)}
                      data-testid={`button-twitter-${index}`}
                    >
                      <Twitter className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Values Section */}
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover-elevate">
              <CardContent className="p-6 text-center">
                <h4 className="text-xl font-semibold text-foreground mb-4">Innovation First</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  We stay ahead of technology trends and constantly explore new solutions 
                  to solve complex problems.
                </p>
              </CardContent>
            </Card>
            
            <Card className="hover-elevate">
              <CardContent className="p-6 text-center">
                <h4 className="text-xl font-semibold text-foreground mb-4">Quality Driven</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Every project meets our high standards for code quality, performance, 
                  and user experience.
                </p>
              </CardContent>
            </Card>
            
            <Card className="hover-elevate">
              <CardContent className="p-6 text-center">
                <h4 className="text-xl font-semibold text-foreground mb-4">Client Success</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Your success is our success. We're committed to delivering results 
                  that exceed expectations.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}