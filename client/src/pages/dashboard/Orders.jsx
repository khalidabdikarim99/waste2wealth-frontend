import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../../hooks/useAuth";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  ShoppingCart, 
  Package, 
  Truck, 
  CheckCircle,
  Clock,
  Search,
  Filter,
  Menu,
  Eye,
  RotateCcw
} from "lucide-react";
import { getOrders, updateOrder } from "../../services/api";
import Swal from "sweetalert2";

export default function Orders() {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const queryClient = useQueryClient();

  // Fetch orders for the current user
  const { data: orders = [], isLoading } = useQuery({
    queryKey: ["/api/orders", { userId: user?.id }],
    enabled: !!user?.id,
  });

  const updateOrderMutation = useMutation({
    mutationFn: ({ id, updates }) => updateOrder(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
    },
  });

  // Filter and sort orders
  const filteredOrders = orders
    .filter(order => {
      const matchesSearch = order.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           order.description?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === "all" || order.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.createdAt) - new Date(a.createdAt);
        case "oldest":
          return new Date(a.createdAt) - new Date(b.createdAt);
        case "price_high":
          return (b.price * b.quantity) - (a.price * a.quantity);
        case "price_low":
          return (a.price * a.quantity) - (b.price * b.quantity);
        default:
          return 0;
      }
    });

  // Calculate statistics
  const stats = {
    total: orders.length,
    pending: orders.filter(order => order.status === "pending").length,
    confirmed: orders.filter(order => order.status === "confirmed").length,
    shipped: orders.filter(order => order.status === "shipped").length,
    delivered: orders.filter(order => order.status === "delivered").length,
    totalValue: orders.reduce((sum, order) => sum + (order.price * order.quantity), 0) / 100,
  };

  const statusOptions = [
    { value: "all", label: "All Orders" },
    { value: "pending", label: "Pending" },
    { value: "confirmed", label: "Confirmed" },
    { value: "shipped", label: "Shipped" },
    { value: "delivered", label: "Delivered" },
    { value: "cancelled", label: "Cancelled" }
  ];

  const sortOptions = [
    { value: "newest", label: "Newest First" },
    { value: "oldest", label: "Oldest First" },
    { value: "price_high", label: "Price: High to Low" },
    { value: "price_low", label: "Price: Low to High" }
  ];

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

  const getStatusIcon = (status) => {
    switch (status) {
      case "delivered": return CheckCircle;
      case "shipped": return Truck;
      case "confirmed": return Package;
      case "pending": return Clock;
      case "cancelled": return RotateCcw;
      default: return Clock;
    }
  };

  const handleUpdateOrderStatus = async (orderId, currentStatus) => {
    const nextStatusMap = {
      "pending": "confirmed",
      "confirmed": "shipped",
      "shipped": "delivered"
    };

    const nextStatus = nextStatusMap[currentStatus];
    if (!nextStatus) return;

    try {
      const result = await Swal.fire({
        title: "Update Order Status",
        text: `Mark this order as ${nextStatus}?`,
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "hsl(142, 76%, 36%)",
        cancelButtonColor: "hsl(0, 84%, 60%)",
        confirmButtonText: `Mark as ${nextStatus}`,
      });

      if (result.isConfirmed) {
        await updateOrderMutation.mutateAsync({
          id: orderId,
          updates: { status: nextStatus }
        });

        Swal.fire({
          title: "Status Updated!",
          text: `Order has been marked as ${nextStatus}.`,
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

  const handleCancelOrder = async (orderId) => {
    try {
      const result = await Swal.fire({
        title: "Cancel Order",
        text: "Are you sure you want to cancel this order? This action cannot be undone.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "hsl(0, 84%, 60%)",
        cancelButtonColor: "hsl(142, 76%, 36%)",
        confirmButtonText: "Yes, cancel order",
        cancelButtonText: "Keep order"
      });

      if (result.isConfirmed) {
        await updateOrderMutation.mutateAsync({
          id: orderId,
          updates: { status: "cancelled" }
        });

        Swal.fire({
          title: "Order Cancelled",
          text: "The order has been cancelled successfully.",
          icon: "success",
          confirmButtonColor: "hsl(142, 76%, 36%)",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "Failed to cancel order.",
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
              <h1 className="text-3xl font-bold text-foreground mb-2">Orders</h1>
              <p className="text-muted-foreground">
                Track and manage your orders and transactions.
              </p>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
            <Card data-testid="stat-total">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <ShoppingCart className="h-5 w-5 text-muted-foreground" />
                  <span className="text-2xl font-bold text-foreground">{stats.total}</span>
                </div>
                <div className="text-sm text-muted-foreground">Total Orders</div>
              </CardContent>
            </Card>

            <Card data-testid="stat-pending">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <Clock className="h-5 w-5 text-yellow-500" />
                  <span className="text-2xl font-bold text-foreground">{stats.pending}</span>
                </div>
                <div className="text-sm text-muted-foreground">Pending</div>
              </CardContent>
            </Card>

            <Card data-testid="stat-confirmed">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <Package className="h-5 w-5 text-blue-500" />
                  <span className="text-2xl font-bold text-foreground">{stats.confirmed}</span>
                </div>
                <div className="text-sm text-muted-foreground">Confirmed</div>
              </CardContent>
            </Card>

            <Card data-testid="stat-shipped">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <Truck className="h-5 w-5 text-blue-600" />
                  <span className="text-2xl font-bold text-foreground">{stats.shipped}</span>
                </div>
                <div className="text-sm text-muted-foreground">Shipped</div>
              </CardContent>
            </Card>

            <Card data-testid="stat-delivered">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-2xl font-bold text-foreground">{stats.delivered}</span>
                </div>
                <div className="text-sm text-muted-foreground">Delivered</div>
              </CardContent>
            </Card>
          </div>

          {/* Filters and Search */}
          <Card className="mb-8">
            <CardContent className="pt-6">
              <div className="flex flex-col lg:flex-row gap-4">
                {/* Search */}
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search orders..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    data-testid="search-orders"
                  />
                </div>

                {/* Status Filter */}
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

                {/* Sort */}
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full lg:w-48" data-testid="sort-orders">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {sortOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Orders List */}
          <Card data-testid="orders-list">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Order History</span>
                <Badge variant="secondary">{filteredOrders.length} orders</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="text-center py-12 text-muted-foreground">Loading orders...</div>
              ) : filteredOrders.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  {orders.length === 0 
                    ? "No orders yet. Start by browsing our recycled products marketplace!"
                    : "No orders match your current filters."
                  }
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredOrders.map((order) => {
                    const StatusIcon = getStatusIcon(order.status);
                    const canUpdate = ["pending", "confirmed", "shipped"].includes(order.status);
                    const canCancel = ["pending", "confirmed"].includes(order.status);

                    return (
                      <div key={order.id} className="border border-border rounded-lg p-6" data-testid={`order-${order.id}`}>
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                          <div className="flex items-start space-x-4">
                            <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center flex-shrink-0">
                              <StatusIcon className="h-6 w-6" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-foreground mb-1">{order.itemName}</h3>
                              <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                                {order.description}
                              </p>
                              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                                <span>Order #{order.id.slice(-8)}</span>
                                <span>Qty: {order.quantity}</span>
                                <span>Date: {formatDate(order.createdAt)}</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-col lg:items-end space-y-3">
                            <div className="flex items-center space-x-3">
                              <Badge className={getStatusColor(order.status)}>
                                {order.status}
                              </Badge>
                              <span className="text-lg font-semibold text-foreground">
                                ${((order.price * order.quantity) / 100).toFixed(2)}
                              </span>
                            </div>

                            <div className="flex space-x-2">
                              <Button
                                size="sm"
                                variant="outline"
                                data-testid={`view-order-${order.id}`}
                              >
                                <Eye className="h-4 w-4 mr-1" />
                                View
                              </Button>

                              {canUpdate && (
                                <Button
                                  size="sm"
                                  onClick={() => handleUpdateOrderStatus(order.id, order.status)}
                                  data-testid={`update-order-${order.id}`}
                                >
                                  Update Status
                                </Button>
                              )}

                              {canCancel && (
                                <Button
                                  size="sm"
                                  variant="destructive"
                                  onClick={() => handleCancelOrder(order.id)}
                                  data-testid={`cancel-order-${order.id}`}
                                >
                                  Cancel
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Summary */}
          {orders.length > 0 && (
            <Card className="mt-8" data-testid="orders-summary">
              <CardContent className="pt-6">
                <div className="text-center">
                  <h3 className="text-lg font-semibold text-foreground mb-2">Order Summary</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <div className="text-2xl font-bold text-primary mb-1">{stats.total}</div>
                      <div className="text-sm text-muted-foreground">Total Orders</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-accent mb-1">${stats.totalValue.toFixed(2)}</div>
                      <div className="text-sm text-muted-foreground">Total Value</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-primary mb-1">
                        {stats.total > 0 ? Math.round((stats.delivered / stats.total) * 100) : 0}%
                      </div>
                      <div className="text-sm text-muted-foreground">Completion Rate</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </main>
      </div>
    </div>
  );
}
