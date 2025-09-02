import { Link } from "wouter";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Recycle, Users, Truck, Leaf, TrendingUp, Award } from "lucide-react";

export default function Home() {
  const stats = [
    { icon: Recycle, value: "25,000+", label: "Tons Recycled", color: "text-primary" },
    { icon: Users, value: "5,000+", label: "Active Users", color: "text-accent" },
    { icon: Truck, value: "15,000+", label: "Pickups Completed", color: "text-primary" },
    { icon: Leaf, value: "500+", label: "Cities Served", color: "text-accent" },
  ];

  const features = [
    {
      icon: Recycle,
      title: "Smart Waste Collection",
      description: "AI-powered routing and scheduling for efficient waste pickup and processing.",
    },
    {
      icon: TrendingUp,
      title: "Real-time Analytics",
      description: "Track your environmental impact with detailed analytics and reporting.",
    },
    {
      icon: Award,
      title: "Reward System",
      description: "Earn points and rewards for sustainable waste management practices.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="relative py-20 px-4">
          <div 
            className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl mx-4"
            style={{
              backgroundImage: "linear-gradient(rgba(34, 197, 94, 0.1), rgba(251, 146, 60, 0.1)), url('https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&h=400')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div className="relative max-w-7xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Turn Waste Into <span className="text-primary">Wealth</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Professional waste management system connecting collectors, recyclers, and communities for a sustainable future.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild data-testid="get-started-button">
                <Link href="/signup">Get Started</Link>
              </Button>
              <Button variant="outline" size="lg" asChild data-testid="learn-more-button">
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <Card key={index} className="text-center" data-testid={`stat-${index}`}>
                    <CardContent className="pt-6">
                      <div className={`w-12 h-12 mx-auto mb-4 rounded-lg flex items-center justify-center ${stat.color === "text-primary" ? "bg-primary/10" : "bg-accent/10"}`}>
                        <Icon className={`h-6 w-6 ${stat.color}`} />
                      </div>
                      <div className="text-2xl font-bold text-foreground mb-2">{stat.value}</div>
                      <div className="text-muted-foreground">{stat.label}</div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 px-4 bg-muted/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Why Choose Waste2Wealth?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Our comprehensive platform makes waste management efficient, profitable, and environmentally friendly.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Card key={index} className="text-center" data-testid={`feature-${index}`}>
                    <CardContent className="pt-6">
                      <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                        <Icon className="h-8 w-8" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Make a Difference?</h2>
            <p className="text-muted-foreground mb-8">
              Join thousands of users who are already turning their waste into wealth while protecting the environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild data-testid="join-now-button">
                <Link href="/signup">Join Now</Link>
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
