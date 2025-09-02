import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { 
  Recycle as RecycleIcon, 
  Package, 
  Newspaper, 
  Smartphone, 
  Car,
  Lightbulb,
  CheckCircle,
  XCircle,
  AlertTriangle,
  ArrowRight,
  Download
} from "lucide-react";

export default function Recycle() {
  const recycleCategories = [
    {
      icon: Package,
      title: "Plastic & Glass",
      description: "Bottles, containers, and packaging materials",
      accepts: ["Plastic bottles", "Glass jars", "Food containers", "Beverage bottles"],
      rejects: ["Broken glass", "Plastic bags", "Styrofoam", "Ceramic items"],
      tips: "Clean containers before disposal. Remove caps and labels when possible.",
      color: "primary"
    },
    {
      icon: Newspaper,
      title: "Paper & Cardboard",
      description: "Newspapers, magazines, boxes, and office paper",
      accepts: ["Newspapers", "Magazines", "Cardboard boxes", "Office paper"],
      rejects: ["Wax-coated paper", "Paper towels", "Dirty pizza boxes", "Shredded paper"],
      tips: "Keep paper dry and clean. Flatten cardboard boxes to save space.",
      color: "accent"
    },
    {
      icon: Smartphone,
      title: "Electronics",
      description: "Computers, phones, and electronic devices",
      accepts: ["Smartphones", "Computers", "TVs", "Small appliances"],
      rejects: ["Broken screens", "Batteries (separate)", "CRT monitors", "Large appliances"],
      tips: "Remove personal data before recycling. Consider donating working devices.",
      color: "primary"
    },
    {
      icon: Car,
      title: "Metal & Automotive",
      description: "Aluminum cans, steel items, and automotive parts",
      accepts: ["Aluminum cans", "Steel cans", "Scrap metal", "Car batteries"],
      rejects: ["Paint cans", "Aerosol cans", "Propane tanks", "Motor oil containers"],
      tips: "Clean metal items. Separate different types of metals when possible.",
      color: "accent"
    }
  ];

  const recyclingProcess = [
    {
      step: 1,
      title: "Collection",
      description: "Items are collected from households and businesses through our pickup service.",
      icon: RecycleIcon
    },
    {
      step: 2,
      title: "Sorting",
      description: "Materials are sorted by type and quality at our processing facility.",
      icon: CheckCircle
    },
    {
      step: 3,
      title: "Processing",
      description: "Items are cleaned, processed, and prepared for manufacturing.",
      icon: RecycleIcon
    },
    {
      step: 4,
      title: "Manufacturing",
      description: "Recycled materials become new products, completing the cycle.",
      icon: Lightbulb
    }
  ];

  const benefits = [
    "Reduces landfill waste by up to 70%",
    "Conserves natural resources",
    "Saves energy in manufacturing",
    "Creates jobs in green industries",
    "Reduces greenhouse gas emissions",
    "Protects wildlife and ecosystems"
  ];

  const stats = [
    { number: "75%", label: "of waste can be recycled", icon: RecycleIcon },
    { number: "2,000x", label: "less energy than new materials", icon: Lightbulb },
    { number: "500", label: "years for plastic to decompose", icon: AlertTriangle },
    { number: "1M", label: "jobs created in recycling industry", icon: CheckCircle }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              <span className="text-primary">Recycle</span> Smart
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Learn how to recycle properly and make a positive impact on the environment. 
              Every item recycled correctly helps build a sustainable future.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild data-testid="recycling-guide-button">
                <Link href="#guide">Recycling Guide</Link>
              </Button>
              <Button variant="outline" size="lg" data-testid="download-guide-button">
                <Download className="h-4 w-4 mr-2" />
                Download Guide
              </Button>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 px-4 bg-muted/50">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <Card key={index} className="text-center" data-testid={`stat-${index}`}>
                    <CardContent className="pt-6">
                      <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="text-2xl font-bold text-foreground mb-2">{stat.number}</div>
                      <div className="text-muted-foreground text-sm">{stat.label}</div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Recycling Categories */}
        <section id="guide" className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">What Can You Recycle?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Understanding what can and cannot be recycled is key to effective waste management.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {recycleCategories.map((category, index) => {
                const Icon = category.icon;
                return (
                  <Card key={index} className="group hover:shadow-lg transition-shadow" data-testid={`category-${index}`}>
                    <CardHeader>
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                          category.color === 'primary' ? 'bg-primary/10 text-primary' : 'bg-accent/10 text-accent'
                        }`}>
                          <Icon className="h-6 w-6" />
                        </div>
                        <div>
                          <CardTitle className="text-xl">{category.title}</CardTitle>
                          <p className="text-muted-foreground text-sm">{category.description}</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Accepts */}
                      <div>
                        <h4 className="font-semibold text-foreground mb-3 flex items-center">
                          <CheckCircle className="h-4 w-4 text-primary mr-2" />
                          Accepts
                        </h4>
                        <div className="grid grid-cols-2 gap-2">
                          {category.accepts.map((item, itemIndex) => (
                            <div key={itemIndex} className="flex items-center space-x-2">
                              <CheckCircle className="h-3 w-3 text-primary flex-shrink-0" />
                              <span className="text-sm text-foreground">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Rejects */}
                      <div>
                        <h4 className="font-semibold text-foreground mb-3 flex items-center">
                          <XCircle className="h-4 w-4 text-destructive mr-2" />
                          Does Not Accept
                        </h4>
                        <div className="grid grid-cols-2 gap-2">
                          {category.rejects.map((item, itemIndex) => (
                            <div key={itemIndex} className="flex items-center space-x-2">
                              <XCircle className="h-3 w-3 text-destructive flex-shrink-0" />
                              <span className="text-sm text-muted-foreground">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Tips */}
                      <div className="bg-muted/50 p-4 rounded-lg">
                        <h4 className="font-semibold text-foreground mb-2 flex items-center">
                          <Lightbulb className="h-4 w-4 text-accent mr-2" />
                          Pro Tip
                        </h4>
                        <p className="text-sm text-muted-foreground">{category.tips}</p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Recycling Process */}
        <section className="py-16 px-4 bg-muted/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">How Recycling Works</h2>
              <p className="text-muted-foreground">
                Follow the journey of your recyclables from collection to new products.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {recyclingProcess.map((process, index) => {
                const Icon = process.icon;
                return (
                  <div key={index} className="text-center" data-testid={`process-${index}`}>
                    <div className="relative mb-6">
                      <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4">
                        <Icon className="h-8 w-8" />
                      </div>
                      <Badge className="absolute -top-2 -right-2 bg-accent">
                        {process.step}
                      </Badge>
                      {index < recyclingProcess.length - 1 && (
                        <ArrowRight className="hidden lg:block absolute top-6 -right-8 h-6 w-6 text-muted-foreground" />
                      )}
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{process.title}</h3>
                    <p className="text-muted-foreground text-sm">{process.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">Environmental Benefits</h2>
                <p className="text-muted-foreground mb-8">
                  Recycling creates significant positive impacts on our environment and economy.
                </p>
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center space-x-3" data-testid={`benefit-${index}`}>
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?ixlib=rb-4.0.3&w=600&h=400&fit=crop"
                  alt="Environmental benefits of recycling"
                  className="rounded-lg shadow-lg w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4 bg-primary/5">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Start Recycling Today</h2>
            <p className="text-muted-foreground mb-8">
              Join thousands of users who are making a difference through proper recycling practices.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild data-testid="schedule-pickup-button">
                <Link href="/dashboard/pickup">Schedule Pickup</Link>
              </Button>
              <Button variant="outline" size="lg" asChild data-testid="learn-more-button">
                <Link href="/contact">Get Help</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
