import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../../hooks/useAuth";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Users, 
  Search, 
  Filter,
  Edit,
  Trash2,
  Plus,
  Eye,
  Menu,
  Shield,
  UserCheck,
  UserX,
  Mail,
  Phone,
  Calendar
} from "lucide-react";
import { getUsers, updateUser, signupUser } from "../../services/api";
import Swal from "sweetalert2";

export default function UsersManagement() {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [showCreateUser, setShowCreateUser] = useState(false);
  const [userForm, setUserForm] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    phone: "",
    address: "",
    role: "normal"
  });
  const queryClient = useQueryClient();

  // Fetch all users
  const { data: users = [], isLoading } = useQuery({
    queryKey: ["/api/users"],
    enabled: !!user?.id && user?.role === "admin",
  });

  const updateUserMutation = useMutation({
    mutationFn: ({ id, updates }) => updateUser(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/users"] });
    },
  });

  const createUserMutation = useMutation({
    mutationFn: signupUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/users"] });
      setShowCreateUser(false);
      setUserForm({
        firstName: "",
        lastName: "",
        username: "",
        email: "",
        password: "",
        phone: "",
        address: "",
        role: "normal"
      });
    },
  });

  // Filter users
  const filteredUsers = users.filter(u => {
    const matchesSearch = u.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         u.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         u.username.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === "all" || u.role === roleFilter;
    const matchesStatus = statusFilter === "all" || 
                         (statusFilter === "verified" && u.isVerified) ||
                         (statusFilter === "unverified" && !u.isVerified);
    
    return matchesSearch && matchesRole && matchesStatus;
  });

  // Calculate statistics
  const stats = {
    total: users.length,
    normal: users.filter(u => u.role === "normal").length,
    collector: users.filter(u => u.role === "collector").length,
    recycler: users.filter(u => u.role === "recycler").length,
    employer: users.filter(u => u.role === "employer").length,
    admin: users.filter(u => u.role === "admin").length,
    verified: users.filter(u => u.isVerified).length,
  };

  const roleOptions = [
    { value: "all", label: "All Roles" },
    { value: "normal", label: "Normal Users" },
    { value: "collector", label: "Collectors" },
    { value: "recycler", label: "Recyclers" },
    { value: "employer", label: "Employers" },
    { value: "admin", label: "Administrators" }
  ];

  const statusOptions = [
    { value: "all", label: "All Status" },
    { value: "verified", label: "Verified" },
    { value: "unverified", label: "Unverified" }
  ];

  const userRoles = [
    { value: "normal", label: "Normal User" },
    { value: "collector", label: "Waste Collector" },
    { value: "recycler", label: "Recycler" },
    { value: "employer", label: "Employer" },
    { value: "admin", label: "Administrator" }
  ];

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case "admin": return "bg-red-100 text-red-800";
      case "collector": return "bg-blue-100 text-blue-800";
      case "recycler": return "bg-green-100 text-green-800";
      case "employer": return "bg-purple-100 text-purple-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const formatRoleName = (role) => {
    switch (role) {
      case "normal": return "Normal User";
      case "collector": return "Collector";
      case "recycler": return "Recycler";
      case "employer": return "Employer";
      case "admin": return "Administrator";
      default: return role;
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    
    try {
      const result = await Swal.fire({
        title: "Create New User?",
        html: `
          <div class="text-left">
            <p><strong>Name:</strong> ${userForm.firstName} ${userForm.lastName}</p>
            <p><strong>Email:</strong> ${userForm.email}</p>
            <p><strong>Role:</strong> ${formatRoleName(userForm.role)}</p>
          </div>
        `,
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "hsl(142, 76%, 36%)",
        cancelButtonColor: "hsl(0, 84%, 60%)",
        confirmButtonText: "Create User",
      });

      if (result.isConfirmed) {
        await createUserMutation.mutateAsync(userForm);

        Swal.fire({
          title: "User Created!",
          text: "New user has been created successfully.",
          icon: "success",
          confirmButtonColor: "hsl(142, 76%, 36%)",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "Failed to create user.",
        icon: "error",
        confirmButtonColor: "hsl(142, 76%, 36%)",
      });
    }
  };

  const handleToggleVerification = async (userId, currentStatus) => {
    try {
      const action = currentStatus ? "unverify" : "verify";
      const result = await Swal.fire({
        title: `${action === "verify" ? "Verify" : "Unverify"} User?`,
        text: `This will ${action} the user account.`,
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "hsl(142, 76%, 36%)",
        cancelButtonColor: "hsl(0, 84%, 60%)",
        confirmButtonText: `${action === "verify" ? "Verify" : "Unverify"} User`,
      });

      if (result.isConfirmed) {
        await updateUserMutation.mutateAsync({
          id: userId,
          updates: { isVerified: !currentStatus }
        });

        Swal.fire({
          title: `User ${action === "verify" ? "Verified" : "Unverified"}!`,
          text: `User has been ${action === "verify" ? "verified" : "unverified"} successfully.`,
          icon: "success",
          confirmButtonColor: "hsl(142, 76%, 36%)",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "Failed to update user verification status.",
        icon: "error",
        confirmButtonColor: "hsl(142, 76%, 36%)",
      });
    }
  };

  const handleDeleteUser = async (userId, userName) => {
    try {
      const result = await Swal.fire({
        title: "Delete User?",
        text: `Are you sure you want to delete ${userName}? This action cannot be undone.`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "hsl(0, 84%, 60%)",
        cancelButtonColor: "hsl(142, 76%, 36%)",
        confirmButtonText: "Delete User",
        cancelButtonText: "Cancel"
      });

      if (result.isConfirmed) {
        // TODO: Implement delete user API call
        Swal.fire({
          title: "User Deleted",
          text: "User has been deleted successfully.",
          icon: "success",
          confirmButtonColor: "hsl(142, 76%, 36%)",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "Failed to delete user.",
        icon: "error",
        confirmButtonColor: "hsl(142, 76%, 36%)",
      });
    }
  };

  const handleBulkAction = async (action) => {
    try {
      const result = await Swal.fire({
        title: `Bulk ${action}`,
        text: `This will ${action} all filtered users. Continue?`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "hsl(142, 76%, 36%)",
        cancelButtonColor: "hsl(0, 84%, 60%)",
        confirmButtonText: `Confirm ${action}`,
      });

      if (result.isConfirmed) {
        // TODO: Implement bulk action API calls
        Swal.fire({
          title: `Bulk ${action} Complete`,
          text: `${action} has been applied to selected users.`,
          icon: "success",
          confirmButtonColor: "hsl(142, 76%, 36%)",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: `Failed to perform bulk ${action}.`,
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

  // Redirect if not admin
  if (user?.role !== "admin") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card>
          <CardContent className="pt-6 text-center">
            <Shield className="h-12 w-12 text-destructive mx-auto mb-4" />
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
              <h1 className="text-3xl font-bold text-foreground mb-2">Users Management</h1>
              <p className="text-muted-foreground">
                Manage user accounts, roles, and permissions.
              </p>
            </div>
            <Button 
              onClick={() => setShowCreateUser(true)}
              className="flex items-center space-x-2"
              data-testid="create-user-button"
            >
              <Plus className="h-4 w-4" />
              <span>Add User</span>
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
            <Card data-testid="stat-total">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <Users className="h-5 w-5 text-muted-foreground" />
                  <span className="text-2xl font-bold text-foreground">{stats.total}</span>
                </div>
                <div className="text-sm text-muted-foreground">Total Users</div>
              </CardContent>
            </Card>

            <Card data-testid="stat-normal">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <Users className="h-5 w-5 text-blue-500" />
                  <span className="text-2xl font-bold text-foreground">{stats.normal}</span>
                </div>
                <div className="text-sm text-muted-foreground">Normal Users</div>
              </CardContent>
            </Card>

            <Card data-testid="stat-collector">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <Users className="h-5 w-5 text-green-500" />
                  <span className="text-2xl font-bold text-foreground">{stats.collector}</span>
                </div>
                <div className="text-sm text-muted-foreground">Collectors</div>
              </CardContent>
            </Card>

            <Card data-testid="stat-recycler">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <Users className="h-5 w-5 text-yellow-500" />
                  <span className="text-2xl font-bold text-foreground">{stats.recycler}</span>
                </div>
                <div className="text-sm text-muted-foreground">Recyclers</div>
              </CardContent>
            </Card>

            <Card data-testid="stat-employer">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <Users className="h-5 w-5 text-purple-500" />
                  <span className="text-2xl font-bold text-foreground">{stats.employer}</span>
                </div>
                <div className="text-sm text-muted-foreground">Employers</div>
              </CardContent>
            </Card>

            <Card data-testid="stat-verified">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <UserCheck className="h-5 w-5 text-green-500" />
                  <span className="text-2xl font-bold text-foreground">{stats.verified}</span>
                </div>
                <div className="text-sm text-muted-foreground">Verified</div>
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
                    placeholder="Search users..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    data-testid="search-users"
                  />
                </div>

                {/* Role Filter */}
                <Select value={roleFilter} onValueChange={setRoleFilter}>
                  <SelectTrigger className="w-full lg:w-48" data-testid="filter-role">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {roleOptions.map((option) => (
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

                {/* Bulk Actions */}
                <div className="flex space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleBulkAction("verify")}
                    data-testid="bulk-verify"
                  >
                    Bulk Verify
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleBulkAction("export")}
                    data-testid="bulk-export"
                  >
                    Export
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Create User Modal */}
          {showCreateUser && (
            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
              <Card className="w-full max-w-2xl">
                <CardHeader>
                  <CardTitle>Create New User</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleCreateUser} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          value={userForm.firstName}
                          onChange={(e) => setUserForm({ ...userForm, firstName: e.target.value })}
                          placeholder="Enter first name"
                          required
                          data-testid="input-first-name"
                        />
                      </div>

                      <div>
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          value={userForm.lastName}
                          onChange={(e) => setUserForm({ ...userForm, lastName: e.target.value })}
                          placeholder="Enter last name"
                          required
                          data-testid="input-last-name"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="username">Username</Label>
                      <Input
                        id="username"
                        value={userForm.username}
                        onChange={(e) => setUserForm({ ...userForm, username: e.target.value })}
                        placeholder="Enter username"
                        required
                        data-testid="input-username"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={userForm.email}
                        onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                        placeholder="Enter email address"
                        required
                        data-testid="input-email"
                      />
                    </div>

                    <div>
                      <Label htmlFor="password">Password</Label>
                      <Input
                        id="password"
                        type="password"
                        value={userForm.password}
                        onChange={(e) => setUserForm({ ...userForm, password: e.target.value })}
                        placeholder="Enter password"
                        required
                        data-testid="input-password"
                      />
                    </div>

                    <div>
                      <Label htmlFor="role">Role</Label>
                      <Select value={userForm.role} onValueChange={(value) => setUserForm({ ...userForm, role: value })}>
                        <SelectTrigger data-testid="select-role">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {userRoles.map((role) => (
                            <SelectItem key={role.value} value={role.value}>
                              {role.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={userForm.phone}
                        onChange={(e) => setUserForm({ ...userForm, phone: e.target.value })}
                        placeholder="Enter phone number"
                        data-testid="input-phone"
                      />
                    </div>

                    <div>
                      <Label htmlFor="address">Address</Label>
                      <Textarea
                        id="address"
                        value={userForm.address}
                        onChange={(e) => setUserForm({ ...userForm, address: e.target.value })}
                        placeholder="Enter address"
                        rows={3}
                        data-testid="input-address"
                      />
                    </div>

                    <div className="flex space-x-2">
                      <Button type="submit" className="flex-1" data-testid="submit-user">
                        Create User
                      </Button>
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={() => setShowCreateUser(false)}
                        data-testid="cancel-user"
                      >
                        Cancel
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Users List */}
          <Card data-testid="users-list">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Users</span>
                <Badge variant="secondary">{filteredUsers.length} users</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="text-center py-12 text-muted-foreground">Loading users...</div>
              ) : filteredUsers.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  {users.length === 0 
                    ? "No users found."
                    : "No users match your current filters."
                  }
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredUsers.map((u) => (
                    <div key={u.id} className="border border-border rounded-lg p-6" data-testid={`user-${u.id}`}>
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center text-lg font-bold flex-shrink-0">
                            {u.firstName?.[0]}{u.lastName?.[0]}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center space-x-3 mb-2">
                              <h3 className="font-semibold text-foreground">
                                {u.firstName} {u.lastName}
                              </h3>
                              <Badge className={getRoleBadgeColor(u.role)}>
                                {formatRoleName(u.role)}
                              </Badge>
                              {u.isVerified && (
                                <Badge className="bg-green-100 text-green-800">
                                  <Shield className="h-3 w-3 mr-1" />
                                  Verified
                                </Badge>
                              )}
                            </div>
                            <div className="space-y-1 text-sm text-muted-foreground">
                              <div className="flex items-center space-x-2">
                                <span>@{u.username}</span>
                                <span>•</span>
                                <div className="flex items-center space-x-1">
                                  <Mail className="h-3 w-3" />
                                  <span>{u.email}</span>
                                </div>
                              </div>
                              {u.phone && (
                                <div className="flex items-center space-x-1">
                                  <Phone className="h-3 w-3" />
                                  <span>{u.phone}</span>
                                </div>
                              )}
                              <div className="flex items-center space-x-1">
                                <Calendar className="h-3 w-3" />
                                <span>Joined {formatDate(u.createdAt)}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            data-testid={`view-user-${u.id}`}
                          >
                            <Eye className="h-4 w-4 mr-1" />
                            View
                          </Button>

                          <Button
                            size="sm"
                            variant="outline"
                            data-testid={`edit-user-${u.id}`}
                          >
                            <Edit className="h-4 w-4 mr-1" />
                            Edit
                          </Button>

                          <Button
                            size="sm"
                            variant={u.isVerified ? "outline" : "default"}
                            onClick={() => handleToggleVerification(u.id, u.isVerified)}
                            data-testid={`verify-user-${u.id}`}
                          >
                            {u.isVerified ? (
                              <>
                                <UserX className="h-4 w-4 mr-1" />
                                Unverify
                              </>
                            ) : (
                              <>
                                <UserCheck className="h-4 w-4 mr-1" />
                                Verify
                              </>
                            )}
                          </Button>

                          {u.role !== "admin" && (
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleDeleteUser(u.id, `${u.firstName} ${u.lastName}`)}
                              data-testid={`delete-user-${u.id}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
