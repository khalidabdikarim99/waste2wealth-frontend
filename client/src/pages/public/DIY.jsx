import { useState } from "react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Lightbulb, 
  Clock, 
  Star, 
  Users,
  Scissors,
  Palette,
  Home,
  Gift,
  Search,
  BookOpen,
  Play,
  Download
} from "lucide-react";

export default function DIY() {
  const [searchTerm, setSearchTerm] = useState("");

  const categories = [
    { id: "all", label: "All Projects", icon: BookOpen },
    { id: "home", label: "Home Decor", icon: Home },
    { id: "gifts", label: "Gifts", icon: Gift },
    { id: "art", label: "Art & Craft", icon: Palette },
    { id: "garden", label: "Garden", icon: Lightbulb }
  ];

  const projects = [
    {
      id: 1,
      title: "Plastic Bottle Planters",
      description: "Transform plastic bottles into beautiful hanging planters for your garden or balcony.",
      category: "garden",
      difficulty: "Easy",
      time: "30 mins",
      rating: 4.8,
      materials: ["Plastic bottles", "Rope", "Soil", "Seeds", "Scissors"],
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&w=400&h=300&fit=crop",
      steps: [
        "Clean and dry plastic bottles thoroughly",
        "Cut holes in the side for planting and bottom for drainage",
        "Thread rope through for hanging",
        "Fill with soil and plant seeds",
        "Hang in a sunny location and water regularly"
      ]
    },
    {
      id: 2,
      title: "Cardboard Storage Boxes",
      description: "Create organized storage solutions using cardboard boxes and decorative paper.",
      category: "home",
      difficulty: "Medium",
      time: "45 mins",
      rating: 4.6,
      materials: ["Cardboard boxes", "Decorative paper", "Glue", "Ruler", "Craft knife"],
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&w=400&h=300&fit=crop",
      steps: [
        "Measure and mark cutting lines on boxes",
        "Cut boxes to desired height",
        "Cover with decorative paper using glue",
        "Add labels for organization",
        "Stack and arrange in your space"
      ]
    },
    {
      id: 3,
      title: "Glass Jar Candle Holders",
      description: "Upcycle glass jars into elegant candle holders with decorative elements.",
      category: "home",
      difficulty: "Easy",
      time: "20 mins",
      rating: 4.9,
      materials: ["Glass jars", "Candles", "Decorative stones", "Wire", "Paint"],
      image: "https://images.unsplash.com/photo-1543198126-a8ad8e47fb22?ixlib=rb-4.0.3&w=400&h=300&fit=crop",
      steps: [
        "Clean jars and remove any labels",
        "Paint jars if desired and let dry",
        "Add decorative stones to bottom",
        "Wrap wire around rim for hanging option",
        "Place candles and enjoy the ambiance"
      ]
    },
    {
      id: 4,
      title: "Newspaper Gift Bags",
      description: "Make eco-friendly gift bags from old newspapers with a creative touch.",
      category: "gifts",
      difficulty: "Medium",
      time: "25 mins",
      rating: 4.5,
      materials: ["Newspapers", "Glue stick", "Ribbon", "Hole punch", "Decorative elements"],
      image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&w=400&h=300&fit=crop",
      steps: [
        "Cut newspaper to bag-sized rectangle",
        "Fold and glue edges to form bag shape",
        "Reinforce bottom with extra paper",
        "Punch holes and add ribbon handles",
        "Decorate with stamps or drawings"
      ]
    },
    {
      id: 5,
      title: "Tin Can Desk Organizer",
      description: "Organize your workspace with a stylish desk organizer made from tin cans.",
      category: "home",
      difficulty: "Easy",
      time: "35 mins",
      rating: 4.7,
      materials: ["Tin cans", "Fabric or paper", "Glue", "Wooden base", "Sandpaper"],
      image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&w=400&h=300&fit=crop",
      steps: [
        "Clean cans and sand any rough edges",
        "Cover cans with fabric or decorative paper",
        "Arrange cans on wooden base",
        "Secure with strong adhesive",
        "Fill with office supplies"
      ]
    },
    {
      id: 6,
      title: "Fabric Scrap Bookmarks",
      description: "Create beautiful bookmarks using fabric scraps and simple sewing techniques.",
      category: "art",
      difficulty: "Easy",
      time: "15 mins",
      rating: 4.4,
      materials: ["Fabric scraps", "Thread", "Needle", "Ribbon", "Scissors"],
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&w=400&h=300&fit=crop",
      steps: [
        "Cut fabric into bookmark-sized strips",
        "Layer and sew edges together",
        "Add ribbon or tassel to top",
        "Trim excess threads",
        "Press flat and enjoy reading"
      ]
    }
  ];

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Easy": return "bg-green-100 text-green-800";
      case "Medium": return "bg-yellow-100 text-yellow-800";
      case "Hard": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const tips = [
    "Always ensure materials are clean and dry before starting",
    "Have all tools ready before beginning your project",
    "Take your time with measurements for best results",
    "Don't be afraid to personalize projects with your own style",
    "Share your creations with the Waste2Wealth community"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              <span className="text-primary">DIY</span> Upcycling Projects
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
              Transform your waste into wonderful creations! Discover creative projects that give 
              new life to everyday items while reducing environmental impact.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" data-testid="browse-projects-button">
                <BookOpen className="h-4 w-4 mr-2" />
                Browse Projects
              </Button>
              <Button variant="outline" size="lg" data-testid="watch-tutorials-button">
                <Play className="h-4 w-4 mr-2" />
                Watch Tutorials
              </Button>
            </div>
          </div>
        </section>

        {/* Search and Filter */}
        <section className="py-8 px-4 bg-muted/50">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  className="w-full pl-10 pr-4 py-2 border border-border rounded-lg bg-background focus:ring-2 focus:ring-ring focus:border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  data-testid="search-input"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                {categories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <Button
                      key={category.id}
                      variant="outline"
                      size="sm"
                      className="flex items-center space-x-2"
                      data-testid={`filter-${category.id}`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{category.label}</span>
                    </Button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <Card key={project.id} className="group hover:shadow-lg transition-shadow" data-testid={`project-${project.id}`}>
                  <div className="aspect-video overflow-hidden rounded-t-lg">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-lg">{project.title}</CardTitle>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="text-sm text-muted-foreground">{project.rating}</span>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-sm">{project.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center space-x-4 mb-4">
                      <Badge className={getDifficultyColor(project.difficulty)}>
                        {project.difficulty}
                      </Badge>
                      <div className="flex items-center space-x-1 text-muted-foreground text-sm">
                        <Clock className="h-4 w-4" />
                        <span>{project.time}</span>
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <h4 className="font-semibold text-foreground mb-2">Materials Needed:</h4>
                      <div className="flex flex-wrap gap-1">
                        {project.materials.slice(0, 3).map((material, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {material}
                          </Badge>
                        ))}
                        {project.materials.length > 3 && (
                          <Badge variant="secondary" className="text-xs">
                            +{project.materials.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    <Button className="w-full" data-testid={`view-project-${project.id}`}>
                      View Full Tutorial
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredProjects.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No projects found matching your search.</p>
              </div>
            )}
          </div>
        </section>

        {/* Featured Project Detail (Example) */}
        <section className="py-16 px-4 bg-muted/50">
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <img 
                      src={projects[0].image} 
                      alt={projects[0].title}
                      className="w-full rounded-lg"
                    />
                  </div>
                  <div>
                    <CardTitle className="text-2xl mb-4">{projects[0].title}</CardTitle>
                    <p className="text-muted-foreground mb-6">{projects[0].description}</p>
                    
                    <div className="flex items-center space-x-6 mb-6">
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{projects[0].time}</span>
                      </div>
                      <Badge className={getDifficultyColor(projects[0].difficulty)}>
                        {projects[0].difficulty}
                      </Badge>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="text-sm">{projects[0].rating}</span>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-semibold mb-3">Materials:</h4>
                      <ul className="space-y-1">
                        {projects[0].materials.map((material, index) => (
                          <li key={index} className="text-sm text-muted-foreground flex items-center">
                            <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
                            {material}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Button className="w-full" data-testid="start-project-button">
                      <Download className="h-4 w-4 mr-2" />
                      Download Full Instructions
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="steps" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="steps">Step-by-Step</TabsTrigger>
                    <TabsTrigger value="tips">Pro Tips</TabsTrigger>
                  </TabsList>
                  <TabsContent value="steps" className="mt-6">
                    <ol className="space-y-4">
                      {projects[0].steps.map((step, index) => (
                        <li key={index} className="flex space-x-4">
                          <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                            {index + 1}
                          </div>
                          <p className="text-foreground pt-1">{step}</p>
                        </li>
                      ))}
                    </ol>
                  </TabsContent>
                  <TabsContent value="tips" className="mt-6">
                    <ul className="space-y-3">
                      {tips.map((tip, index) => (
                        <li key={index} className="flex items-start space-x-3">
                          <Lightbulb className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                          <p className="text-foreground">{tip}</p>
                        </li>
                      ))}
                    </ul>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Community Section */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-foreground mb-6">Join the DIY Community</h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Share your creations, get inspired by others, and connect with fellow upcycling enthusiasts.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <Card>
                <CardContent className="pt-6 text-center">
                  <Users className="h-8 w-8 text-primary mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Share Projects</h3>
                  <p className="text-muted-foreground text-sm">Upload photos of your completed projects</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6 text-center">
                  <Lightbulb className="h-8 w-8 text-accent mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Get Inspired</h3>
                  <p className="text-muted-foreground text-sm">Discover new ideas from the community</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6 text-center">
                  <Star className="h-8 w-8 text-primary mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Rate & Review</h3>
                  <p className="text-muted-foreground text-sm">Help others with ratings and tips</p>
                </CardContent>
              </Card>
            </div>
            <Button size="lg" data-testid="join-community-button">
              Join Our Community
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
