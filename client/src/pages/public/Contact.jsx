import { useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Send,
  MessageSquare,
  Users,
  Building,
  Globe
} from "lucide-react";
import Swal from "sweetalert2";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    category: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const contactInfo = [
    {
      icon: MapPin,
      title: "Headquarters",
      details: ["123 Green Street", "Eco City, EC 12345", "United States"],
      color: "primary"
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["+1 (555) 123-4567", "+1 (555) 123-4568"],
      color: "accent"
    },
    {
      icon: Mail,
      title: "Email",
      details: ["info@waste2wealth.com", "support@waste2wealth.com"],
      color: "primary"
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Monday - Friday: 8:00 AM - 6:00 PM", "Saturday: 9:00 AM - 4:00 PM", "Sunday: Closed"],
      color: "accent"
    }
  ];

  const officeLocations = [
    {
      city: "New York",
      address: "456 Broadway Ave, NY 10001",
      phone: "+1 (555) 234-5678",
      manager: "John Smith"
    },
    {
      city: "Los Angeles",
      address: "789 Sunset Blvd, CA 90028", 
      phone: "+1 (555) 345-6789",
      manager: "Sarah Johnson"
    },
    {
      city: "Chicago",
      address: "321 Michigan Ave, IL 60601",
      phone: "+1 (555) 456-7890",
      manager: "Michael Chen"
    }
  ];

  const categories = [
    { value: "general", label: "General Inquiry" },
    { value: "support", label: "Technical Support" },
    { value: "billing", label: "Billing & Payments" },
    { value: "partnership", label: "Partnership Opportunities" },
    { value: "media", label: "Media & Press" },
    { value: "careers", label: "Careers" }
  ];

  const faqs = [
    {
      question: "How do I schedule a pickup?",
      answer: "You can schedule a pickup through our mobile app, website, or by calling our customer service line."
    },
    {
      question: "What types of waste do you accept?",
      answer: "We accept most recyclable materials including plastic, paper, metal, glass, and electronics. Check our recycling guide for details."
    },
    {
      question: "How are pickup fees calculated?",
      answer: "Fees are based on the type and amount of waste, pickup frequency, and your location. Contact us for a custom quote."
    }
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (error) setError("");
  };

  const handleSelectChange = (name, value) => {
    setFormData({
      ...formData,
      [name]: value,
    });
    if (error) setError("");
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      setError("Name is required");
      return false;
    }
    if (!formData.email.trim()) {
      setError("Email is required");
      return false;
    }
    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setError("Please enter a valid email address");
      return false;
    }
    if (!formData.subject.trim()) {
      setError("Subject is required");
      return false;
    }
    if (!formData.category) {
      setError("Please select a category");
      return false;
    }
    if (!formData.message.trim()) {
      setError("Message is required");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);
    setError("");

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      await Swal.fire({
        title: "Message Sent!",
        text: "Thank you for contacting us. We'll get back to you within 24 hours.",
        icon: "success",
        confirmButtonColor: "hsl(142, 76%, 36%)",
        timer: 3000,
        timerProgressBar: true,
      });

      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        category: "",
        message: "",
      });
    } catch (error) {
      setError("Failed to send message. Please try again.");
      
      Swal.fire({
        title: "Error",
        text: "Failed to send your message. Please try again later.",
        icon: "error",
        confirmButtonColor: "hsl(142, 76%, 36%)",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Get in <span className="text-primary">Touch</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Have questions about our services? Want to partner with us? We'd love to hear from you. 
              Our team is here to help you make the most of your waste management journey.
            </p>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-16 px-4 bg-muted/50">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <Card key={index} className="text-center" data-testid={`contact-info-${index}`}>
                    <CardContent className="pt-6">
                      <div className={`w-12 h-12 mx-auto mb-4 rounded-lg flex items-center justify-center ${
                        info.color === 'primary' ? 'bg-primary/10 text-primary' : 'bg-accent/10 text-accent'
                      }`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-3">{info.title}</h3>
                      <div className="space-y-1">
                        {info.details.map((detail, detailIndex) => (
                          <p key={detailIndex} className="text-muted-foreground text-sm">
                            {detail}
                          </p>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact Form and Map */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <Card data-testid="contact-form">
                <CardHeader>
                  <CardTitle className="text-2xl">Send us a Message</CardTitle>
                  <p className="text-muted-foreground">
                    Fill out the form below and we'll get back to you as soon as possible.
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {error && (
                      <Alert variant="destructive" data-testid="error-message">
                        <AlertDescription>{error}</AlertDescription>
                      </Alert>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          required
                          data-testid="input-name"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Enter your email"
                          required
                          data-testid="input-email"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Enter your phone number"
                          data-testid="input-phone"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="category">Category *</Label>
                        <Select 
                          value={formData.category} 
                          onValueChange={(value) => handleSelectChange("category", value)}
                        >
                          <SelectTrigger data-testid="select-category">
                            <SelectValue placeholder="Select a category" />
                          </SelectTrigger>
                          <SelectContent>
                            {categories.map((category) => (
                              <SelectItem key={category.value} value={category.value}>
                                {category.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject *</Label>
                      <Input
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Enter the subject of your message"
                        required
                        data-testid="input-subject"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Enter your message here..."
                        required
                        data-testid="input-message"
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full"
                      disabled={loading}
                      data-testid="submit-button"
                    >
                      {loading ? (
                        "Sending..."
                      ) : (
                        <>
                          <Send className="h-4 w-4 mr-2" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Map and Office Locations */}
              <div className="space-y-8">
                {/* Map Placeholder */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <MapPin className="h-5 w-5 mr-2" />
                      Find Us
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div 
                      className="w-full h-64 bg-muted rounded-lg flex items-center justify-center"
                      style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&w=600&h=300&fit=crop')",
                        backgroundSize: "cover",
                        backgroundPosition: "center"
                      }}
                    >
                      <div className="bg-black/50 text-white p-4 rounded-lg text-center">
                        <MapPin className="h-8 w-8 mx-auto mb-2" />
                        <p className="font-semibold">Interactive Map</p>
                        <p className="text-sm">Click to view in Google Maps</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Office Locations */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Building className="h-5 w-5 mr-2" />
                      Office Locations
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {officeLocations.map((office, index) => (
                        <div key={index} className="border-l-4 border-primary pl-4" data-testid={`office-${index}`}>
                          <h4 className="font-semibold text-foreground">{office.city}</h4>
                          <p className="text-muted-foreground text-sm">{office.address}</p>
                          <p className="text-muted-foreground text-sm">{office.phone}</p>
                          <p className="text-muted-foreground text-sm">Manager: {office.manager}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Help Section */}
        <section className="py-16 px-4 bg-muted/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Need Quick Help?</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Check out these common questions or explore our other support options.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* FAQs */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MessageSquare className="h-5 w-5 mr-2" />
                    Frequently Asked Questions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {faqs.map((faq, index) => (
                      <div key={index} className="border-b border-border pb-4 last:border-b-0 last:pb-0" data-testid={`faq-${index}`}>
                        <h4 className="font-semibold text-foreground mb-2">{faq.question}</h4>
                        <p className="text-muted-foreground text-sm">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-6" data-testid="view-all-faqs">
                    View All FAQs
                  </Button>
                </CardContent>
              </Card>

              {/* Support Options */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Users className="h-5 w-5 mr-2" />
                    Other Ways to Reach Us
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4 p-4 bg-muted/50 rounded-lg">
                      <MessageSquare className="h-8 w-8 text-primary" />
                      <div>
                        <h4 className="font-semibold text-foreground">Live Chat</h4>
                        <p className="text-muted-foreground text-sm">Chat with our support team in real-time</p>
                        <Button variant="link" className="p-0 h-auto text-primary">Start Chat</Button>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4 p-4 bg-muted/50 rounded-lg">
                      <Phone className="h-8 w-8 text-accent" />
                      <div>
                        <h4 className="font-semibold text-foreground">Phone Support</h4>
                        <p className="text-muted-foreground text-sm">Call us for immediate assistance</p>
                        <Button variant="link" className="p-0 h-auto text-accent">Call Now</Button>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4 p-4 bg-muted/50 rounded-lg">
                      <Globe className="h-8 w-8 text-primary" />
                      <div>
                        <h4 className="font-semibold text-foreground">Help Center</h4>
                        <p className="text-muted-foreground text-sm">Browse our comprehensive help articles</p>
                        <Button variant="link" className="p-0 h-auto text-primary">Visit Help Center</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
