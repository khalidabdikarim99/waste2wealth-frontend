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
  Bell, 
  Check, 
  Trash2, 
  Search,
  Filter,
  Menu,
  AlertCircle,
  Info,
  CheckCircle,
  XCircle,
  Clock
} from "lucide-react";
import { getNotifications, markNotificationAsRead } from "../../services/api";
import Swal from "sweetalert2";

export default function Notifications() {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const queryClient = useQueryClient();

  // Fetch notifications for the current user
  const { data: notifications = [], isLoading } = useQuery({
    queryKey: ["/api/notifications", user?.id],
    enabled: !!user?.id,
  });

  const markAsReadMutation = useMutation({
    mutationFn: markNotificationAsRead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/notifications"] });
    },
  });

  // Filter notifications
  const filteredNotifications = notifications.filter(notification => {
    const matchesSearch = notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         notification.message.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === "all" || notification.type === typeFilter;
    const matchesStatus = statusFilter === "all" || 
                         (statusFilter === "read" && notification.isRead) ||
                         (statusFilter === "unread" && !notification.isRead);
    
    return matchesSearch && matchesType && matchesStatus;
  });

  // Calculate statistics
  const stats = {
    total: notifications.length,
    unread: notifications.filter(n => !n.isRead).length,
    info: notifications.filter(n => n.type === "info").length,
    success: notifications.filter(n => n.type === "success").length,
    warning: notifications.filter(n => n.type === "warning").length,
    error: notifications.filter(n => n.type === "error").length,
  };

  const typeOptions = [
    { value: "all", label: "All Types" },
    { value: "info", label: "Info" },
    { value: "success", label: "Success" },
    { value: "warning", label: "Warning" },
    { value: "error", label: "Error" }
  ];

  const statusOptions = [
    { value: "all", label: "All Notifications" },
    { value: "unread", label: "Unread" },
    { value: "read", label: "Read" }
  ];

  const getNotificationIcon = (type) => {
    switch (type) {
      case "success": return CheckCircle;
      case "warning": return AlertCircle;
      case "error": return XCircle;
      case "info": 
      default: return Info;
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case "success": return "text-green-500";
      case "warning": return "text-yellow-500";
      case "error": return "text-red-500";
      case "info":
      default: return "text-blue-500";
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case "success": return "bg-green-100 text-green-800";
      case "warning": return "bg-yellow-100 text-yellow-800";
      case "error": return "bg-red-100 text-red-800";
      case "info":
      default: return "bg-blue-100 text-blue-800";
    }
  };

  const handleMarkAsRead = async (notificationId) => {
    try {
      await markAsReadMutation.mutateAsync(notificationId);
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "Failed to mark notification as read.",
        icon: "error",
        confirmButtonColor: "hsl(142, 76%, 36%)",
      });
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      const result = await Swal.fire({
        title: "Mark All as Read?",
        text: "This will mark all notifications as read.",
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "hsl(142, 76%, 36%)",
        cancelButtonColor: "hsl(0, 84%, 60%)",
        confirmButtonText: "Mark All as Read",
      });

      if (result.isConfirmed) {
        // Mark all unread notifications as read
        const unreadNotifications = notifications.filter(n => !n.isRead);
        await Promise.all(
          unreadNotifications.map(notification => 
            markAsReadMutation.mutateAsync(notification.id)
          )
        );

        Swal.fire({
          title: "All Marked as Read!",
          text: "All notifications have been marked as read.",
          icon: "success",
          confirmButtonColor: "hsl(142, 76%, 36%)",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "Failed to mark all notifications as read.",
        icon: "error",
        confirmButtonColor: "hsl(142, 76%, 36%)",
      });
    }
  };

  const handleDeleteNotification = async (notificationId) => {
    try {
      const result = await Swal.fire({
        title: "Delete Notification?",
        text: "This action cannot be undone.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "hsl(0, 84%, 60%)",
        cancelButtonColor: "hsl(142, 76%, 36%)",
        confirmButtonText: "Delete",
        cancelButtonText: "Cancel"
      });

      if (result.isConfirmed) {
        // TODO: Implement delete notification API call
        Swal.fire({
          title: "Deleted!",
          text: "Notification has been deleted.",
          icon: "success",
          confirmButtonColor: "hsl(142, 76%, 36%)",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "Failed to delete notification.",
        icon: "error",
        confirmButtonColor: "hsl(142, 76%, 36%)",
      });
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      return "Just now";
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else if (diffInHours < 48) {
      return "Yesterday";
    } else {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
      });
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
              <h1 className="text-3xl font-bold text-foreground mb-2">Notifications</h1>
              <p className="text-muted-foreground">
                Stay updated with your waste management activities.
              </p>
            </div>
            {stats.unread > 0 && (
              <Button 
                onClick={handleMarkAllAsRead}
                className="flex items-center space-x-2"
                data-testid="mark-all-read-button"
              >
                <Check className="h-4 w-4" />
                <span>Mark All as Read</span>
              </Button>
            )}
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 mb-8">
            <Card data-testid="stat-total">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <Bell className="h-5 w-5 text-muted-foreground" />
                  <span className="text-2xl font-bold text-foreground">{stats.total}</span>
                </div>
                <div className="text-sm text-muted-foreground">Total</div>
              </CardContent>
            </Card>

            <Card data-testid="stat-unread">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <Clock className="h-5 w-5 text-yellow-500" />
                  <span className="text-2xl font-bold text-foreground">{stats.unread}</span>
                </div>
                <div className="text-sm text-muted-foreground">Unread</div>
              </CardContent>
            </Card>

            <Card data-testid="stat-info">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <Info className="h-5 w-5 text-blue-500" />
                  <span className="text-2xl font-bold text-foreground">{stats.info}</span>
                </div>
                <div className="text-sm text-muted-foreground">Info</div>
              </CardContent>
            </Card>

            <Card data-testid="stat-success">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="text-2xl font-bold text-foreground">{stats.success}</span>
                </div>
                <div className="text-sm text-muted-foreground">Success</div>
              </CardContent>
            </Card>

            <Card data-testid="stat-warning">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <AlertCircle className="h-5 w-5 text-yellow-500" />
                  <span className="text-2xl font-bold text-foreground">{stats.warning}</span>
                </div>
                <div className="text-sm text-muted-foreground">Warning</div>
              </CardContent>
            </Card>

            <Card data-testid="stat-error">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <XCircle className="h-5 w-5 text-red-500" />
                  <span className="text-2xl font-bold text-foreground">{stats.error}</span>
                </div>
                <div className="text-sm text-muted-foreground">Error</div>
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
                    placeholder="Search notifications..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    data-testid="search-notifications"
                  />
                </div>

                {/* Type Filter */}
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-full lg:w-48" data-testid="filter-type">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {typeOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* Status Filter */}
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full lg:w-48" data-testid="filter-status">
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
              </div>
            </CardContent>
          </Card>

          {/* Notifications List */}
          <Card data-testid="notifications-list">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Notifications</span>
                <Badge variant="secondary">{filteredNotifications.length} notifications</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="text-center py-12 text-muted-foreground">Loading notifications...</div>
              ) : filteredNotifications.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  {notifications.length === 0 
                    ? "No notifications yet. You'll receive updates about your waste management activities here."
                    : "No notifications match your current filters."
                  }
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredNotifications.map((notification) => {
                    const NotificationIcon = getNotificationIcon(notification.type);
                    const iconColor = getNotificationColor(notification.type);

                    return (
                      <div 
                        key={notification.id} 
                        className={`border border-border rounded-lg p-4 transition-colors ${
                          !notification.isRead ? "bg-muted/30" : "bg-background"
                        }`}
                        data-testid={`notification-${notification.id}`}
                      >
                        <div className="flex items-start space-x-4">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                            !notification.isRead ? "bg-primary/10" : "bg-muted/50"
                          }`}>
                            <NotificationIcon className={`h-5 w-5 ${iconColor}`} />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center space-x-3">
                                <h3 className={`font-semibold ${
                                  !notification.isRead ? "text-foreground" : "text-muted-foreground"
                                }`}>
                                  {notification.title}
                                </h3>
                                <Badge className={getTypeColor(notification.type)} variant="secondary">
                                  {notification.type}
                                </Badge>
                                {!notification.isRead && (
                                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                                )}
                              </div>
                              <div className="flex items-center space-x-2">
                                <span className="text-sm text-muted-foreground">
                                  {formatDate(notification.createdAt)}
                                </span>
                              </div>
                            </div>

                            <p className={`text-sm mb-3 ${
                              !notification.isRead ? "text-foreground" : "text-muted-foreground"
                            }`}>
                              {notification.message}
                            </p>

                            <div className="flex items-center space-x-2">
                              {!notification.isRead && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleMarkAsRead(notification.id)}
                                  data-testid={`mark-read-${notification.id}`}
                                >
                                  <Check className="h-4 w-4 mr-1" />
                                  Mark as Read
                                </Button>
                              )}

                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => handleDeleteNotification(notification.id)}
                                data-testid={`delete-${notification.id}`}
                              >
                                <Trash2 className="h-4 w-4 mr-1" />
                                Delete
                              </Button>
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

          {/* Notification Settings */}
          <Card className="mt-8" data-testid="notification-settings">
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-foreground">Pickup Notifications</h4>
                    <p className="text-sm text-muted-foreground">Get notified about pickup status updates</p>
                  </div>
                  <Button variant="outline" size="sm" data-testid="toggle-pickup-notifications">
                    Enabled
                  </Button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-foreground">Order Updates</h4>
                    <p className="text-sm text-muted-foreground">Receive updates about your orders</p>
                  </div>
                  <Button variant="outline" size="sm" data-testid="toggle-order-notifications">
                    Enabled
                  </Button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-foreground">System Announcements</h4>
                    <p className="text-sm text-muted-foreground">Important system updates and announcements</p>
                  </div>
                  <Button variant="outline" size="sm" data-testid="toggle-system-notifications">
                    Enabled
                  </Button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-foreground">Email Notifications</h4>
                    <p className="text-sm text-muted-foreground">Send notifications to your email</p>
                  </div>
                  <Button variant="outline" size="sm" data-testid="toggle-email-notifications">
                    Disabled
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
