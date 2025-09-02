import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  Recycle, 
  Users, 
  Target, 
  Heart, 
  Award, 
  Globe,
  Truck,
  Factory,
  Leaf
} from "lucide-react";

export default function About() {
  const values = [
    {
      icon: Heart,
      title: "Sustainability",
      description: "We're committed to creating a sustainable future through innovative waste management solutions."
    },
    {
      icon: Users,
      title: "Community",
      description: "Building stronger communities by connecting people who care about environmental responsibility."
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Delivering exceptional service and results in every aspect of waste management."
    },
    {
      icon: Globe,
      title: "Global Impact",
      description: "Making a positive environmental impact that extends beyond local communities."
    }
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "CEO & Founder",
      description: "Environmental engineer with 15+ years in sustainable technology.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Michael Chen",
      role: "CTO",
      description: "Tech innovator specializing in waste management automation.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&w=150&h=150&fit=crop&crop=face"
    },
    {
      name: "Emma Rodriguez",
      role: "Head of Operations",
      description: "Operations expert with expertise in sustainable logistics.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&w=150&h=150&fit=crop&crop=face"
    }
  ];

  const milestones = [
    { year: "2020", event: "Waste2Wealth founded", icon: Recycle },
    { year: "2021", event: "First 1,000 users onboarded", icon: Users },
    { year: "2022", event: "10,000 tons of waste recycled", icon: Factory },
    { year: "2023", event: "Expanded to 100+ cities", icon: Globe },
    { year: "2024", event: "Carbon neutral operations", icon: Leaf }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              About <span className="text-primary">Waste2Wealth</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              We're revolutionizing waste management by connecting communities, collectors, and recyclers 
              in a sustainable ecosystem that turns environmental challenges into economic opportunities.
            </p>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16 px-4 bg-muted/50">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <Card data-testid="mission-card">
                <CardContent className="pt-8">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-primary/10 text-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Target className="h-8 w-8" />
                    </div>
                    <h2 className="text-2xl font-bold text-foreground">Our Mission</h2>
                  </div>
                  <p className="text-muted-foreground text-center leading-relaxed">
                    To create a world where waste is viewed as a valuable resource, enabling communities 
                    to build sustainable livelihoods while protecting our planet for future generations.
                  </p>
                </CardContent>
              </Card>

              <Card data-testid="vision-card">
                <CardContent className="pt-8">
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-accent/10 text-accent rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Globe className="h-8 w-8" />
                    </div>
                    <h2 className="text-2xl font-bold text-foreground">Our Vision</h2>
                  </div>
                  <p className="text-muted-foreground text-center leading-relaxed">
                    A circular economy where every piece of waste finds new purpose, creating wealth 
                    for communities while achieving zero waste to landfill globally.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Our Values</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                The principles that guide everything we do in building a sustainable future.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <Card key={index} className="text-center" data-testid={`value-${index}`}>
                    <CardContent className="pt-6">
                      <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                      <p className="text-muted-foreground text-sm">{value.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-16 px-4 bg-muted/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Meet Our Team</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Passionate professionals dedicated to creating a sustainable future.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <Card key={index} className="text-center" data-testid={`team-member-${index}`}>
                  <CardContent className="pt-6">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                    />
                    <h3 className="text-lg font-semibold text-foreground mb-1">{member.name}</h3>
                    <p className="text-primary font-medium mb-2">{member.role}</p>
                    <p className="text-muted-foreground text-sm">{member.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Our Journey</h2>
              <p className="text-muted-foreground">
                Key milestones in our mission to transform waste management.
              </p>
            </div>

            <div className="space-y-8">
              {milestones.map((milestone, index) => {
                const Icon = milestone.icon;
                return (
                  <div key={index} className="flex items-center space-x-6" data-testid={`milestone-${index}`}>
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                        <Icon className="h-6 w-6" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-4">
                        <span className="text-primary font-bold text-lg">{milestone.year}</span>
                        <span className="text-foreground font-medium">{milestone.event}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 bg-primary/5">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Join Our Mission</h2>
            <p className="text-muted-foreground mb-8">
              Be part of the solution. Together, we can create a sustainable future for all.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild data-testid="join-button">
                <Link href="/signup">Join Waste2Wealth</Link>
              </Button>
              <Button variant="outline" size="lg" asChild data-testid="contact-button">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
