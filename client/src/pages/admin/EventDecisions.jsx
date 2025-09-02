import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../../hooks/useAuth";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { PieChart, LineChart, BarChart } from "../../components/ChartComponent";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Calendar,
  Clock,
  MapPin,
  Users,
  Award,
  Plus,
  Edit,
  Trash2,
  Eye,
  Search,
  Filter,
  Menu,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Target,
  TrendingUp,
  Star,
  Flag
} from "lucide-react";
import Swal from "sweetalert2";

export default function EventDecisions() {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [showCreateEvent, setShowCreateEvent] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [eventForm, setEventForm] = useState({
    title: "",
    description: "",
    category: "cleanup",
    location: "",
    date: "",
    time: "",
    maxParticipants: "",
    requirements: "",
    status: "pending"
  });

  // Mock events data - in real app this would come from API
  const [events, setEvents] = useState([
    {
      id: "1",
      title: "Community Beach Cleanup",
      description: "Join us for a community beach cleanup event to protect our marine ecosystem.",
      category: "cleanup",
      location: "Santa Monica Beach, CA",
      date: "2024-04-15",
      time: "09:00",
      maxParticipants: 50,
      currentParticipants: 32,
      requirements: "Bring water bottle and sun protection",
      status: "pending",
      priority: "high",
      submittedBy: "Green Earth Society",
      submittedAt: "2024-03-20T10:00:00Z",
      estimatedCost: 2500,
      expectedImpact: "Remove 500kg of waste from beach area"
    },
    {
      id: "2",
      title: "Recycling Workshop for Schools",
      description: "Educational workshop teaching students about proper recycling techniques.",
      category: "education",
      location: "Downtown Community Center",
      date: "2024-04-22",
      time: "14:00",
      maxParticipants: 100,
      currentParticipants: 85,
      requirements: "Age 10-18, school registration required",
      status: "approved",
      priority: "medium",
      submittedBy: "EcoEducate Initiative",
      submittedAt: "2024-03-18T15:30:00Z",
      estimatedCost: 1200,
      expectedImpact: "Educate 100 students on recycling"
    },
    {
      id: "3",
      title: "Waste Reduction Challenge",
      description: "Month-long challenge to reduce household waste by 50%.",
      category: "competition",
      location: "City-wide",
      date: "2024-05-01",
      time: "00:00",
      maxParticipants: 500,
      currentParticipants: 156,
      requirements: "Residents of participating neighborhoods",
      status: "rejected",
      priority: "low",
      submittedBy: "Zero Waste Coalition",
      submittedAt: "2024-03-15T09:15:00Z",
      estimatedCost: 5000,
      expectedImpact: "Reduce 10 tons of household waste",
      rejectionReason: "Insufficient funding for current quarter"
    }
  ]);

  // Filter events
  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || event.status === statusFilter;
    const matchesCategory = categoryFilter === "all" || event.category === categoryFilter;
    
    return matchesSearch && matchesStatus && matchesCategory;
  });

  // Calculate statistics
  const stats = {
    total: events.length,
    pending: events.filter(e => e.status === "pending").length,
    approved: events.filter(e => e.status === "approved").length,
    rejected: events.filter(e => e.status === "rejected").length,
    totalParticipants: events.reduce((sum, e) => sum + (e.currentParticipants || 0), 0),
    totalCost: events.filter(e => e.status === "approved").reduce((sum, e) => sum + (e.estimatedCost || 0), 0),
  };

  // Chart data
  const eventStatusData = {
    labels: ["Pending", "Approved", "Rejected"],
    datasets: [{
      data: [stats.pending, stats.approved, stats.rejected],
      backgroundColor: [
        "hsl(25, 95%, 53%)",
        "hsl(142, 76%, 36%)",
        "hsl(0, 84%, 60%)"
      ],
    }]
  };

  const categoryData = {
    labels: ["Cleanup", "Education", "Competition", "Awareness"],
    datasets: [{
      data: [
        events.filter(e => e.category === "cleanup").length,
        events.filter(e => e.category === "education").length,
        events.filter(e => e.category === "competition").length,
        events.filter(e => e.category === "awareness").length,
      ],
      backgroundColor: [
        "hsl(142, 76%, 36%)",
        "hsl(25, 95%, 53%)",
        "hsl(210, 40%, 58%)",
        "hsl(280, 100%, 70%)"
      ],
    }]
  };

  const monthlyEventsData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [{
      label: "Events",
      data: [5, 8, 12, 15, 10, 7],
      borderColor: "hsl(142, 76%, 36%)",
      backgroundColor: "hsla(142, 76%, 36%, 0.1)",
      tension: 0.4,
      fill: true,
    }]
  };

  const statusOptions = [
    { value: "all", label: "All Status" },
    { value: "pending", label: "Pending Review" },
    { value: "approved", label: "Approved" },
    { value: "rejected", label: "Rejected" }
  ];

  const categoryOptions = [
    { value: "all", label: "All Categories" },
    { value: "cleanup", label: "Cleanup Events" },
    { value: "education", label: "Educational" },
    { value: "competition", label: "Competitions" },
    { value: "awareness", label: "Awareness Campaigns" }
  ];

  const eventCategories = [
    { value: "cleanup", label: "Cleanup Event" },
    { value: "education", label: "Educational Workshop" },
    { value: "competition", label: "Competition" },
    { value: "awareness", label: "Awareness Campaign" }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case "approved": return "bg-green-100 text-green-800";
      case "rejected": return "bg-red-100 text-red-800";
      case "pending": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "approved": return CheckCircle;
      case "rejected": return XCircle;
      case "pending": return Clock;
      default: return AlertTriangle;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high": return "bg-red-100 text-red-800";
      case "medium": return "bg-yellow-100 text-yellow-800";
      case "low": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const handleApproveEvent = async (eventId) => {
    try {
      const result = await Swal.fire({
        title: "Approve Event?",
        text: "This event will be approved and made available to participants.",
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "hsl(142, 76%, 36%)",
        cancelButtonColor: "hsl(0, 84%, 60%)",
        confirmButtonText: "Approve Event",
      });

      if (result.isConfirmed) {
        setEvents(prev => prev.map(event => 
          event.id === eventId ? { ...event, status: "approved" } : event
        ));

        Swal.fire({
          title: "Event Approved!",
          text: "The event has been approved successfully.",
          icon: "success",
          confirmButtonColor: "hsl(142, 76%, 36%)",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "Failed to approve event.",
        icon: "error",
        confirmButtonColor: "hsl(142, 76%, 36%)",
      });
    }
  };

  const handleRejectEvent = async (eventId) => {
    try {
      const { value: reason } = await Swal.fire({
        title: "Reject Event",
        input: "textarea",
        inputLabel: "Rejection Reason",
        inputPlaceholder: "Please provide a reason for rejection...",
        showCancelButton: true,
        confirmButtonColor: "hsl(0, 84%, 60%)",
        cancelButtonColor: "hsl(142, 76%, 36%)",
        confirmButtonText: "Reject Event",
        inputValidator: (value) => {
          if (!value) {
            return "Please provide a reason for rejection";
          }
        }
      });

      if (reason) {
        setEvents(prev => prev.map(event => 
          event.id === eventId ? { ...event, status: "rejected", rejectionReason: reason } : event
        ));

        Swal.fire({
          title: "Event Rejected",
          text: "The event has been rejected with feedback.",
          icon: "success",
          confirmButtonColor: "hsl(142, 76%, 36%)",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "Failed to reject event.",
        icon: "error",
        confirmButtonColor: "hsl(142, 76%, 36%)",
      });
    }
  };

  const handleDeleteEvent = async (eventId, eventTitle) => {
    try {
      const result = await Swal.fire({
        title: "Delete Event?",
        text: `Are you sure you want to delete "${eventTitle}"? This action cannot be undone.`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "hsl(0, 84%, 60%)",
        cancelButtonColor: "hsl(142, 76%, 36%)",
        confirmButtonText: "Delete Event",
        cancelButtonText: "Cancel"
      });

      if (result.isConfirmed) {
        setEvents(prev => prev.filter(event => event.id !== eventId));

        Swal.fire({
          title: "Event Deleted",
          text: "Event has been deleted successfully.",
          icon: "success",
          confirmButtonColor: "hsl(142, 76%, 36%)",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "Failed to delete event.",
        icon: "error",
        confirmButtonColor: "hsl(142, 76%, 36%)",
      });
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Redirect if not admin
  if (user?.role !== "admin") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card>
          <CardContent className="pt-6 text-center">
            <AlertTriangle className="h-12 w-12 text-destructive mx-auto mb-4" />
            <h2 className="text-xl font-bold text-foreground mb-2">Access Denied</h2>
            <p className="text-muted-foreground">You don't have permission to access this page.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="flex">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        
        <main className="flex-1 p-6 lg:p-8">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden mb-4"
            onClick={() => setSidebarOpen(true)}
            data-testid="mobile-sidebar-toggle"
          >
            <Menu className="h-5 w-5" />
          </Button>

          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Event Decisions</h1>
              <p className="text-muted-foreground">
                Review and manage community event proposals and initiatives.
              </p>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 mb-8">
            <Card data-testid="stat-total">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <span className="text-2xl font-bold text-foreground">{stats.total}</span>
                </div>
                <div className="text-sm text-muted-foreground">Total Events</div>
              </CardContent>
            </Card>

            <Card data-testid="stat-pending">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <Clock className="h-5 w-5 text-yellow-500" />
                  <span className="text-2xl font-bold text-foreground">{stats.pending}</span>
                </div>
                <div className="text-sm text-muted-foreground">Pending Review</div>
              </CardContent>
            </Card>

            <Card data-testid="stat-approved">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-2xl font-bold text-foreground">{stats.approved}</span>
                </div>
                <div className="text-sm text-muted-foreground">Approved</div>
              </CardContent>
            </Card>

            <Card data-testid="stat-rejected">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <XCircle className="h-5 w-5 text-red-500" />
                  <span className="text-2xl font-bold text-foreground">{stats.rejected}</span>
                </div>
                <div className="text-sm text-muted-foreground">Rejected</div>
              </CardContent>
            </Card>

            <Card data-testid="stat-participants">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <Users className="h-5 w-5 text-blue-500" />
                  <span className="text-2xl font-bold text-foreground">{stats.totalParticipants}</span>
                </div>
                <div className="text-sm text-muted-foreground">Participants</div>
              </CardContent>
            </Card>

            <Card data-testid="stat-budget">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <Target className="h-5 w-5 text-green-500" />
                  <span className="text-2xl font-bold text-foreground">${stats.totalCost.toLocaleString()}</span>
                </div>
                <div className="text-sm text-muted-foreground">Budget Used</div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <Card data-testid="event-status-chart">
              <CardHeader>
                <CardTitle>Event Status Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <PieChart data={eventStatusData} className="w-full h-full" />
                </div>
              </CardContent>
            </Card>

            <Card data-testid="category-chart">
              <CardHeader>
                <CardTitle>Event Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <PieChart data={categoryData} className="w-full h-full" />
                </div>
              </CardContent>
            </Card>

            <Card data-testid="monthly-events-chart">
              <CardHeader>
                <CardTitle>Monthly Event Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <LineChart data={monthlyEventsData} className="w-full h-full" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filters and Search */}
          <Card className="mb-8">
            <CardContent className="pt-6">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search events..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    data-testid="search-events"
                  />
                </div>

                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full lg:w-48" data-testid="filter-status">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {statusOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-full lg:w-48" data-testid="filter-category">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categoryOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Events List */}
          <Card data-testid="events-list">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Event Proposals</span>
                <Badge variant="secondary">{filteredEvents.length} events</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {filteredEvents.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  {events.length === 0 
                    ? "No event proposals submitted yet."
                    : "No events match your current filters."
                  }
                </div>
              ) : (
                <div className="space-y-6">
                  {filteredEvents.map((event) => {
                    const StatusIcon = getStatusIcon(event.status);

                    return (
                      <Card key={event.id} className="border-l-4 border-l-primary" data-testid={`event-${event.id}`}>
                        <CardContent className="pt-6">
                          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-3">
                                <h3 className="text-lg font-semibold text-foreground">{event.title}</h3>
                                <Badge className={getStatusColor(event.status)}>
                                  <StatusIcon className="h-3 w-3 mr-1" />
                                  {event.status}
                                </Badge>
                                <Badge className={getPriorityColor(event.priority)}>
                                  <Flag className="h-3 w-3 mr-1" />
                                  {event.priority} priority
                                </Badge>
                              </div>

                              <p className="text-muted-foreground mb-4">{event.description}</p>

                              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                                <div className="flex items-center space-x-2 text-sm">
                                  <Calendar className="h-4 w-4 text-muted-foreground" />
                                  <span>{formatDate(event.date)} at {event.time}</span>
                                </div>
                                <div className="flex items-center space-x-2 text-sm">
                                  <MapPin className="h-4 w-4 text-muted-foreground" />
                                  <span>{event.location}</span>
                                </div>
                                <div className="flex items-center space-x-2 text-sm">
                                  <Users className="h-4 w-4 text-muted-foreground" />
                                  <span>{event.currentParticipants}/{event.maxParticipants} participants</span>
                                </div>
                                <div className="flex items-center space-x-2 text-sm">
                                  <Target className="h-4 w-4 text-muted-foreground" />
                                  <span>${event.estimatedCost?.toLocaleString()}</span>
                                </div>
                              </div>

                              <div className="bg-muted/50 p-4 rounded-lg mb-4">
                                <h4 className="font-medium text-foreground mb-2">Event Details</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                  <div>
                                    <span className="font-medium">Submitted by:</span> {event.submittedBy}
                                  </div>
                                  <div>
                                    <span className="font-medium">Submitted:</span> {formatDateTime(event.submittedAt)}
                                  </div>
                                  <div>
                                    <span className="font-medium">Category:</span> {event.category}
                                  </div>
                                  <div>
                                    <span className="font-medium">Expected Impact:</span> {event.expectedImpact}
                                  </div>
                                </div>
                                {event.requirements && (
                                  <div className="mt-2">
                                    <span className="font-medium">Requirements:</span> {event.requirements}
                                  </div>
                                )}
                                {event.rejectionReason && (
                                  <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                                    <span className="font-medium text-red-800">Rejection Reason:</span>
                                    <p className="text-red-700 text-sm mt-1">{event.rejectionReason}</p>
                                  </div>
                                )}
                              </div>
                            </div>

                            <div className="flex flex-col space-y-2 lg:w-48">
                              <Button
                                size="sm"
                                variant="outline"
                                className="w-full"
                                data-testid={`view-event-${event.id}`}
                              >
                                <Eye className="h-4 w-4 mr-1" />
                                View Details
                              </Button>

                              {event.status === "pending" && (
                                <>
                                  <Button
                                    size="sm"
                                    className="w-full"
                                    onClick={() => handleApproveEvent(event.id)}
                                    data-testid={`approve-event-${event.id}`}
                                  >
                                    <CheckCircle className="h-4 w-4 mr-1" />
                                    Approve
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="destructive"
                                    className="w-full"
                                    onClick={() => handleRejectEvent(event.id)}
                                    data-testid={`reject-event-${event.id}`}
                                  >
                                    <XCircle className="h-4 w-4 mr-1" />
                                    Reject
                                  </Button>
                                </>
                              )}

                              <Button
                                size="sm"
                                variant="outline"
                                className="w-full"
                                data-testid={`edit-event-${event.id}`}
                              >
                                <Edit className="h-4 w-4 mr-1" />
                                Edit
                              </Button>

                              <Button
                                size="sm"
                                variant="outline"
                                className="w-full text-destructive hover:bg-destructive hover:text-destructive-foreground"
                                onClick={() => handleDeleteEvent(event.id, event.title)}
                                data-testid={`delete-event-${event.id}`}
                              >
                                <Trash2 className="h-4 w-4 mr-1" />
                                Delete
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="mt-8" data-testid="quick-actions">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button 
                  className="flex items-center space-x-3 p-4 h-auto bg-muted hover:bg-muted/80 text-left justify-start"
                  variant="ghost"
                  data-testid="bulk-approve-action"
                >
                  <div className="w-10 h-10 bg-green-100 text-green-600 rounded-lg flex items-center justify-center">
                    <CheckCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Bulk Approve</div>
                    <div className="text-sm text-muted-foreground">Approve multiple events</div>
                  </div>
                </Button>

                <Button 
                  className="flex items-center space-x-3 p-4 h-auto bg-muted hover:bg-muted/80 text-left justify-start"
                  variant="ghost"
                  data-testid="export-events-action"
                >
                  <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Export Report</div>
                    <div className="text-sm text-muted-foreground">Download events data</div>
                  </div>
                </Button>

                <Button 
                  className="flex items-center space-x-3 p-4 h-auto bg-muted hover:bg-muted/80 text-left justify-start"
                  variant="ghost"
                  data-testid="event-guidelines-action"
                >
                  <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center">
                    <Star className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Event Guidelines</div>
                    <div className="text-sm text-muted-foreground">Manage submission criteria</div>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
