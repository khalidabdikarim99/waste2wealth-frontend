import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../../hooks/useAuth";
import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  User, 
  Mail, 
  Phone, 
  MapPin,
  Shield,
  Eye,
  EyeOff,
  Save,
  Menu,
  Camera,
  Settings,
  Bell,
  Lock
} from "lucide-react";
import { updateUser } from "../../services/api";
import Swal from "sweetalert2";

export default function Profile() {
  const { user, login } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const queryClient = useQueryClient();

  const [profileForm, setProfileForm] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.email || "",
    phone: user?.phone || "",
    address: user?.address || "",
    username: user?.username || ""
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    pickupReminders: true,
    orderUpdates: true,
    systemAlerts: true,
    language: "en",
    timezone: "UTC-5",
    theme: "light"
  });

  const updateProfileMutation = useMutation({
    mutationFn: ({ id, updates }) => updateUser(id, updates),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ["/api/users"] });
      // Update the auth context with new user data
      login(response.data);
    },
  });

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    
    try {
      const result = await Swal.fire({
        title: "Update Profile?",
        text: "Your profile information will be updated.",
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "hsl(142, 76%, 36%)",
        cancelButtonColor: "hsl(0, 84%, 60%)",
        confirmButtonText: "Update Profile",
      });

      if (result.isConfirmed) {
        await updateProfileMutation.mutateAsync({
          id: user.id,
          updates: profileForm
        });

        Swal.fire({
          title: "Profile Updated!",
          text: "Your profile has been updated successfully.",
          icon: "success",
          confirmButtonColor: "hsl(142, 76%, 36%)",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "Failed to update profile.",
        icon: "error",
        confirmButtonColor: "hsl(142, 76%, 36%)",
      });
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      Swal.fire({
        title: "Password Mismatch",
        text: "New password and confirm password do not match.",
        icon: "error",
        confirmButtonColor: "hsl(142, 76%, 36%)",
      });
      return;
    }

    if (passwordForm.newPassword.length < 6) {
      Swal.fire({
        title: "Password Too Short",
        text: "Password must be at least 6 characters long.",
        icon: "error",
        confirmButtonColor: "hsl(142, 76%, 36%)",
      });
      return;
    }

    try {
      const result = await Swal.fire({
        title: "Change Password?",
        text: "Your password will be updated.",
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "hsl(142, 76%, 36%)",
        cancelButtonColor: "hsl(0, 84%, 60%)",
        confirmButtonText: "Change Password",
      });

      if (result.isConfirmed) {
        await updateProfileMutation.mutateAsync({
          id: user.id,
          updates: { password: passwordForm.newPassword }
        });

        setPasswordForm({
          currentPassword: "",
          newPassword: "",
          confirmPassword: ""
        });

        Swal.fire({
          title: "Password Changed!",
          text: "Your password has been updated successfully.",
          icon: "success",
          confirmButtonColor: "hsl(142, 76%, 36%)",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "Failed to change password.",
        icon: "error",
        confirmButtonColor: "hsl(142, 76%, 36%)",
      });
    }
  };

  const handlePreferencesUpdate = async () => {
    try {
      const result = await Swal.fire({
        title: "Update Preferences?",
        text: "Your notification and display preferences will be updated.",
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "hsl(142, 76%, 36%)",
        cancelButtonColor: "hsl(0, 84%, 60%)",
        confirmButtonText: "Update Preferences",
      });

      if (result.isConfirmed) {
        // TODO: Implement preferences update API call
        Swal.fire({
          title: "Preferences Updated!",
          text: "Your preferences have been saved successfully.",
          icon: "success",
          confirmButtonColor: "hsl(142, 76%, 36%)",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "Failed to update preferences.",
        icon: "error",
        confirmButtonColor: "hsl(142, 76%, 36%)",
      });
    }
  };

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
      case "collector": return "Waste Collector";
      case "recycler": return "Recycler";
      case "employer": return "Employer";
      case "admin": return "Administrator";
      default: return role;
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
              <h1 className="text-3xl font-bold text-foreground mb-2">Profile Settings</h1>
              <p className="text-muted-foreground">
                Manage your account information and preferences.
              </p>
            </div>
          </div>

          {/* Profile Overview Card */}
          <Card className="mb-8" data-testid="profile-overview">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
                <div className="relative">
                  <div className="w-24 h-24 bg-primary/10 text-primary rounded-full flex items-center justify-center text-2xl font-bold">
                    {user?.firstName?.[0]}{user?.lastName?.[0]}
                  </div>
                  <Button
                    size="icon"
                    className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full"
                    data-testid="change-avatar-button"
                  >
                    <Camera className="h-4 w-4" />
                  </Button>
                </div>
                
                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-2xl font-bold text-foreground mb-1">
                    {user?.firstName} {user?.lastName}
                  </h2>
                  <p className="text-muted-foreground mb-2">@{user?.username}</p>
                  <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                    <Badge className={getRoleBadgeColor(user?.role)}>
                      {formatRoleName(user?.role)}
                    </Badge>
                    {user?.isVerified && (
                      <Badge className="bg-green-100 text-green-800">
                        <Shield className="h-3 w-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-primary">15</div>
                    <div className="text-sm text-muted-foreground">Pickups</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-accent">4.9</div>
                    <div className="text-sm text-muted-foreground">Rating</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-primary">${user?.role === 'normal' ? '125' : '1,250'}</div>
                    <div className="text-sm text-muted-foreground">{user?.role === 'normal' ? 'Saved' : 'Earned'}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tabs for Profile Settings */}
          <Tabs defaultValue="personal" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="personal" data-testid="tab-personal">Personal Info</TabsTrigger>
              <TabsTrigger value="security" data-testid="tab-security">Security</TabsTrigger>
              <TabsTrigger value="preferences" data-testid="tab-preferences">Preferences</TabsTrigger>
              <TabsTrigger value="activity" data-testid="tab-activity">Activity</TabsTrigger>
            </TabsList>

            {/* Personal Information Tab */}
            <TabsContent value="personal">
              <Card data-testid="personal-info-form">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <User className="h-5 w-5 mr-2" />
                    Personal Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleProfileUpdate} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          value={profileForm.firstName}
                          onChange={(e) => setProfileForm({ ...profileForm, firstName: e.target.value })}
                          placeholder="Enter your first name"
                          data-testid="input-first-name"
                        />
                      </div>

                      <div>
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          value={profileForm.lastName}
                          onChange={(e) => setProfileForm({ ...profileForm, lastName: e.target.value })}
                          placeholder="Enter your last name"
                          data-testid="input-last-name"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="username">Username</Label>
                      <Input
                        id="username"
                        value={profileForm.username}
                        onChange={(e) => setProfileForm({ ...profileForm, username: e.target.value })}
                        placeholder="Enter your username"
                        data-testid="input-username"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="email"
                          type="email"
                          className="pl-10"
                          value={profileForm.email}
                          onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                          placeholder="Enter your email"
                          data-testid="input-email"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="phone"
                          type="tel"
                          className="pl-10"
                          value={profileForm.phone}
                          onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                          placeholder="Enter your phone number"
                          data-testid="input-phone"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="address">Address</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                        <Textarea
                          id="address"
                          className="pl-10"
                          value={profileForm.address}
                          onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
                          placeholder="Enter your address"
                          rows={3}
                          data-testid="input-address"
                        />
                      </div>
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full md:w-auto"
                      disabled={updateProfileMutation.isPending}
                      data-testid="save-profile-button"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      {updateProfileMutation.isPending ? "Saving..." : "Save Changes"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Security Tab */}
            <TabsContent value="security">
              <Card data-testid="security-settings">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Lock className="h-5 w-5 mr-2" />
                    Security Settings
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Change Password Form */}
                  <form onSubmit={handlePasswordChange} className="space-y-4">
                    <h3 className="text-lg font-semibold text-foreground">Change Password</h3>
                    
                    <div>
                      <Label htmlFor="currentPassword">Current Password</Label>
                      <div className="relative">
                        <Input
                          id="currentPassword"
                          type={showCurrentPassword ? "text" : "password"}
                          value={passwordForm.currentPassword}
                          onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                          placeholder="Enter current password"
                          data-testid="input-current-password"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute right-0 top-0 h-full px-3"
                          onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                          data-testid="toggle-current-password"
                        >
                          {showCurrentPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="newPassword">New Password</Label>
                      <div className="relative">
                        <Input
                          id="newPassword"
                          type={showNewPassword ? "text" : "password"}
                          value={passwordForm.newPassword}
                          onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                          placeholder="Enter new password"
                          data-testid="input-new-password"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute right-0 top-0 h-full px-3"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                          data-testid="toggle-new-password"
                        >
                          {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="confirmPassword">Confirm New Password</Label>
                      <div className="relative">
                        <Input
                          id="confirmPassword"
                          type={showConfirmPassword ? "text" : "password"}
                          value={passwordForm.confirmPassword}
                          onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                          placeholder="Confirm new password"
                          data-testid="input-confirm-password"
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute right-0 top-0 h-full px-3"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          data-testid="toggle-confirm-password"
                        >
                          {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>

                    <Button 
                      type="submit" 
                      disabled={updateProfileMutation.isPending}
                      data-testid="change-password-button"
                    >
                      <Lock className="h-4 w-4 mr-2" />
                      {updateProfileMutation.isPending ? "Changing..." : "Change Password"}
                    </Button>
                  </form>

                  {/* Account Security Info */}
                  <div className="border-t pt-6">
                    <h3 className="text-lg font-semibold text-foreground mb-4">Account Security</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                        <div>
                          <h4 className="font-medium text-foreground">Two-Factor Authentication</h4>
                          <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                        </div>
                        <Button variant="outline" size="sm" data-testid="setup-2fa-button">
                          Enable
                        </Button>
                      </div>

                      <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                        <div>
                          <h4 className="font-medium text-foreground">Login Alerts</h4>
                          <p className="text-sm text-muted-foreground">Get notified of suspicious activity</p>
                        </div>
                        <Button variant="outline" size="sm" data-testid="toggle-login-alerts">
                          Enabled
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Preferences Tab */}
            <TabsContent value="preferences">
              <Card data-testid="preferences-settings">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Settings className="h-5 w-5 mr-2" />
                    Preferences
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Notification Preferences */}
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                      <Bell className="h-5 w-5 mr-2" />
                      Notifications
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-foreground">Email Notifications</h4>
                          <p className="text-sm text-muted-foreground">Receive notifications via email</p>
                        </div>
                        <Button 
                          variant={preferences.emailNotifications ? "default" : "outline"} 
                          size="sm"
                          onClick={() => setPreferences({ ...preferences, emailNotifications: !preferences.emailNotifications })}
                          data-testid="toggle-email-notifications"
                        >
                          {preferences.emailNotifications ? "Enabled" : "Disabled"}
                        </Button>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-foreground">Pickup Reminders</h4>
                          <p className="text-sm text-muted-foreground">Get reminders before scheduled pickups</p>
                        </div>
                        <Button 
                          variant={preferences.pickupReminders ? "default" : "outline"} 
                          size="sm"
                          onClick={() => setPreferences({ ...preferences, pickupReminders: !preferences.pickupReminders })}
                          data-testid="toggle-pickup-reminders"
                        >
                          {preferences.pickupReminders ? "Enabled" : "Disabled"}
                        </Button>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-foreground">Order Updates</h4>
                          <p className="text-sm text-muted-foreground">Notifications about order status changes</p>
                        </div>
                        <Button 
                          variant={preferences.orderUpdates ? "default" : "outline"} 
                          size="sm"
                          onClick={() => setPreferences({ ...preferences, orderUpdates: !preferences.orderUpdates })}
                          data-testid="toggle-order-updates"
                        >
                          {preferences.orderUpdates ? "Enabled" : "Disabled"}
                        </Button>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-foreground">System Alerts</h4>
                          <p className="text-sm text-muted-foreground">Important system announcements</p>
                        </div>
                        <Button 
                          variant={preferences.systemAlerts ? "default" : "outline"} 
                          size="sm"
                          onClick={() => setPreferences({ ...preferences, systemAlerts: !preferences.systemAlerts })}
                          data-testid="toggle-system-alerts"
                        >
                          {preferences.systemAlerts ? "Enabled" : "Disabled"}
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Display Preferences */}
                  <div className="border-t pt-6">
                    <h3 className="text-lg font-semibold text-foreground mb-4">Display & Language</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="language">Language</Label>
                        <Select value={preferences.language} onValueChange={(value) => setPreferences({ ...preferences, language: value })}>
                          <SelectTrigger data-testid="select-language">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="en">English</SelectItem>
                            <SelectItem value="es">Spanish</SelectItem>
                            <SelectItem value="fr">French</SelectItem>
                            <SelectItem value="de">German</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="timezone">Timezone</Label>
                        <Select value={preferences.timezone} onValueChange={(value) => setPreferences({ ...preferences, timezone: value })}>
                          <SelectTrigger data-testid="select-timezone">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="UTC-8">Pacific Time (UTC-8)</SelectItem>
                            <SelectItem value="UTC-7">Mountain Time (UTC-7)</SelectItem>
                            <SelectItem value="UTC-6">Central Time (UTC-6)</SelectItem>
                            <SelectItem value="UTC-5">Eastern Time (UTC-5)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  <Button 
                    onClick={handlePreferencesUpdate}
                    className="w-full md:w-auto"
                    data-testid="save-preferences-button"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    Save Preferences
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Activity Tab */}
            <TabsContent value="activity">
              <Card data-testid="activity-log">
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Activity items would be fetched from API */}
                    <div className="flex items-center space-x-4 p-4 border border-border rounded-lg">
                      <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                        <User className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-foreground">Profile Updated</h4>
                        <p className="text-sm text-muted-foreground">You updated your profile information</p>
                      </div>
                      <div className="text-sm text-muted-foreground">2 hours ago</div>
                    </div>

                    <div className="flex items-center space-x-4 p-4 border border-border rounded-lg">
                      <div className="w-10 h-10 bg-accent/10 text-accent rounded-lg flex items-center justify-center">
                        <Bell className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-foreground">Notification Settings Changed</h4>
                        <p className="text-sm text-muted-foreground">You updated your notification preferences</p>
                      </div>
                      <div className="text-sm text-muted-foreground">1 day ago</div>
                    </div>

                    <div className="flex items-center space-x-4 p-4 border border-border rounded-lg">
                      <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                        <Lock className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-foreground">Password Changed</h4>
                        <p className="text-sm text-muted-foreground">You changed your account password</p>
                      </div>
                      <div className="text-sm text-muted-foreground">3 days ago</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}
