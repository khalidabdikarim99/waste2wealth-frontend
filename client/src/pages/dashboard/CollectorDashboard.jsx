import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../../hooks/useAuth";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { PieChart, LineChart, BarChart } from "../../components/ChartComponent";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Truck, 
  MapPin, 
  Clock, 
  DollarSign,
  CheckCircle,
  AlertCircle,
  Calendar,
  Menu,
  Route,
  Package,
  Star
} from "lucide-react";
import { getPickups, updatePickupRequest } from "../../services/api";
import Swal from "sweetalert2";

export default function CollectorDashboard() {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const queryClient = useQueryClient();

  // Fetch pickup requests assigned to this collector
  const { data: pickups = [], isLoading } = useQuery({
    queryKey: ["/api/pickup", { collectorId: user?.id }],
    enabled: !!user?.id,
  });

  // Fetch all available pickup requests (unassigned)
  const { data: availablePickups = [] } = useQuery({
    queryKey: ["/api/pickup", { status: "pending" }],
    enabled: !!user?.id,
  });

  const updatePickupMutation = useMutation({
    mutationFn: ({ id, updates }) => updatePickupRequest(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/pickup"] });
    },
  });

  // Calculate metrics
  const metrics = {
    totalPickups: pickups.length,
    completedPickups: pickups.filter(p => p.status === "completed").length,
    pendingPickups: pickups.filter(p => p.status === "assigned").length,
    totalEarnings: pickups.filter(p => p.status === "completed").length * 25, // $25 per completed pickup
  };

  const completionRate = metrics.totalPickups > 0 
    ? Math.round((metrics.completedPickups / metrics.totalPickups) * 100)
    : 0;

  // Chart data
  const pickupStatusData = {
    labels: ["Completed", "In Progress", "Pending"],
    datasets: [{
      data: [
        metrics.completedPickups,
        pickups.filter(p => p.status === "collected").length,
        metrics.pendingPickups
      ],
      backgroundColor: [
        "hsl(142, 76%, 36%)",
        "hsl(25, 95%, 53%)",
        "hsl(210, 40%, 58%)"
      ],
    }]
  };

  const weeklyPickupsData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [{
      label: "Pickups",
      data: [8, 12, 6, 15, 10, 14, 9],
      borderColor: "hsl(142, 76%, 36%)",
      backgroundColor: "hsla(142, 76%, 36%, 0.1)",
      tension: 0.4,
      fill: true,
    }]
  };

  const monthlyEarningsData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [{
      label: "Earnings ($)",
      data: [1200, 1500, 1800, 1600, 2000, 1750],
      backgroundColor: "hsl(142, 76%, 36%)",
      borderRadius: 8,
      borderSkipped: false,
    }]
  };

  const handleAcceptPickup = async (pickupId) => {
    try {
      const result = await Swal.fire({
        title: "Accept Pickup Request?",
        text: "Do you want to accept this pickup request?",
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "hsl(142, 76%, 36%)",
        cancelButtonColor: "hsl(0, 84%, 60%)",
        confirmButtonText: "Yes, accept it!",
      });

      if (result.isConfirmed) {
        await updatePickupMutation.mutateAsync({
          id: pickupId,
          updates: { 
            collectorId: user.id,
            status: "assigned"
          }
        });

        Swal.fire({
          title: "Accepted!",
          text: "Pickup request has been assigned to you.",
          icon: "success",
          confirmButtonColor: "hsl(142, 76%, 36%)",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "Failed to accept pickup request.",
        icon: "error",
        confirmButtonColor: "hsl(142, 76%, 36%)",
      });
    }
  };

  const handleUpdateStatus = async (pickupId, newStatus) => {
    try {
      const statusTexts = {
        collected: "Mark as Collected",
        completed: "Mark as Completed"
      };

      const result = await Swal.fire({
        title: statusTexts[newStatus],
        text: `Are you sure you want to ${newStatus === 'collected' ? 'mark this pickup as collected' : 'complete this pickup'}?`,
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "hsl(142, 76%, 36%)",
        cancelButtonColor: "hsl(0, 84%, 60%)",
        confirmButtonText: "Yes, update status!",
      });

      if (result.isConfirmed) {
        await updatePickupMutation.mutateAsync({
          id: pickupId,
          updates: { status: newStatus }
        });

        Swal.fire({
          title: "Updated!",
          text: `Pickup status has been updated to ${newStatus}.`,
          icon: "success",
          confirmButtonColor: "hsl(142, 76%, 36%)",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "Failed to update pickup status.",
        icon: "error",
        confirmButtonColor: "hsl(142, 76%, 36%)",
      });
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800";
      case "collected": return "bg-blue-100 text-blue-800";
      case "assigned": return "bg-yellow-100 text-yellow-800";
      case "pending": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getNextStatus = (currentStatus) => {
    switch (currentStatus) {
      case "assigned": return "collected";
      case "collected": return "completed";
      default: return null;
    }
  };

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
              <h1 className="text-3xl font-bold text-foreground mb-2">Collector Dashboard</h1>
              <p className="text-muted-foreground">
                Manage your pickup routes and track your performance.
              </p>
            </div>
            <Button className="flex items-center space-x-2" data-testid="optimize-route-button">
              <Route className="h-4 w-4" />
              <span>Optimize Route</span>
            </Button>
          </div>

          {/* Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card data-testid="metric-total-pickups">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                    <Truck className="h-5 w-5" />
                  </div>
                  <span className="text-xs text-muted-foreground">This Month</span>
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">{metrics.totalPickups}</div>
                <div className="text-sm text-muted-foreground">Total Pickups</div>
                <div className="text-xs text-primary mt-2">Assigned to you</div>
              </CardContent>
            </Card>

            <Card data-testid="metric-completed">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-accent/10 text-accent rounded-lg flex items-center justify-center">
                    <CheckCircle className="h-5 w-5" />
                  </div>
                  <span className="text-xs text-muted-foreground">This Month</span>
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">{metrics.completedPickups}</div>
                <div className="text-sm text-muted-foreground">Completed</div>
                <div className="text-xs text-primary mt-2">{completionRate}% completion rate</div>
              </CardContent>
            </Card>

            <Card data-testid="metric-pending">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                    <AlertCircle className="h-5 w-5" />
                  </div>
                  <span className="text-xs text-muted-foreground">Pending</span>
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">{metrics.pendingPickups}</div>
                <div className="text-sm text-muted-foreground">Pending Pickups</div>
                <div className="text-xs text-accent mt-2">Ready for collection</div>
              </CardContent>
            </Card>

            <Card data-testid="metric-earnings">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-accent/10 text-accent rounded-lg flex items-center justify-center">
                    <DollarSign className="h-5 w-5" />
                  </div>
                  <span className="text-xs text-muted-foreground">This Month</span>
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">${metrics.totalEarnings}</div>
                <div className="text-sm text-muted-foreground">Total Earnings</div>
                <div className="text-xs text-primary mt-2">$25 per pickup</div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <Card data-testid="pickup-status-chart">
              <CardHeader>
                <CardTitle>Pickup Status Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <PieChart data={pickupStatusData} className="w-full h-full" />
                </div>
              </CardContent>
            </Card>

            <Card data-testid="weekly-pickups-chart">
              <CardHeader>
                <CardTitle>Weekly Pickup Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <LineChart data={weeklyPickupsData} className="w-full h-full" />
                </div>
              </CardContent>
            </Card>

            <Card data-testid="monthly-earnings-chart">
              <CardHeader>
                <CardTitle>Monthly Earnings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <BarChart data={monthlyEarningsData} className="w-full h-full" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Available Pickups */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <Card data-testid="available-pickups">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Available Pickups</span>
                  <Badge variant="secondary">{availablePickups.length}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {availablePickups.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      No available pickups at the moment.
                    </div>
                  ) : (
                    availablePickups.slice(0, 5).map((pickup) => (
                      <div key={pickup.id} className="border border-border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h4 className="font-medium text-foreground">{pickup.wasteType}</h4>
                            <p className="text-sm text-muted-foreground">{pickup.weight}kg</p>
                          </div>
                          <Badge className={getStatusColor(pickup.status)}>
                            {pickup.status}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-3">
                          <MapPin className="h-4 w-4" />
                          <span className="truncate">{pickup.address}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-3">
                          <Calendar className="h-4 w-4" />
                          <span>{new Date(pickup.scheduledDate).toLocaleDateString()}</span>
                          <Clock className="h-4 w-4 ml-2" />
                          <span>{pickup.timeSlot}</span>
                        </div>
                        <Button
                          size="sm"
                          className="w-full"
                          onClick={() => handleAcceptPickup(pickup.id)}
                          data-testid={`accept-pickup-${pickup.id}`}
                        >
                          Accept Pickup
                        </Button>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>

            {/* My Pickups */}
            <Card data-testid="my-pickups">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>My Pickups</span>
                  <Badge variant="secondary">{pickups.length}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {isLoading ? (
                    <div className="text-center py-8 text-muted-foreground">Loading...</div>
                  ) : pickups.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      No pickups assigned yet. Check available pickups to get started!
                    </div>
                  ) : (
                    pickups.map((pickup) => (
                      <div key={pickup.id} className="border border-border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h4 className="font-medium text-foreground">{pickup.wasteType}</h4>
                            <p className="text-sm text-muted-foreground">{pickup.weight}kg</p>
                          </div>
                          <Badge className={getStatusColor(pickup.status)}>
                            {pickup.status}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-3">
                          <MapPin className="h-4 w-4" />
                          <span className="truncate">{pickup.address}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-3">
                          <Calendar className="h-4 w-4" />
                          <span>{new Date(pickup.scheduledDate).toLocaleDateString()}</span>
                          <Clock className="h-4 w-4 ml-2" />
                          <span>{pickup.timeSlot}</span>
                        </div>
                        {getNextStatus(pickup.status) && (
                          <Button
                            size="sm"
                            className="w-full"
                            onClick={() => handleUpdateStatus(pickup.id, getNextStatus(pickup.status))}
                            data-testid={`update-status-${pickup.id}`}
                          >
                            {getNextStatus(pickup.status) === "collected" ? "Mark as Collected" : "Mark as Completed"}
                          </Button>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Performance Summary */}
          <Card data-testid="performance-summary">
            <CardHeader>
              <CardTitle>Performance Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary mb-2">{completionRate}%</div>
                  <div className="text-sm text-muted-foreground">Completion Rate</div>
                  <div className="flex items-center justify-center mt-2">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${i < 4 ? 'text-yellow-500 fill-current' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent mb-2">2.3</div>
                  <div className="text-sm text-muted-foreground">Avg. Hours per Pickup</div>
                  <div className="text-xs text-muted-foreground mt-2">15% faster than average</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary mb-2">98%</div>
                  <div className="text-sm text-muted-foreground">Customer Satisfaction</div>
                  <div className="text-xs text-muted-foreground mt-2">Based on 45 reviews</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
