import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { 
  Truck, 
  Recycle, 
  Factory, 
  Users, 
  BarChart3,
  Shield,
  Clock,
  Award,
  CheckCircle,
  ArrowRight
} from "lucide-react";

export default function Services() {
  const mainServices = [
    {
      icon: Truck,
      title: "Waste Collection",
      description: "Professional waste pickup services with scheduled routes and on-demand collection.",
      features: ["Scheduled pickups", "Emergency collection", "Route optimization", "Real-time tracking"],
      color: "primary"
    },
    {
      icon: Recycle,
      title: "Recycling Solutions",
      description: "Advanced recycling processes that transform waste into valuable materials.",
      features: ["Material sorting", "Processing technology", "Quality assurance", "Market integration"],
      color: "accent"
    },
    {
      icon: Factory,
      title: "Industrial Waste Management",
      description: "Specialized services for industrial and commercial waste disposal needs.",
      features: ["Hazardous waste handling", "Compliance management", "Volume discounts", "Custom solutions"],
      color: "primary"
    },
    {
      icon: Users,
      title: "Community Programs",
      description: "Educational and engagement programs to promote sustainable waste practices.",
      features: ["Educational workshops", "Community events", "School programs", "Awareness campaigns"],
      color: "accent"
    }
  ];

  const additionalServices = [
    {
      icon: BarChart3,
      title: "Analytics & Reporting",
      description: "Comprehensive data insights to optimize your waste management strategy."
    },
    {
      icon: Shield,
      title: "Compliance Support",
      description: "Ensure regulatory compliance with our expert guidance and documentation."
    },
    {
      icon: Clock,
      title: "24/7 Support",
      description: "Round-the-clock customer support for all your waste management needs."
    },
    {
      icon: Award,
      title: "Certification Programs",
      description: "Get certified for sustainable waste management practices."
    }
  ];

  const benefits = [
    "Reduce environmental impact",
    "Cost-effective solutions",
    "Regulatory compliance",
    "Improved efficiency",
    "Community engagement",
    "Data-driven insights"
  ];

  const pricingPlans = [
    {
      name: "Individual",
      price: "$29",
      period: "/month",
      description: "Perfect for households and small businesses",
      features: [
        "Weekly pickup service",
        "Basic recycling support",
        "Mobile app access",
        "Customer support"
      ]
    },
    {
      name: "Business",
      price: "$99",
      period: "/month",
      description: "Ideal for medium businesses and organizations",
      features: [
        "Twice-weekly pickup",
        "Advanced recycling",
        "Analytics dashboard",
        "Priority support",
        "Compliance reporting"
      ],
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "Tailored solutions for large organizations",
      features: [
        "Custom pickup schedule",
        "Industrial waste handling",
        "Dedicated account manager",
        "API integration",
        "Custom reporting",
        "Training programs"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Our <span className="text-primary">Services</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Comprehensive waste management solutions designed to meet the unique needs 
              of individuals, businesses, and communities.
            </p>
            <Button size="lg" asChild data-testid="get-quote-button">
              <Link href="/contact">Get a Quote</Link>
            </Button>
          </div>
        </section>

        {/* Main Services */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Core Services</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Complete waste management solutions from collection to recycling.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {mainServices.map((service, index) => {
                const Icon = service.icon;
                return (
                  <Card key={index} className="group hover:shadow-lg transition-shadow" data-testid={`service-${index}`}>
                    <CardHeader>
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                          service.color === 'primary' ? 'bg-primary/10 text-primary' : 'bg-accent/10 text-accent'
                        }`}>
                          <Icon className="h-6 w-6" />
                        </div>
                        <CardTitle className="text-xl">{service.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-6">{service.description}</p>
                      <div className="space-y-2">
                        {service.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                            <span className="text-sm text-foreground">{feature}</span>
                          </div>
                        ))}
                      </div>
                      <Button 
                        variant="ghost" 
                        className="mt-6 group-hover:translate-x-1 transition-transform"
                        asChild
                      >
                        <Link href="/contact">
                          Learn More <ArrowRight className="h-4 w-4 ml-2" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Additional Services */}
        <section className="py-16 px-4 bg-muted/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Additional Services</h2>
              <p className="text-muted-foreground">
                Supporting services to enhance your waste management experience.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {additionalServices.map((service, index) => {
                const Icon = service.icon;
                return (
                  <Card key={index} className="text-center" data-testid={`additional-service-${index}`}>
                    <CardContent className="pt-6">
                      <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">{service.title}</h3>
                      <p className="text-muted-foreground text-sm">{service.description}</p>
                    </CardContent>
                  </Card>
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
                <h2 className="text-3xl font-bold text-foreground mb-6">Why Choose Our Services?</h2>
                <p className="text-muted-foreground mb-8">
                  Our comprehensive approach to waste management delivers measurable benefits 
                  for your organization and the environment.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center space-x-2" data-testid={`benefit-${index}`}>
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&w=600&h=400&fit=crop"
                  alt="Waste management benefits"
                  className="rounded-lg shadow-lg w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="py-16 px-4 bg-muted/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Service Plans</h2>
              <p className="text-muted-foreground">
                Choose the plan that best fits your waste management needs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {pricingPlans.map((plan, index) => (
                <Card 
                  key={index} 
                  className={`relative ${plan.popular ? 'ring-2 ring-primary' : ''}`}
                  data-testid={`pricing-plan-${index}`}
                >
                  {plan.popular && (
                    <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary">
                      Most Popular
                    </Badge>
                  )}
                  <CardHeader className="text-center">
                    <CardTitle className="text-xl">{plan.name}</CardTitle>
                    <div className="mt-4">
                      <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                      <span className="text-muted-foreground">{plan.period}</span>
                    </div>
                    <p className="text-muted-foreground text-sm mt-2">{plan.description}</p>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                          <span className="text-sm text-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button 
                      className="w-full" 
                      variant={plan.popular ? "default" : "outline"}
                      asChild
                    >
                      <Link href="/contact">
                        {plan.name === "Enterprise" ? "Contact Sales" : "Get Started"}
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Get Started?</h2>
            <p className="text-muted-foreground mb-8">
              Contact us today to discuss your waste management needs and find the perfect solution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild data-testid="contact-sales-button">
                <Link href="/contact">Contact Sales</Link>
              </Button>
              <Button variant="outline" size="lg" asChild data-testid="view-demo-button">
                <Link href="/signup">View Demo</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
