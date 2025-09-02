import { useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { 
  Search, 
  ChevronDown, 
  ChevronUp,
  HelpCircle,
  Truck,
  Recycle,
  CreditCard,
  Settings,
  Users,
  Shield,
  MessageSquare,
  ExternalLink
} from "lucide-react";

export default function FAQ() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [openItems, setOpenItems] = useState(new Set());

  const categories = [
    { id: "all", label: "All Questions", icon: HelpCircle, count: 24 },
    { id: "getting-started", label: "Getting Started", icon: Users, count: 6 },
    { id: "pickup", label: "Pickup Services", icon: Truck, count: 8 },
    { id: "recycling", label: "Recycling", icon: Recycle, count: 5 },
    { id: "billing", label: "Billing & Payments", icon: CreditCard, count: 4 },
    { id: "technical", label: "Technical Support", icon: Settings, count: 3 },
    { id: "security", label: "Security & Privacy", icon: Shield, count: 2 }
  ];

  const faqs = [
    {
      id: 1,
      category: "getting-started",
      question: "How do I sign up for Waste2Wealth?",
      answer: "You can sign up by clicking the 'Sign Up' button on our homepage and filling out the registration form. Choose your account type (Normal User, Collector, Recycler, or Employer) based on your needs. After verification, you'll receive an email confirmation and can start using our services immediately.",
      tags: ["signup", "registration", "account"]
    },
    {
      id: 2,
      category: "getting-started",
      question: "What are the different user types available?",
      answer: "We offer four user types: 1) Normal Users - for households and individuals requesting pickup services, 2) Collectors - for waste collection professionals, 3) Recyclers - for facilities processing recyclable materials, and 4) Employers - for businesses posting waste management jobs. Each type has access to specific features tailored to their needs.",
      tags: ["user types", "account types", "roles"]
    },
    {
      id: 3,
      category: "pickup",
      question: "How do I schedule a waste pickup?",
      answer: "To schedule a pickup: 1) Log in to your account, 2) Go to the 'Request Pickup' page, 3) Fill in details about your waste type, estimated weight, and preferred pickup date/time, 4) Provide your address and any special instructions, 5) Submit the request. You'll receive confirmation once a collector is assigned.",
      tags: ["pickup", "scheduling", "request"]
    },
    {
      id: 4,
      category: "pickup",
      question: "What types of waste can be collected?",
      answer: "We collect most recyclable materials including plastic bottles and containers, paper and cardboard, metal cans and scraps, glass bottles and jars, electronic devices, and organic waste. We do not collect hazardous materials, medical waste, or large appliances. Check our recycling guide for a complete list.",
      tags: ["waste types", "recyclables", "accepted materials"]
    },
    {
      id: 5,
      category: "pickup",
      question: "How much does pickup service cost?",
      answer: "Pickup costs vary based on waste type, quantity, location, and frequency. Individual plans start at $29/month for weekly pickup, Business plans at $99/month for enhanced services, and Enterprise plans are custom-priced. One-time pickups are also available. Contact us for a personalized quote.",
      tags: ["pricing", "cost", "fees"]
    },
    {
      id: 6,
      category: "pickup",
      question: "Can I track my pickup request status?",
      answer: "Yes! Once you submit a pickup request, you can track its status in real-time through your dashboard. You'll see when a collector is assigned, when they're en route, and when the pickup is completed. You'll also receive SMS and email notifications at each stage.",
      tags: ["tracking", "status", "notifications"]
    },
    {
      id: 7,
      category: "recycling",
      question: "How do I prepare materials for recycling?",
      answer: "Clean all containers thoroughly, remove caps and labels when possible, separate materials by type (plastic, paper, metal, glass), keep materials dry and uncontaminated, and place items in provided bins or bags. Our collectors will verify materials meet recycling standards during pickup.",
      tags: ["preparation", "cleaning", "sorting"]
    },
    {
      id: 8,
      category: "recycling",
      question: "What happens to my recycled materials?",
      answer: "After collection, materials go to our sorting facility where they're separated by type and quality. Clean materials are processed and sold to manufacturers who use them to create new products. This completes the circular economy cycle and helps reduce the need for virgin materials.",
      tags: ["process", "recycling process", "materials"]
    },
    {
      id: 9,
      category: "billing",
      question: "How does billing work?",
      answer: "Billing occurs monthly for subscription plans or per-pickup for one-time services. We accept credit cards, debit cards, and digital payment methods. You'll receive an invoice via email and can view billing history in your account dashboard. Auto-pay options are available for convenience.",
      tags: ["billing", "payment", "invoices"]
    },
    {
      id: 10,
      category: "billing",
      question: "Can I cancel my subscription anytime?",
      answer: "Yes, you can cancel your subscription at any time without penalty. Cancellations take effect at the end of your current billing cycle. You'll continue to have access to services until the subscription expires. You can reactivate your account at any time.",
      tags: ["cancellation", "subscription", "refund"]
    },
    {
      id: 11,
      category: "technical",
      question: "Is there a mobile app available?",
      answer: "Yes! Our mobile app is available for both iOS and Android devices. The app includes all web features plus GPS tracking for pickups, push notifications, and offline access to your pickup history. Download it from the App Store or Google Play Store.",
      tags: ["mobile app", "download", "features"]
    },
    {
      id: 12,
      category: "technical",
      question: "I'm having trouble logging into my account",
      answer: "If you can't log in, try resetting your password using the 'Forgot Password' link. Ensure you're using the correct email address. Clear your browser cache and cookies if problems persist. If you're still having issues, contact our support team for assistance.",
      tags: ["login", "password", "troubleshooting"]
    },
    {
      id: 13,
      category: "security",
      question: "How is my personal information protected?",
      answer: "We use industry-standard encryption to protect your data in transit and at rest. Your payment information is processed through secure, PCI-compliant systems. We never share your personal information with third parties without your consent. Read our Privacy Policy for detailed information.",
      tags: ["security", "privacy", "data protection"]
    },
    {
      id: 14,
      category: "getting-started",
      question: "Do you offer services in my area?",
      answer: "We currently serve 500+ cities across multiple countries. Enter your zip code on our homepage to check availability in your area. We're constantly expanding our service areas. If we're not in your area yet, join our waitlist to be notified when we arrive.",
      tags: ["coverage", "areas", "availability"]
    },
    {
      id: 15,
      category: "pickup",
      question: "What if I need to cancel or reschedule a pickup?",
      answer: "You can cancel or reschedule pickups up to 24 hours before the scheduled time through your dashboard or by calling customer service. Last-minute cancellations may incur a small fee. Emergency rescheduling is available for urgent situations.",
      tags: ["cancel", "reschedule", "changes"]
    },
    {
      id: 16,
      category: "recycling",
      question: "Can I earn money from recycling?",
      answer: "Yes! Through our rewards program, you earn points for every pickup that can be redeemed for cash, discounts, or donations to environmental charities. High-value materials like electronics and metals may qualify for direct payment. Check your dashboard for current rates.",
      tags: ["rewards", "money", "earnings"]
    }
  ];

  const toggleItem = (id) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(id)) {
      newOpenItems.delete(id);
    } else {
      newOpenItems.add(id);
    }
    setOpenItems(newOpenItems);
  };

  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = selectedCategory === "all" || faq.category === selectedCategory;
    const matchesSearch = searchTerm === "" || 
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  const quickLinks = [
    { icon: Truck, title: "Schedule Pickup", description: "Request waste collection", href: "/dashboard/pickup" },
    { icon: Recycle, title: "Recycling Guide", description: "Learn what can be recycled", href: "/recycle" },
    { icon: MessageSquare, title: "Contact Support", description: "Get help from our team", href: "/contact" },
    { icon: Users, title: "Community Forum", description: "Connect with other users", href: "/community" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Frequently Asked <span className="text-primary">Questions</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Find answers to common questions about our waste management services. 
              Can't find what you're looking for? Our support team is here to help.
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search frequently asked questions..."
                className="pl-12 pr-4 py-4 text-lg"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                data-testid="search-input"
              />
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-8 px-4 bg-muted/50">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? "default" : "outline"}
                    size="sm"
                    className="flex items-center space-x-2"
                    onClick={() => setSelectedCategory(category.id)}
                    data-testid={`category-${category.id}`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{category.label}</span>
                    <Badge variant="secondary" className="text-xs">
                      {category.count}
                    </Badge>
                  </Button>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ Content */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            {filteredFaqs.length === 0 ? (
              <Card className="text-center py-12">
                <CardContent>
                  <HelpCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-foreground mb-2">No Questions Found</h3>
                  <p className="text-muted-foreground mb-6">
                    We couldn't find any questions matching your search. Try different keywords or browse all categories.
                  </p>
                  <Button onClick={() => setSearchTerm("")} data-testid="clear-search">
                    Clear Search
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {filteredFaqs.map((faq) => (
                  <Card key={faq.id} className="overflow-hidden" data-testid={`faq-${faq.id}`}>
                    <Collapsible open={openItems.has(faq.id)} onOpenChange={() => toggleItem(faq.id)}>
                      <CollapsibleTrigger asChild>
                        <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-left text-lg">{faq.question}</CardTitle>
                            {openItems.has(faq.id) ? (
                              <ChevronUp className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                            ) : (
                              <ChevronDown className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                            )}
                          </div>
                          <div className="flex flex-wrap gap-2 mt-2">
                            {faq.tags.slice(0, 3).map((tag, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </CardHeader>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <CardContent className="pt-0">
                          <p className="text-muted-foreground leading-relaxed">
                            {faq.answer}
                          </p>
                        </CardContent>
                      </CollapsibleContent>
                    </Collapsible>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Quick Links */}
        <section className="py-16 px-4 bg-muted/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Need More Help?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Explore these helpful resources or get in touch with our support team.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {quickLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <Card key={index} className="group hover:shadow-lg transition-shadow cursor-pointer" data-testid={`quick-link-${index}`}>
                    <CardContent className="pt-6 text-center">
                      <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {link.title}
                      </h3>
                      <p className="text-muted-foreground text-sm mb-4">{link.description}</p>
                      <Button variant="ghost" size="sm" className="group-hover:translate-x-1 transition-transform">
                        Get Started
                        <ExternalLink className="h-3 w-3 ml-1" />
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact Support CTA */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="pt-8">
                <MessageSquare className="h-12 w-12 text-primary mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-foreground mb-4">Still Have Questions?</h2>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Our friendly support team is here to help you with any questions not covered in our FAQ. 
                  Get personalized assistance within 24 hours.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" data-testid="contact-support-button">
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Contact Support
                  </Button>
                  <Button variant="outline" size="lg" data-testid="live-chat-button">
                    Start Live Chat
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
