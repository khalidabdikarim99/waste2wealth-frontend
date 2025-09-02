import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../../hooks/useAuth";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { PieChart, LineChart, BarChart } from "../../components/ChartComponent";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ClipboardList, 
  Scale, 
  DollarSign, 
  TrendingUp, 
  Download,
  Truck,
  Package,
  Calendar,
  Menu
} from "lucide-react";
import { getPickups, getOrders } from "../../services/api";
import Swal from "sweetalert2";

export default function Overview() {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Fetch user's pickups
  const { data: pickups = [], isLoading: pickupsLoading } = useQuery({
    queryKey: ["/api/pickup", { userId: user?.id }],
    enabled: !!user?.id,
  });

  // Fetch user's orders
  const { data: orders = [], isLoading: ordersLoading } = useQuery({
    queryKey: ["/api/orders", { userId: user?.id }],
    enabled: !!user?.id,
  });

  // Calculate metrics
  const metrics = {
    totalPickups: pickups.length,
    totalWeight: pickups.reduce((sum, pickup) => sum + (pickup.weight || 0), 0),
    totalEarnings: orders.reduce((sum, order) => sum + (order.price || 0), 0) / 100,
    completedPickups: pickups.filter(p => p.status === "completed").length,
  };

  const efficiencyRate = metrics.totalPickups > 0 
    ? Math.round((metrics.completedPickups / metrics.totalPickups) * 100)
    : 0;

  // Chart data
  const wasteTypesData = {
    labels: ["Plastic", "Paper", "Metal", "Glass", "Electronic", "Organic"],
    datasets: [{
      data: [35, 25, 20, 15, 3, 2],
      backgroundColor: [
        "hsl(142, 76%, 36%)",
        "hsl(25, 95%, 53%)",
        "hsl(210, 40%, 58%)",
        "hsl(280, 100%, 70%)",
        "hsl(160, 60%, 45%)",
        "hsl(200, 85%, 60%)",
      ],
    }]
  };

  const trendsData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [{
      label: "Collections",
      data: [12, 15, 18, 22, 16, 25],
      borderColor: "hsl(142, 76%, 36%)",
      backgroundColor: "hsla(142, 76%, 36%, 0.1)",
      tension: 0.4,
      fill: true,
    }]
  };

  const handleExportData = async () => {
    const result = await Swal.fire({
      title: "Export Dashboard Data",
      text: "Choose the format for your data export:",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "CSV Format",
      cancelButtonText: "PDF Report",
      confirmButtonColor: "hsl(142, 76%, 36%)",
      cancelButtonColor: "hsl(25, 95%, 53%)",
    });

    if (result.isConfirmed || result.dismiss === Swal.DismissReason.cancel) {
      const format = result.isConfirmed ? "CSV" : "PDF";
      
      Swal.fire({
        title: "Exporting...",
        text: `Preparing your ${format} export`,
        icon: "info",
        timer: 2000,
        timerProgressBar: true,
        showConfirmButton: false,
      });

      // Simulate export process
      setTimeout(() => {
        Swal.fire({
          title: "Export Complete!",
          text: `Your ${format} file has been downloaded.`,
          icon: "success",
          confirmButtonColor: "hsl(142, 76%, 36%)",
        });
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="flex">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        
        <main className="flex-1 p-6 lg:p-8">
          {/* Mobile menu button */}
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
              <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard Overview</h1>
              <p className="text-muted-foreground">
                Welcome back, {user?.firstName}! Here's your waste management summary.
              </p>
            </div>
            <Button onClick={handleExportData} className="flex items-center space-x-2" data-testid="export-button">
              <Download className="h-4 w-4" />
              <span>Export Data</span>
            </Button>
          </div>

          {/* Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card data-testid="metric-pickups">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                    <ClipboardList className="h-5 w-5" />
                  </div>
                  <span className="text-xs text-muted-foreground">This Month</span>
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">{metrics.totalPickups}</div>
                <div className="text-sm text-muted-foreground">Total Pickups</div>
                <div className="text-xs text-primary mt-2">Active requests</div>
              </CardContent>
            </Card>

            <Card data-testid="metric-weight">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-accent/10 text-accent rounded-lg flex items-center justify-center">
                    <Scale className="h-5 w-5" />
                  </div>
                  <span className="text-xs text-muted-foreground">This Month</span>
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">{metrics.totalWeight}kg</div>
                <div className="text-sm text-muted-foreground">Waste Collected</div>
                <div className="text-xs text-primary mt-2">Total weight</div>
              </CardContent>
            </Card>

            <Card data-testid="metric-earnings">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                    <DollarSign className="h-5 w-5" />
                  </div>
                  <span className="text-xs text-muted-foreground">This Month</span>
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">${metrics.totalEarnings.toFixed(2)}</div>
                <div className="text-sm text-muted-foreground">Total Earnings</div>
                <div className="text-xs text-primary mt-2">From orders</div>
              </CardContent>
            </Card>

            <Card data-testid="metric-efficiency">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-accent/10 text-accent rounded-lg flex items-center justify-center">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <span className="text-xs text-muted-foreground">This Month</span>
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">{efficiencyRate}%</div>
                <div className="text-sm text-muted-foreground">Completion Rate</div>
                <div className="text-xs text-primary mt-2">Efficiency score</div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Waste Types Chart */}
            <Card data-testid="waste-types-chart">
              <CardHeader>
                <CardTitle className="flex justify-between items-center">
                  <span>Waste Types Distribution</span>
                  <Button variant="ghost" size="icon">
                    <span className="material-icons text-sm">more_vert</span>
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 mb-4">
                  <PieChart data={wasteTypesData} className="w-full h-full" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-primary rounded-full"></div>
                    <span className="text-sm text-muted-foreground">Plastic (35%)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-accent rounded-full"></div>
                    <span className="text-sm text-muted-foreground">Paper (25%)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-chart-3 rounded-full"></div>
                    <span className="text-sm text-muted-foreground">Metal (20%)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-chart-4 rounded-full"></div>
                    <span className="text-sm text-muted-foreground">Glass (15%)</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Monthly Trends Chart */}
            <Card data-testid="trends-chart">
              <CardHeader>
                <CardTitle className="flex justify-between items-center">
                  <span>Monthly Collection Trends</span>
                  <Button variant="ghost" size="icon">
                    <span className="material-icons text-sm">more_vert</span>
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <LineChart data={trendsData} className="w-full h-full" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card data-testid="recent-activity">
            <CardHeader>
              <CardTitle className="flex justify-between items-center">
                <span>Recent Activity</span>
                <Button variant="link" className="text-primary p-0">View All</Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pickupsLoading ? (
                  <div className="text-center py-8 text-muted-foreground">Loading activities...</div>
                ) : pickups.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    No recent activities. Start by requesting a pickup!
                  </div>
                ) : (
                  pickups.slice(0, 3).map((pickup, index) => (
                    <div key={pickup.id || index} className="flex items-center space-x-4 p-4 hover:bg-muted rounded-lg transition-colors">
                      <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                        <Truck className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-foreground">
                          Pickup request for {pickup.wasteType}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {pickup.weight}kg - Status: {pickup.status}
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {pickup.createdAt ? new Date(pickup.createdAt).toLocaleDateString() : "Recently"}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
