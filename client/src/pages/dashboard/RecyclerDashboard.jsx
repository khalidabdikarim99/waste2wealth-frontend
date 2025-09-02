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
import { 
  Recycle, 
  Package, 
  TrendingUp, 
  DollarSign,
  Factory,
  Beaker,
  BarChart3,
  Menu,
  Plus,
  Edit,
  Trash2
} from "lucide-react";
import { createOrder, getOrders, updateOrder } from "../../services/api";
import Swal from "sweetalert2";

export default function RecyclerDashboard() {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showCreateOrder, setShowCreateOrder] = useState(false);
  const [orderForm, setOrderForm] = useState({
    itemName: "",
    description: "",
    price: "",
    quantity: "",
    images: null
  });
  const queryClient = useQueryClient();

  // Fetch orders where user is seller (recycled goods they're selling)
  const { data: myOrders = [], isLoading } = useQuery({
    queryKey: ["/api/orders", { userId: user?.id }],
    enabled: !!user?.id,
  });

  const createOrderMutation = useMutation({
    mutationFn: createOrder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
      setShowCreateOrder(false);
      setOrderForm({
        itemName: "",
        description: "",
        price: "",
        quantity: "",
        images: null
      });
    },
  });

  const updateOrderMutation = useMutation({
    mutationFn: ({ id, updates }) => updateOrder(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
    },
  });

  // Calculate metrics
  const metrics = {
    totalOrders: myOrders.length,
    activeOrders: myOrders.filter(order => order.status === "pending" || order.status === "confirmed").length,
    totalRevenue: myOrders.filter(order => order.status === "delivered").reduce((sum, order) => sum + (order.price * order.quantity), 0) / 100,
    materialProcessed: myOrders.reduce((sum, order) => sum + order.quantity, 0),
  };

  // Chart data
  const materialTypesData = {
    labels: ["Plastic", "Paper", "Metal", "Glass", "Electronics"],
    datasets: [{
      data: [35, 25, 20, 15, 5],
      backgroundColor: [
        "hsl(142, 76%, 36%)",
        "hsl(25, 95%, 53%)",
        "hsl(210, 40%, 58%)",
        "hsl(280, 100%, 70%)",
        "hsl(160, 60%, 45%)"
      ],
    }]
  };

  const monthlyRevenueData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [{
      label: "Revenue ($)",
      data: [2400, 2800, 3200, 2900, 3500, 3100],
      borderColor: "hsl(142, 76%, 36%)",
      backgroundColor: "hsla(142, 76%, 36%, 0.1)",
      tension: 0.4,
      fill: true,
    }]
  };

  const processingVolumeData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    datasets: [{
      label: "Volume (tons)",
      data: [12, 19, 15, 22],
      backgroundColor: "hsl(142, 76%, 36%)",
      borderRadius: 8,
      borderSkipped: false,
    }]
  };

  const handleCreateOrder = async (e) => {
    e.preventDefault();
    
    try {
      const result = await Swal.fire({
        title: "Create Recycled Product Order?",
        html: `
          <div class="text-left">
            <p><strong>Item:</strong> ${orderForm.itemName}</p>
            <p><strong>Quantity:</strong> ${orderForm.quantity}</p>
            <p><strong>Price:</strong> $${(parseInt(orderForm.price) / 100).toFixed(2)} each</p>
          </div>
        `,
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "hsl(142, 76%, 36%)",
        cancelButtonColor: "hsl(0, 84%, 60%)",
        confirmButtonText: "Create Order",
      });

      if (result.isConfirmed) {
        await createOrderMutation.mutateAsync({
          ...orderForm,
          sellerId: user.id,
          buyerId: user.id, // Temporary - will be assigned when someone buys
          price: parseInt(orderForm.price),
          quantity: parseInt(orderForm.quantity),
        });

        Swal.fire({
          title: "Order Created!",
          text: "Your recycled product order has been created successfully.",
          icon: "success",
          confirmButtonColor: "hsl(142, 76%, 36%)",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "Failed to create order.",
        icon: "error",
        confirmButtonColor: "hsl(142, 76%, 36%)",
      });
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      const result = await Swal.fire({
        title: `Update Order Status`,
        text: `Change order status to ${newStatus}?`,
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "hsl(142, 76%, 36%)",
        cancelButtonColor: "hsl(0, 84%, 60%)",
        confirmButtonText: "Update Status",
      });

      if (result.isConfirmed) {
        await updateOrderMutation.mutateAsync({
          id: orderId,
          updates: { status: newStatus }
        });

        Swal.fire({
          title: "Status Updated!",
          text: `Order status has been updated to ${newStatus}.`,
          icon: "success",
          confirmButtonColor: "hsl(142, 76%, 36%)",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "Failed to update order status.",
        icon: "error",
        confirmButtonColor: "hsl(142, 76%, 36%)",
      });
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "delivered": return "bg-green-100 text-green-800";
      case "shipped": return "bg-blue-100 text-blue-800";
      case "confirmed": return "bg-yellow-100 text-yellow-800";
      case "pending": return "bg-gray-100 text-gray-800";
      case "cancelled": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getNextStatus = (currentStatus) => {
    switch (currentStatus) {
      case "pending": return "confirmed";
      case "confirmed": return "shipped";
      case "shipped": return "delivered";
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
              <h1 className="text-3xl font-bold text-foreground mb-2">Recycler Dashboard</h1>
              <p className="text-muted-foreground">
                Manage your recycling operations and marketplace listings.
              </p>
            </div>
            <Button 
              className="flex items-center space-x-2" 
              onClick={() => setShowCreateOrder(true)}
              data-testid="create-order-button"
            >
              <Plus className="h-4 w-4" />
              <span>List Product</span>
            </Button>
          </div>

          {/* Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card data-testid="metric-total-orders">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                    <Package className="h-5 w-5" />
                  </div>
                  <span className="text-xs text-muted-foreground">Total</span>
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">{metrics.totalOrders}</div>
                <div className="text-sm text-muted-foreground">Product Listings</div>
                <div className="text-xs text-primary mt-2">All time</div>
              </CardContent>
            </Card>

            <Card data-testid="metric-active-orders">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-accent/10 text-accent rounded-lg flex items-center justify-center">
                    <TrendingUp className="h-5 w-5" />
                  </div>
                  <span className="text-xs text-muted-foreground">Active</span>
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">{metrics.activeOrders}</div>
                <div className="text-sm text-muted-foreground">Active Orders</div>
                <div className="text-xs text-accent mt-2">In progress</div>
              </CardContent>
            </Card>

            <Card data-testid="metric-revenue">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                    <DollarSign className="h-5 w-5" />
                  </div>
                  <span className="text-xs text-muted-foreground">Revenue</span>
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">${metrics.totalRevenue.toFixed(2)}</div>
                <div className="text-sm text-muted-foreground">Total Revenue</div>
                <div className="text-xs text-primary mt-2">From sales</div>
              </CardContent>
            </Card>

            <Card data-testid="metric-processed">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-accent/10 text-accent rounded-lg flex items-center justify-center">
                    <Factory className="h-5 w-5" />
                  </div>
                  <span className="text-xs text-muted-foreground">Processed</span>
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">{metrics.materialProcessed}</div>
                <div className="text-sm text-muted-foreground">Units Processed</div>
                <div className="text-xs text-accent mt-2">This month</div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <Card data-testid="material-types-chart">
              <CardHeader>
                <CardTitle>Material Types Processed</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <PieChart data={materialTypesData} className="w-full h-full" />
                </div>
              </CardContent>
            </Card>

            <Card data-testid="monthly-revenue-chart">
              <CardHeader>
                <CardTitle>Monthly Revenue Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <LineChart data={monthlyRevenueData} className="w-full h-full" />
                </div>
              </CardContent>
            </Card>

            <Card data-testid="processing-volume-chart">
              <CardHeader>
                <CardTitle>Weekly Processing Volume</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <BarChart data={processingVolumeData} className="w-full h-full" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Create Order Form Modal */}
          {showCreateOrder && (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
              <Card className="w-full max-w-md">
                <CardHeader>
                  <CardTitle>List Recycled Product</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleCreateOrder} className="space-y-4">
                    <div>
                      <Label htmlFor="itemName">Product Name</Label>
                      <Input
                        id="itemName"
                        value={orderForm.itemName}
                        onChange={(e) => setOrderForm({ ...orderForm, itemName: e.target.value })}
                        placeholder="e.g., Recycled Plastic Pellets"
                        required
                        data-testid="input-item-name"
                      />
                    </div>

                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        value={orderForm.description}
                        onChange={(e) => setOrderForm({ ...orderForm, description: e.target.value })}
                        placeholder="Describe your recycled product..."
                        rows={3}
                        data-testid="input-description"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="quantity">Quantity</Label>
                        <Input
                          id="quantity"
                          type="number"
                          value={orderForm.quantity}
                          onChange={(e) => setOrderForm({ ...orderForm, quantity: e.target.value })}
                          placeholder="0"
                          required
                          data-testid="input-quantity"
                        />
                      </div>

                      <div>
                        <Label htmlFor="price">Price (cents)</Label>
                        <Input
                          id="price"
                          type="number"
                          value={orderForm.price}
                          onChange={(e) => setOrderForm({ ...orderForm, price: e.target.value })}
                          placeholder="2500"
                          required
                          data-testid="input-price"
                        />
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <Button type="submit" className="flex-1" data-testid="submit-order">
                        Create Listing
                      </Button>
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={() => setShowCreateOrder(false)}
                        data-testid="cancel-order"
                      >
                        Cancel
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Orders Management */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <Card data-testid="active-orders">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Active Orders</span>
                  <Badge variant="secondary">{metrics.activeOrders}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {myOrders.filter(order => order.status !== "delivered" && order.status !== "cancelled").length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      No active orders. Create a new product listing to get started!
                    </div>
                  ) : (
                    myOrders.filter(order => order.status !== "delivered" && order.status !== "cancelled").map((order) => (
                      <div key={order.id} className="border border-border rounded-lg p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h4 className="font-medium text-foreground">{order.itemName}</h4>
                            <p className="text-sm text-muted-foreground">Qty: {order.quantity}</p>
                          </div>
                          <Badge className={getStatusColor(order.status)}>
                            {order.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{order.description}</p>
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-semibold text-foreground">
                            ${((order.price * order.quantity) / 100).toFixed(2)}
                          </span>
                          {getNextStatus(order.status) && (
                            <Button
                              size="sm"
                              onClick={() => handleUpdateOrderStatus(order.id, getNextStatus(order.status))}
                              data-testid={`update-order-${order.id}`}
                            >
                              Mark as {getNextStatus(order.status)}
                            </Button>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Processing Analytics */}
            <Card data-testid="processing-analytics">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Beaker className="h-5 w-5 mr-2" />
                  Processing Analytics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary mb-1">85%</div>
                      <div className="text-sm text-muted-foreground">Processing Efficiency</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-accent mb-1">12.5T</div>
                      <div className="text-sm text-muted-foreground">Monthly Volume</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Plastic Processing</span>
                        <span>85%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: "85%" }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Paper Processing</span>
                        <span>72%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-accent h-2 rounded-full" style={{ width: "72%" }}></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Metal Processing</span>
                        <span>90%</span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: "90%" }}></div>
                      </div>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full" data-testid="view-detailed-analytics">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    View Detailed Analytics
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Transactions */}
          <Card data-testid="recent-transactions">
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {myOrders.slice(0, 5).map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                        <Package className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-medium text-foreground">{order.itemName}</h4>
                        <p className="text-sm text-muted-foreground">
                          {order.quantity} units • {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-foreground">
                        ${((order.price * order.quantity) / 100).toFixed(2)}
                      </div>
                      <Badge className={getStatusColor(order.status)} variant="secondary">
                        {order.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
