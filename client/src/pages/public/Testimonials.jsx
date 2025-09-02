import { useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Star, 
  Quote, 
  ChevronLeft, 
  ChevronRight,
  Users,
  Award,
  TrendingUp,
  Heart
} from "lucide-react";

export default function Testimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Homeowner",
      location: "San Francisco, CA",
      rating: 5,
      content: "Waste2Wealth has completely transformed how our family manages waste. The pickup service is reliable, and knowing our recyclables are being properly processed gives us peace of mind. We've even earned enough points to offset our monthly service fee!",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&w=150&h=150&fit=crop&crop=face",
      category: "normal"
    },
    {
      id: 2,
      name: "Mike Chen",
      role: "Waste Collector",
      location: "Seattle, WA",
      content: "As a collector, this platform has streamlined my operations incredibly. The route optimization saves me hours each day, and the transparent payment system means I get paid faster. It's a win-win for everyone involved.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&w=150&h=150&fit=crop&crop=face",
      rating: 5,
      category: "collector"
    },
    {
      id: 3,
      name: "Maria Rodriguez",
      role: "Small Business Owner",
      location: "Austin, TX",
      content: "Our restaurant generates a lot of waste, and Waste2Wealth helps us manage it sustainably. The business plan is cost-effective, and we love seeing the environmental impact reports. Our customers appreciate our commitment to sustainability.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&w=150&h=150&fit=crop&crop=face",
      rating: 5,
      category: "business"
    },
    {
      id: 4,
      name: "David Kumar",
      role: "Recycling Plant Manager",
      location: "Portland, OR",
      content: "The quality of materials we receive through Waste2Wealth is consistently high. Their sorting and preparation guidelines ensure we can process materials efficiently. It's refreshing to work with a platform that understands the recycling industry.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&w=150&h=150&fit=crop&crop=face",
      rating: 5,
      category: "recycler"
    },
    {
      id: 5,
      name: "Emily Thompson",
      role: "Environmental Coordinator",
      location: "Denver, CO",
      content: "We've been using Waste2Wealth for our corporate sustainability program for over a year. The analytics dashboard helps us track our progress, and the team support has been exceptional. Highly recommended for any organization serious about waste reduction.",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&w=150&h=150&fit=crop&crop=face",
      rating: 5,
      category: "business"
    },
    {
      id: 6,
      name: "James Wilson",
      role: "Community Leader",
      location: "Phoenix, AZ",
      content: "Waste2Wealth helped our neighborhood organize a community-wide recycling initiative. The educational resources and pickup coordination made it easy to get everyone involved. We've diverted tons of waste from landfills!",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&w=150&h=150&fit=crop&crop=face",
      rating: 5,
      category: "community"
    }
  ];

  const stats = [
    { number: "10,000+", label: "Happy Customers", icon: Users },
    { number: "98%", label: "Satisfaction Rate", icon: Heart },
    { number: "500+", label: "Awards & Recognition", icon: Award },
    { number: "25%", label: "Waste Reduction Average", icon: TrendingUp }
  ];

  const categories = [
    { id: "all", label: "All Stories" },
    { id: "normal", label: "Homeowners" },
    { id: "collector", label: "Collectors" },
    { id: "business", label: "Businesses" },
    { id: "recycler", label: "Recyclers" },
    { id: "community", label: "Communities" }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              What Our <span className="text-primary">Customers Say</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Real stories from real people who are making a difference with Waste2Wealth. 
              Join thousands of satisfied customers creating a sustainable future.
            </p>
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
                      <div className="text-muted-foreground">{stat.label}</div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured Testimonial */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground text-center mb-12">Featured Stories</h2>
            
            <Card className="relative overflow-hidden" data-testid="featured-testimonial">
              <CardContent className="p-8 md:p-12">
                <div className="absolute top-6 left-6 text-primary opacity-20">
                  <Quote className="h-12 w-12" />
                </div>
                
                <div className="relative z-10">
                  <div className="flex items-center justify-center mb-6">
                    {renderStars(testimonials[currentTestimonial].rating)}
                  </div>
                  
                  <blockquote className="text-xl text-foreground leading-relaxed text-center mb-8">
                    "{testimonials[currentTestimonial].content}"
                  </blockquote>
                  
                  <div className="flex items-center justify-center space-x-4">
                    <img
                      src={testimonials[currentTestimonial].image}
                      alt={testimonials[currentTestimonial].name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div className="text-center">
                      <div className="font-semibold text-foreground">
                        {testimonials[currentTestimonial].name}
                      </div>
                      <div className="text-muted-foreground text-sm">
                        {testimonials[currentTestimonial].role}
                      </div>
                      <div className="text-muted-foreground text-sm">
                        {testimonials[currentTestimonial].location}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Navigation */}
                <div className="flex justify-between items-center mt-8">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={prevTestimonial}
                    data-testid="prev-testimonial"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  
                  <div className="flex space-x-2">
                    {testimonials.map((_, index) => (
                      <button
                        key={index}
                        className={`w-2 h-2 rounded-full transition-colors ${
                          index === currentTestimonial ? 'bg-primary' : 'bg-muted-foreground'
                        }`}
                        onClick={() => setCurrentTestimonial(index)}
                        data-testid={`testimonial-dot-${index}`}
                      />
                    ))}
                  </div>
                  
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={nextTestimonial}
                    data-testid="next-testimonial"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* All Testimonials Grid */}
        <section className="py-16 px-4 bg-muted/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">More Success Stories</h2>
              <p className="text-muted-foreground">
                Discover how Waste2Wealth is making a difference across different user types and industries.
              </p>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-3 justify-center mb-12">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant="outline"
                  size="sm"
                  data-testid={`filter-${category.id}`}
                >
                  {category.label}
                </Button>
              ))}
            </div>

            {/* Testimonials Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.slice(0, 6).map((testimonial) => (
                <Card key={testimonial.id} className="group hover:shadow-lg transition-shadow" data-testid={`testimonial-${testimonial.id}`}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-1">
                        {renderStars(testimonial.rating)}
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {testimonial.category}
                      </Badge>
                    </div>
                    
                    <blockquote className="text-muted-foreground text-sm leading-relaxed mb-6">
                      "{testimonial.content}"
                    </blockquote>
                    
                    <div className="flex items-center space-x-3">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <div className="font-medium text-foreground text-sm">
                          {testimonial.name}
                        </div>
                        <div className="text-muted-foreground text-xs">
                          {testimonial.role}
                        </div>
                        <div className="text-muted-foreground text-xs">
                          {testimonial.location}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Video Testimonials */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Video Stories</h2>
              <p className="text-muted-foreground">
                Watch our customers share their experiences in their own words.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((video) => (
                <Card key={video} className="group cursor-pointer overflow-hidden" data-testid={`video-${video}`}>
                  <div className="aspect-video bg-muted flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <Button
                      size="lg"
                      className="absolute z-10 rounded-full w-16 h-16"
                      data-testid={`play-video-${video}`}
                    >
                      <svg className="h-6 w-6 ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </Button>
                    <img
                      src={`https://images.unsplash.com/photo-155260792678${video}?ixlib=rb-4.0.3&w=400&h=225&fit=crop`}
                      alt={`Video testimonial ${video}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-foreground mb-2">
                      Customer Success Story #{video}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Real experiences from our satisfied customers.
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 bg-primary/5">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Ready to Share Your Story?</h2>
            <p className="text-muted-foreground mb-8">
              Join our community of satisfied customers and start making a positive impact today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" data-testid="get-started-button">
                Get Started Today
              </Button>
              <Button variant="outline" size="lg" data-testid="leave-review-button">
                Leave a Review
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
