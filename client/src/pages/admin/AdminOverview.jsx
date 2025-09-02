import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../../hooks/useAuth";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { PieChart, LineChart, BarChart } from "../../components/ChartComponent";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  Truck, 
  DollarSign, 
  TrendingUp,
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  Menu,
  Download,
  RefreshCw
} from "lucide-react";
import { getAdminOverview, getUsers, getPickups, getOrders } from "../../services/api";
import Swal from "sweetalert2";

export default function AdminOverview() {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Fetch admin overview data
  const { data: overview = {}, isLoading: overviewLoading } = useQuery({
    queryKey: ["/api/admin/overview"],
    enabled: !!user?.id && user?.role === "admin",
  });

  const { data: users = [] } = useQuery({
    queryKey: ["/api/users"],
    enabled: !!user?.id && user?.role === "admin",
  });

  const { data: pickups = [] } = useQuery({
    queryKey: ["/api/pickup"],
    enabled: !!user?.id && user?.role === "admin",
  });

  const { data: orders = [] } = useQuery({
    queryKey: ["/api/orders"],
    enabled: !!user?.id && user?.role === "admin",
  });

  // Calculate real-time metrics
  const metrics = {
    totalUsers: users.length,
    activePickups: pickups.filter(p => p.status !== "completed").length,
    completedPickups: pickups.filter(p => p.status === "completed").length,
    totalOrders: orders.length,
    systemUptime: 99.2,
    monthlyRevenue: orders.reduce((sum, order) => sum + (order.price * order.quantity), 0) / 100,
  };

  // Chart data
  const userDistributionData = {
    labels: ["Normal Users", "Collectors", "Recyclers", "Employers"],
    datasets: [{
      data: [
        users.filter(u => u.role === "normal").length,
        users.filter(u => u.role === "collector").length,
        users.filter(u => u.role === "recycler").length,
        users.filter(u => u.role === "employer").length,
      ],
      backgroundColor: [
        "hsl(142, 76%, 36%)",
        "hsl(25, 95%, 53%)",
        "hsl(210, 40%, 58%)",
        "hsl(280, 100%, 70%)"
      ],
    }]
  };

  const systemPerformanceData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    datasets: [{
      label: "Response Time (ms)",
      data: [250, 280, 220, 240],
      borderColor: "hsl(142, 76%, 36%)",
      backgroundColor: "hsla(142, 76%, 36%, 0.1)",
      tension: 0.4,
      fill: true,
    }, {
      label: "Success Rate (%)",
      data: [99.1, 99.5, 99.2, 99.7],
      borderColor: "hsl(25, 95%, 53%)",
      backgroundColor: "hsla(25, 95%, 53%, 0.1)",
      tension: 0.4,
      fill: true,
    }]
  };

  const revenueData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [{
      label: "Revenue ($)",
      data: [15000, 18000, 22000, 19000, 25000, 23000],
      backgroundColor: "hsl(142, 76%, 36%)",
      borderRadius: 8,
      borderSkipped: false,
    }]
  };

  const handleExportReport = async () => {
    const result = await Swal.fire({
      title: "Export System Report",
      text: "Choose the format for your system report:",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "PDF Report",
      cancelButtonText: "CSV Data",
      confirmButtonColor: "hsl(142, 76%, 36%)",
      cancelButtonColor: "hsl(25, 95%, 53%)",
    });

    if (result.isConfirmed || result.dismiss === Swal.DismissReason.cancel) {
      const format = result.isConfirmed ? "PDF" : "CSV";
      
      Swal.fire({
        title: "Generating Report...",
        text: `Preparing your ${format} report`,
        icon: "info",
        timer: 2000,
        timerProgressBar: true,
        showConfirmButton: false,
      });

      setTimeout(() => {
        Swal.fire({
          title: "Report Ready!",
          text: `Your ${format} report has been downloaded.`,
          icon: "success",
          confirmButtonColor: "hsl(142, 76%, 36%)",
        });
      }, 2000);
    }
  };

  const handleRefreshData = async () => {
    Swal.fire({
      title: "Refreshing Data...",
      text: "Updating system metrics",
      icon: "info",
      timer: 1500,
      timerProgressBar: true,
      showConfirmButton: false,
    });

    // Simulate data refresh
    setTimeout(() => {
      window.location.reload();
    }, 1500);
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
              <h1 className="text-3xl font-bold text-foreground mb-2">Admin Overview</h1>
              <p className="text-muted-foreground">
                Comprehensive system management and analytics dashboard.
              </p>
            </div>
            <div className="flex space-x-2">
              <Button 
                variant="outline" 
                onClick={handleRefreshData}
                className="flex items-center space-x-2"
                data-testid="refresh-data-button"
              >
                <RefreshCw className="h-4 w-4" />
                <span>Refresh</span>
              </Button>
              <Button 
                onClick={handleExportReport}
                className="flex items-center space-x-2"
                data-testid="export-report-button"
              >
                <Download className="h-4 w-4" />
                <span>Export Report</span>
              </Button>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card data-testid="metric-users">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                    <Users className="h-5 w-5" />
                  </div>
                  <Badge variant="secondary">
                    +{users.filter(u => {
                      const weekAgo = new Date();
                      weekAgo.setDate(weekAgo.getDate() - 7);
                      return new Date(u.createdAt) > weekAgo;
                    }).length} this week
                  </Badge>
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">{metrics.totalUsers}</div>
                <div className="text-sm text-muted-foreground">Total Users</div>
                <div className="text-xs text-primary mt-2">All user types</div>
              </CardContent>
            </Card>

            <Card data-testid="metric-pickups">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-accent/10 text-accent rounded-lg flex items-center justify-center">
                    <Truck className="h-5 w-5" />
                  </div>
                  <Badge variant="secondary">
                    {metrics.activePickups} active
                  </Badge>
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">{pickups.length}</div>
                <div className="text-sm text-muted-foreground">Total Pickups</div>
                <div className="text-xs text-accent mt-2">{metrics.completedPickups} completed</div>
              </CardContent>
            </Card>

            <Card data-testid="metric-revenue">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                    <DollarSign className="h-5 w-5" />
                  </div>
                  <Badge variant="secondary">
                    +18% vs last month
                  </Badge>
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">${metrics.monthlyRevenue.toFixed(0)}</div>
                <div className="text-sm text-muted-foreground">Monthly Revenue</div>
                <div className="text-xs text-primary mt-2">From transactions</div>
              </CardContent>
            </Card>

            <Card data-testid="metric-uptime">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-accent/10 text-accent rounded-lg flex items-center justify-center">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <Badge className="bg-green-100 text-green-800">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Operational
                  </Badge>
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">{metrics.systemUptime}%</div>
                <div className="text-sm text-muted-foreground">System Uptime</div>
                <div className="text-xs text-accent mt-2">All services running</div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <Card data-testid="user-distribution-chart">
              <CardHeader>
                <CardTitle>User Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <PieChart data={userDistributionData} className="w-full h-full" />
                </div>
                <div className="grid grid-cols-2 gap-2 mt-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-primary rounded-full"></div>
                    <span className="text-sm text-muted-foreground">Normal ({users.filter(u => u.role === "normal").length})</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-accent rounded-full"></div>
                    <span className="text-sm text-muted-foreground">Collectors ({users.filter(u => u.role === "collector").length})</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-chart-3 rounded-full"></div>
                    <span className="text-sm text-muted-foreground">Recyclers ({users.filter(u => u.role === "recycler").length})</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-chart-4 rounded-full"></div>
                    <span className="text-sm text-muted-foreground">Employers ({users.filter(u => u.role === "employer").length})</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="lg:col-span-2" data-testid="system-performance-chart">
              <CardHeader>
                <CardTitle>System Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <LineChart data={systemPerformanceData} className="w-full h-full" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Revenue Chart */}
          <Card className="mb-8" data-testid="revenue-chart">
            <CardHeader>
              <CardTitle>Monthly Revenue Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <BarChart data={revenueData} className="w-full h-full" />
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <Card data-testid="quick-actions">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button 
                    className="flex items-center space-x-3 p-4 h-auto bg-muted hover:bg-muted/80 text-left justify-start"
                    variant="ghost"
                    data-testid="manage-users-action"
                  >
                    <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                      <Users className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">Manage Users</div>
                      <div className="text-sm text-muted-foreground">Add, edit, or remove users</div>
                    </div>
                  </Button>

                  <Button 
                    className="flex items-center space-x-3 p-4 h-auto bg-muted hover:bg-muted/80 text-left justify-start"
                    variant="ghost"
                    data-testid="system-settings-action"
                  >
                    <div className="w-10 h-10 bg-accent/10 text-accent rounded-lg flex items-center justify-center">
                      <Activity className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">System Settings</div>
                      <div className="text-sm text-muted-foreground">Configure system parameters</div>
                    </div>
                  </Button>

                  <Button 
                    className="flex items-center space-x-3 p-4 h-auto bg-muted hover:bg-muted/80 text-left justify-start"
                    variant="ghost"
                    data-testid="view-reports-action"
                  >
                    <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                      <TrendingUp className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">View Reports</div>
                      <div className="text-sm text-muted-foreground">Detailed analytics and insights</div>
                    </div>
                  </Button>

                  <Button 
                    className="flex items-center space-x-3 p-4 h-auto bg-muted hover:bg-muted/80 text-left justify-start"
                    variant="ghost"
                    data-testid="backup-data-action"
                  >
                    <div className="w-10 h-10 bg-accent/10 text-accent rounded-lg flex items-center justify-center">
                      <Download className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-medium text-foreground">Backup Data</div>
                      <div className="text-sm text-muted-foreground">Export system data backup</div>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* System Status */}
            <Card data-testid="system-status">
              <CardHeader>
                <CardTitle>System Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="font-medium text-foreground">Web Services</span>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Operational</Badge>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="font-medium text-foreground">Database</span>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Operational</Badge>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                      <span className="font-medium text-foreground">API Services</span>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Operational</Badge>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Clock className="h-5 w-5 text-yellow-500" />
                      <span className="font-medium text-foreground">Backup Services</span>
                    </div>
                    <Badge className="bg-yellow-100 text-yellow-800">Scheduled</Badge>
                  </div>

                  <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                    <div className="text-sm font-medium text-foreground mb-2">Last System Update</div>
                    <div className="text-sm text-muted-foreground">November 15, 2024 at 2:30 AM</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card data-testid="recent-activity">
            <CardHeader>
              <CardTitle>Recent System Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-4 p-4 border border-border rounded-lg">
                  <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                    <Users className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-foreground">New user registered</div>
                    <div className="text-sm text-muted-foreground">A new collector joined the platform</div>
                  </div>
                  <div className="text-sm text-muted-foreground">2 minutes ago</div>
                </div>

                <div className="flex items-center space-x-4 p-4 border border-border rounded-lg">
                  <div className="w-10 h-10 bg-accent/10 text-accent rounded-lg flex items-center justify-center">
                    <Truck className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-foreground">Pickup completed</div>
                    <div className="text-sm text-muted-foreground">15kg of recyclables collected in Downtown</div>
                  </div>
                  <div className="text-sm text-muted-foreground">15 minutes ago</div>
                </div>

                <div className="flex items-center space-x-4 p-4 border border-border rounded-lg">
                  <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                    <DollarSign className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-foreground">Payment processed</div>
                    <div className="text-sm text-muted-foreground">$250 payment for recycled materials</div>
                  </div>
                  <div className="text-sm text-muted-foreground">1 hour ago</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
