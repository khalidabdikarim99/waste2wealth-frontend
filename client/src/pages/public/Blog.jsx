import { useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Calendar, 
  User, 
  Clock, 
  ArrowRight,
  Search,
  TrendingUp,
  Recycle,
  Leaf,
  Globe,
  BookOpen
} from "lucide-react";

export default function Blog() {
  const [searchTerm, setSearchTerm] = useState("");

  const categories = [
    { id: "all", label: "All Posts", count: 24 },
    { id: "sustainability", label: "Sustainability", count: 8 },
    { id: "recycling", label: "Recycling", count: 6 },
    { id: "technology", label: "Technology", count: 5 },
    { id: "community", label: "Community", count: 5 }
  ];

  const featuredPost = {
    id: 1,
    title: "The Future of Circular Economy: How Technology is Revolutionizing Waste Management",
    excerpt: "Explore how cutting-edge technology is transforming traditional waste management practices into sustainable, profitable solutions for communities worldwide.",
    author: "Dr. Sarah Johnson",
    date: "2024-03-15",
    readTime: "8 min read",
    category: "technology",
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?ixlib=rb-4.0.3&w=800&h=400&fit=crop",
    featured: true
  };

  const blogPosts = [
    {
      id: 2,
      title: "10 Simple Ways to Reduce Household Waste",
      excerpt: "Practical tips that every household can implement today to significantly reduce their environmental footprint.",
      author: "Michael Chen",
      date: "2024-03-12",
      readTime: "5 min read",
      category: "sustainability",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&w=400&h=250&fit=crop"
    },
    {
      id: 3,
      title: "Community Success Story: Mumbai's Zero Waste Initiative",
      excerpt: "How one community transformed their waste management system and created local jobs in the process.",
      author: "Priya Sharma",
      date: "2024-03-10",
      readTime: "6 min read",
      category: "community",
      image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?ixlib=rb-4.0.3&w=400&h=250&fit=crop"
    },
    {
      id: 4,
      title: "The Economics of Recycling: Making Waste Profitable",
      excerpt: "Understanding the financial benefits of proper recycling and how it creates economic opportunities.",
      author: "David Rodriguez",
      date: "2024-03-08",
      readTime: "7 min read",
      category: "recycling",
      image: "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?ixlib=rb-4.0.3&w=400&h=250&fit=crop"
    },
    {
      id: 5,
      title: "AI and Machine Learning in Waste Sorting",
      excerpt: "How artificial intelligence is improving recycling efficiency and reducing contamination rates.",
      author: "Dr. Lisa Wong",
      date: "2024-03-05",
      readTime: "9 min read",
      category: "technology",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&w=400&h=250&fit=crop"
    },
    {
      id: 6,
      title: "Building Sustainable Cities: Urban Waste Management",
      excerpt: "Exploring innovative urban planning approaches that integrate sustainable waste management systems.",
      author: "Emma Thompson",
      date: "2024-03-03",
      readTime: "6 min read",
      category: "sustainability",
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&w=400&h=250&fit=crop"
    },
    {
      id: 7,
      title: "Plastic Alternatives: The Next Generation of Materials",
      excerpt: "Discovering biodegradable and compostable alternatives that could replace traditional plastics.",
      author: "James Miller",
      date: "2024-03-01",
      readTime: "8 min read",
      category: "technology",
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?ixlib=rb-4.0.3&w=400&h=250&fit=crop"
    }
  ];

  const trendingTopics = [
    { name: "Circular Economy", icon: Recycle, posts: 12 },
    { name: "Green Technology", icon: Leaf, posts: 8 },
    { name: "Climate Action", icon: Globe, posts: 15 },
    { name: "Waste Reduction", icon: TrendingUp, posts: 10 }
  ];

  const filteredPosts = blogPosts.filter(post =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getCategoryColor = (category) => {
    const colors = {
      sustainability: "bg-green-100 text-green-800",
      recycling: "bg-blue-100 text-blue-800",
      technology: "bg-purple-100 text-purple-800",
      community: "bg-orange-100 text-orange-800"
    };
    return colors[category] || "bg-gray-100 text-gray-800";
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Waste2Wealth <span className="text-primary">Blog</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Stay informed about the latest trends, technologies, and insights in sustainable waste management. 
              Learn from experts and discover actionable solutions for a greener future.
            </p>
          </div>
        </section>

        {/* Search and Categories */}
        <section className="py-8 px-4 bg-muted/50">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Search */}
              <div className="flex-1">
                <div className="relative max-w-md">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search articles..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    data-testid="search-input"
                  />
                </div>
              </div>

              {/* Categories */}
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category.id}
                    variant="outline"
                    size="sm"
                    className="flex items-center space-x-2"
                    data-testid={`category-${category.id}`}
                  >
                    <span>{category.label}</span>
                    <Badge variant="secondary" className="text-xs">
                      {category.count}
                    </Badge>
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Featured Post */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-foreground mb-8">Featured Article</h2>
            <Card className="overflow-hidden group hover:shadow-lg transition-shadow" data-testid="featured-post">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="aspect-video lg:aspect-auto overflow-hidden">
                  <img 
                    src={featuredPost.image} 
                    alt={featuredPost.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="p-8">
                  <Badge className={getCategoryColor(featuredPost.category)} variant="secondary">
                    {featuredPost.category}
                  </Badge>
                  <h3 className="text-2xl font-bold text-foreground mt-4 mb-4 group-hover:text-primary transition-colors">
                    {featuredPost.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center space-x-6 text-sm text-muted-foreground mb-6">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span>{featuredPost.author}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>{formatDate(featuredPost.date)}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>
                  <Button className="group" data-testid="read-featured-post">
                    Read Full Article
                    <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-16 px-4 bg-muted/50">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-foreground">Latest Articles</h2>
              <Button variant="outline" data-testid="view-all-posts">
                <BookOpen className="h-4 w-4 mr-2" />
                View All Posts
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <Card key={post.id} className="group hover:shadow-lg transition-shadow" data-testid={`blog-post-${post.id}`}>
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <CardHeader>
                    <Badge className={`${getCategoryColor(post.category)} w-fit`} variant="secondary">
                      {post.category}
                    </Badge>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                      {post.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1">
                          <User className="h-3 w-3" />
                          <span>{post.author}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3" />
                          <span>{formatDate(post.date)}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="group p-0" data-testid={`read-post-${post.id}`}>
                      Read More
                      <ArrowRight className="h-3 w-3 ml-1 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredPosts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No articles found matching your search.</p>
              </div>
            )}
          </div>
        </section>

        {/* Trending Topics */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Trending Topics</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {trendingTopics.map((topic, index) => {
                const Icon = topic.icon;
                return (
                  <Card key={index} className="text-center group hover:shadow-lg transition-shadow cursor-pointer" data-testid={`trending-topic-${index}`}>
                    <CardContent className="pt-6">
                      <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">{topic.name}</h3>
                      <p className="text-muted-foreground text-sm">{topic.posts} articles</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="py-16 px-4 bg-primary/5">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">Stay Updated</h2>
            <p className="text-muted-foreground mb-8">
              Subscribe to our newsletter and never miss the latest insights on sustainable waste management.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1"
                data-testid="newsletter-email"
              />
              <Button data-testid="subscribe-button">
                Subscribe
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              No spam, unsubscribe at any time. Read our privacy policy.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
