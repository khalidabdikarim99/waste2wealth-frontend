import { useState } from "react";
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
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Settings,
  Server,
  Database,
  Shield,
  Bell,
  Mail,
  Users,
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  Menu,
  Save,
  RefreshCw,
  Download,
  Upload,
  Eye,
  EyeOff,
  Globe,
  Smartphone,
  Monitor,
  Wifi,
  HardDrive,
  Cpu,
  BarChart3
} from "lucide-react";
import Swal from "sweetalert2";

export default function DashboardControl() {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // System Settings State
  const [systemSettings, setSystemSettings] = useState({
    siteName: "Waste2Wealth",
    siteDescription: "Professional Waste Management System",
    maintenanceMode: false,
    registrationEnabled: true,
    emailVerificationRequired: true,
    maxFileUploadSize: "10", // MB
    sessionTimeout: "30", // minutes
    enableAnalytics: true,
    enableNotifications: true,
    defaultLanguage: "en",
    timezone: "UTC-5"
  });

  // Security Settings State
  const [securitySettings, setSecuritySettings] = useState({
    passwordMinLength: 8,
    requireSpecialChars: true,
    requireNumbers: true,
    enableTwoFactor: false,
    loginAttempts: 5,
    lockoutDuration: 30, // minutes
    sessionSecurity: "medium",
    enableSSL: true,
    enableFirewall: true,
    allowedDomains: "waste2wealth.com\n*.waste2wealth.com"
  });

  // Notification Settings State
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    systemAlerts: true,
    userRegistrations: true,
    criticalErrors: true,
    weeklyReports: true,
    monthlyReports: true,
    slackWebhook: "",
    emailTemplate: "default"
  });

  // Mock system status data
  const systemStatus = {
    uptime: "99.8%",
    lastBackup: "2024-03-20 02:00:00",
    databaseSize: "2.4 GB",
    activeUsers: 1245,
    systemLoad: 35,
    memoryUsage: 68,
    diskUsage: 45,
    networkLatency: "12ms"
  };

  // Performance metrics data
  const performanceData = {
    labels: ["CPU", "Memory", "Disk", "Network"],
    datasets: [{
      data: [35, 68, 45, 20],
      backgroundColor: [
        "hsl(142, 76%, 36%)",
        "hsl(25, 95%, 53%)",
        "hsl(210, 40%, 58%)",
        "hsl(280, 100%, 70%)"
      ],
    }]
  };

  const uptimeData = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    datasets: [{
      label: "Uptime %",
      data: [99.9, 99.8, 100, 99.7],
      borderColor: "hsl(142, 76%, 36%)",
      backgroundColor: "hsla(142, 76%, 36%, 0.1)",
      tension: 0.4,
      fill: true,
    }]
  };

  const trafficData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    datasets: [{
      label: "Daily Users",
      data: [1200, 1500, 1800, 1600, 2000, 1750, 1300],
      backgroundColor: "hsl(142, 76%, 36%)",
      borderRadius: 8,
      borderSkipped: false,
    }]
  };

  const handleSaveSettings = async (settingsType) => {
    try {
      const result = await Swal.fire({
        title: "Save Settings?",
        text: `Update ${settingsType} settings?`,
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "hsl(142, 76%, 36%)",
        cancelButtonColor: "hsl(0, 84%, 60%)",
        confirmButtonText: "Save Changes",
      });

      if (result.isConfirmed) {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        Swal.fire({
          title: "Settings Saved!",
          text: `${settingsType} settings have been updated successfully.`,
          icon: "success",
          confirmButtonColor: "hsl(142, 76%, 36%)",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: "Failed to save settings.",
        icon: "error",
        confirmButtonColor: "hsl(142, 76%, 36%)",
      });
    }
  };

  const handleSystemAction = async (action) => {
    try {
      const confirmations = {
        backup: "Create a system backup now?",
        restart: "Restart the system? This will cause brief downtime.",
        clearCache: "Clear system cache? This may temporarily affect performance.",
        updateDatabase: "Update database schema? Please ensure you have a backup."
      };

      const result = await Swal.fire({
        title: `${action.charAt(0).toUpperCase() + action.slice(1)} System`,
        text: confirmations[action],
        icon: action === "restart" ? "warning" : "question",
        showCancelButton: true,
        confirmButtonColor: action === "restart" ? "hsl(0, 84%, 60%)" : "hsl(142, 76%, 36%)",
        cancelButtonColor: "hsl(142, 76%, 36%)",
        confirmButtonText: `Yes, ${action}`,
      });

      if (result.isConfirmed) {
        Swal.fire({
          title: "Processing...",
          text: `${action.charAt(0).toUpperCase() + action.slice(1)} in progress`,
          icon: "info",
          timer: 3000,
          timerProgressBar: true,
          showConfirmButton: false,
        });

        setTimeout(() => {
          Swal.fire({
            title: "Success!",
            text: `System ${action} completed successfully.`,
            icon: "success",
            confirmButtonColor: "hsl(142, 76%, 36%)",
          });
        }, 3000);
      }
    } catch (error) {
      Swal.fire({
        title: "Error",
        text: `Failed to ${action} system.`,
        icon: "error",
        confirmButtonColor: "hsl(142, 76%, 36%)",
      });
    }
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
              <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard Control</h1>
              <p className="text-muted-foreground">
                System configuration, monitoring, and administrative controls.
              </p>
            </div>
          </div>

          {/* System Status Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card data-testid="status-uptime">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-green-100 text-green-600 rounded-lg flex items-center justify-center">
                    <Activity className="h-5 w-5" />
                  </div>
                  <Badge className="bg-green-100 text-green-800">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Online
                  </Badge>
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">{systemStatus.uptime}</div>
                <div className="text-sm text-muted-foreground">System Uptime</div>
              </CardContent>
            </Card>

            <Card data-testid="status-users">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                    <Users className="h-5 w-5" />
                  </div>
                  <Badge variant="secondary">Live</Badge>
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">{systemStatus.activeUsers}</div>
                <div className="text-sm text-muted-foreground">Active Users</div>
              </CardContent>
            </Card>

            <Card data-testid="status-load">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-yellow-100 text-yellow-600 rounded-lg flex items-center justify-center">
                    <Cpu className="h-5 w-5" />
                  </div>
                  <Badge className="bg-yellow-100 text-yellow-800">Moderate</Badge>
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">{systemStatus.systemLoad}%</div>
                <div className="text-sm text-muted-foreground">System Load</div>
              </CardContent>
            </Card>

            <Card data-testid="status-storage">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center">
                    <HardDrive className="h-5 w-5" />
                  </div>
                  <Badge variant="secondary">{systemStatus.databaseSize}</Badge>
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">{systemStatus.diskUsage}%</div>
                <div className="text-sm text-muted-foreground">Disk Usage</div>
              </CardContent>
            </Card>
          </div>

          {/* Performance Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <Card data-testid="performance-chart">
              <CardHeader>
                <CardTitle>System Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <PieChart data={performanceData} className="w-full h-full" />
                </div>
              </CardContent>
            </Card>

            <Card data-testid="uptime-chart">
              <CardHeader>
                <CardTitle>Uptime Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <LineChart data={uptimeData} className="w-full h-full" />
                </div>
              </CardContent>
            </Card>

            <Card data-testid="traffic-chart">
              <CardHeader>
                <CardTitle>Daily Traffic</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <BarChart data={trafficData} className="w-full h-full" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card className="mb-8" data-testid="quick-actions">
            <CardHeader>
              <CardTitle>System Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Button 
                  className="flex items-center space-x-3 p-4 h-auto bg-muted hover:bg-muted/80 text-left justify-start"
                  variant="ghost"
                  onClick={() => handleSystemAction("backup")}
                  data-testid="backup-action"
                >
                  <div className="w-10 h-10 bg-green-100 text-green-600 rounded-lg flex items-center justify-center">
                    <Download className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Create Backup</div>
                    <div className="text-sm text-muted-foreground">Full system backup</div>
                  </div>
                </Button>

                <Button 
                  className="flex items-center space-x-3 p-4 h-auto bg-muted hover:bg-muted/80 text-left justify-start"
                  variant="ghost"
                  onClick={() => handleSystemAction("clearCache")}
                  data-testid="clear-cache-action"
                >
                  <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                    <RefreshCw className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Clear Cache</div>
                    <div className="text-sm text-muted-foreground">Reset system cache</div>
                  </div>
                </Button>

                <Button 
                  className="flex items-center space-x-3 p-4 h-auto bg-muted hover:bg-muted/80 text-left justify-start"
                  variant="ghost"
                  onClick={() => handleSystemAction("updateDatabase")}
                  data-testid="update-db-action"
                >
                  <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center">
                    <Database className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Update Database</div>
                    <div className="text-sm text-muted-foreground">Schema updates</div>
                  </div>
                </Button>

                <Button 
                  className="flex items-center space-x-3 p-4 h-auto bg-muted hover:bg-muted/80 text-left justify-start"
                  variant="ghost"
                  onClick={() => handleSystemAction("restart")}
                  data-testid="restart-action"
                >
                  <div className="w-10 h-10 bg-red-100 text-red-600 rounded-lg flex items-center justify-center">
                    <Server className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Restart System</div>
                    <div className="text-sm text-muted-foreground">System restart</div>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Settings Tabs */}
          <Tabs defaultValue="system" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="system" data-testid="tab-system">System Settings</TabsTrigger>
              <TabsTrigger value="security" data-testid="tab-security">Security</TabsTrigger>
              <TabsTrigger value="notifications" data-testid="tab-notifications">Notifications</TabsTrigger>
              <TabsTrigger value="monitoring" data-testid="tab-monitoring">Monitoring</TabsTrigger>
            </TabsList>

            {/* System Settings Tab */}
            <TabsContent value="system">
              <Card data-testid="system-settings">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Settings className="h-5 w-5 mr-2" />
                    System Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="siteName">Site Name</Label>
                      <Input
                        id="siteName"
                        value={systemSettings.siteName}
                        onChange={(e) => setSystemSettings({ ...systemSettings, siteName: e.target.value })}
                        data-testid="input-site-name"
                      />
                    </div>

                    <div>
                      <Label htmlFor="defaultLanguage">Default Language</Label>
                      <Select value={systemSettings.defaultLanguage} onValueChange={(value) => setSystemSettings({ ...systemSettings, defaultLanguage: value })}>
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
                  </div>

                  <div>
                    <Label htmlFor="siteDescription">Site Description</Label>
                    <Textarea
                      id="siteDescription"
                      value={systemSettings.siteDescription}
                      onChange={(e) => setSystemSettings({ ...systemSettings, siteDescription: e.target.value })}
                      rows={3}
                      data-testid="input-site-description"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="maxFileUploadSize">Max File Upload Size (MB)</Label>
                      <Input
                        id="maxFileUploadSize"
                        type="number"
                        value={systemSettings.maxFileUploadSize}
                        onChange={(e) => setSystemSettings({ ...systemSettings, maxFileUploadSize: e.target.value })}
                        data-testid="input-upload-size"
                      />
                    </div>

                    <div>
                      <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
                      <Input
                        id="sessionTimeout"
                        type="number"
                        value={systemSettings.sessionTimeout}
                        onChange={(e) => setSystemSettings({ ...systemSettings, sessionTimeout: e.target.value })}
                        data-testid="input-session-timeout"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-foreground">Maintenance Mode</h4>
                        <p className="text-sm text-muted-foreground">Temporarily disable site access</p>
                      </div>
                      <Switch 
                        checked={systemSettings.maintenanceMode}
                        onCheckedChange={(checked) => setSystemSettings({ ...systemSettings, maintenanceMode: checked })}
                        data-testid="toggle-maintenance"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-foreground">User Registration</h4>
                        <p className="text-sm text-muted-foreground">Allow new user registrations</p>
                      </div>
                      <Switch 
                        checked={systemSettings.registrationEnabled}
                        onCheckedChange={(checked) => setSystemSettings({ ...systemSettings, registrationEnabled: checked })}
                        data-testid="toggle-registration"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-foreground">Email Verification Required</h4>
                        <p className="text-sm text-muted-foreground">Require email verification for new accounts</p>
                      </div>
                      <Switch 
                        checked={systemSettings.emailVerificationRequired}
                        onCheckedChange={(checked) => setSystemSettings({ ...systemSettings, emailVerificationRequired: checked })}
                        data-testid="toggle-email-verification"
                      />
                    </div>
                  </div>

                  <Button 
                    onClick={() => handleSaveSettings("system")}
                    className="w-full md:w-auto"
                    data-testid="save-system-settings"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    Save System Settings
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Security Settings Tab */}
            <TabsContent value="security">
              <Card data-testid="security-settings">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Shield className="h-5 w-5 mr-2" />
                    Security Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <Label htmlFor="passwordMinLength">Minimum Password Length</Label>
                      <Input
                        id="passwordMinLength"
                        type="number"
                        value={securitySettings.passwordMinLength}
                        onChange={(e) => setSecuritySettings({ ...securitySettings, passwordMinLength: parseInt(e.target.value) })}
                        data-testid="input-password-length"
                      />
                    </div>

                    <div>
                      <Label htmlFor="loginAttempts">Max Login Attempts</Label>
                      <Input
                        id="loginAttempts"
                        type="number"
                        value={securitySettings.loginAttempts}
                        onChange={(e) => setSecuritySettings({ ...securitySettings, loginAttempts: parseInt(e.target.value) })}
                        data-testid="input-login-attempts"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="allowedDomains">Allowed Domains</Label>
                    <Textarea
                      id="allowedDomains"
                      value={securitySettings.allowedDomains}
                      onChange={(e) => setSecuritySettings({ ...securitySettings, allowedDomains: e.target.value })}
                      rows={3}
                      placeholder="Enter one domain per line"
                      data-testid="input-allowed-domains"
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-foreground">Require Special Characters</h4>
                        <p className="text-sm text-muted-foreground">Passwords must contain special characters</p>
                      </div>
                      <Switch 
                        checked={securitySettings.requireSpecialChars}
                        onCheckedChange={(checked) => setSecuritySettings({ ...securitySettings, requireSpecialChars: checked })}
                        data-testid="toggle-special-chars"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-foreground">Two-Factor Authentication</h4>
                        <p className="text-sm text-muted-foreground">Enable 2FA for all admin accounts</p>
                      </div>
                      <Switch 
                        checked={securitySettings.enableTwoFactor}
                        onCheckedChange={(checked) => setSecuritySettings({ ...securitySettings, enableTwoFactor: checked })}
                        data-testid="toggle-2fa"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-foreground">SSL/HTTPS</h4>
                        <p className="text-sm text-muted-foreground">Force HTTPS connections</p>
                      </div>
                      <Switch 
                        checked={securitySettings.enableSSL}
                        onCheckedChange={(checked) => setSecuritySettings({ ...securitySettings, enableSSL: checked })}
                        data-testid="toggle-ssl"
                      />
                    </div>
                  </div>

                  <Button 
                    onClick={() => handleSaveSettings("security")}
                    className="w-full md:w-auto"
                    data-testid="save-security-settings"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    Save Security Settings
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Notifications Tab */}
            <TabsContent value="notifications">
              <Card data-testid="notification-settings">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Bell className="h-5 w-5 mr-2" />
                    Notification Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label htmlFor="slackWebhook">Slack Webhook URL</Label>
                    <Input
                      id="slackWebhook"
                      type="url"
                      value={notificationSettings.slackWebhook}
                      onChange={(e) => setNotificationSettings({ ...notificationSettings, slackWebhook: e.target.value })}
                      placeholder="https://hooks.slack.com/..."
                      data-testid="input-slack-webhook"
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-foreground">Email Notifications</h4>
                        <p className="text-sm text-muted-foreground">Send notifications via email</p>
                      </div>
                      <Switch 
                        checked={notificationSettings.emailNotifications}
                        onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, emailNotifications: checked })}
                        data-testid="toggle-email-notifications"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-foreground">System Alerts</h4>
                        <p className="text-sm text-muted-foreground">Critical system alerts and warnings</p>
                      </div>
                      <Switch 
                        checked={notificationSettings.systemAlerts}
                        onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, systemAlerts: checked })}
                        data-testid="toggle-system-alerts"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-foreground">User Registrations</h4>
                        <p className="text-sm text-muted-foreground">Notify when new users register</p>
                      </div>
                      <Switch 
                        checked={notificationSettings.userRegistrations}
                        onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, userRegistrations: checked })}
                        data-testid="toggle-user-registrations"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-foreground">Weekly Reports</h4>
                        <p className="text-sm text-muted-foreground">Automated weekly system reports</p>
                      </div>
                      <Switch 
                        checked={notificationSettings.weeklyReports}
                        onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, weeklyReports: checked })}
                        data-testid="toggle-weekly-reports"
                      />
                    </div>
                  </div>

                  <Button 
                    onClick={() => handleSaveSettings("notification")}
                    className="w-full md:w-auto"
                    data-testid="save-notification-settings"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    Save Notification Settings
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Monitoring Tab */}
            <TabsContent value="monitoring">
              <Card data-testid="monitoring-settings">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart3 className="h-5 w-5 mr-2" />
                    System Monitoring
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardContent className="pt-6">
                        <h4 className="font-medium text-foreground mb-4">System Resources</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm">CPU Usage</span>
                            <span className="text-sm font-medium">{systemStatus.systemLoad}%</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div className="bg-primary h-2 rounded-full" style={{ width: `${systemStatus.systemLoad}%` }}></div>
                          </div>

                          <div className="flex justify-between items-center">
                            <span className="text-sm">Memory Usage</span>
                            <span className="text-sm font-medium">{systemStatus.memoryUsage}%</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div className="bg-accent h-2 rounded-full" style={{ width: `${systemStatus.memoryUsage}%` }}></div>
                          </div>

                          <div className="flex justify-between items-center">
                            <span className="text-sm">Disk Usage</span>
                            <span className="text-sm font-medium">{systemStatus.diskUsage}%</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-2">
                            <div className="bg-chart-3 h-2 rounded-full" style={{ width: `${systemStatus.diskUsage}%` }}></div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="pt-6">
                        <h4 className="font-medium text-foreground mb-4">System Information</h4>
                        <div className="space-y-3 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Last Backup:</span>
                            <span className="font-medium">{systemStatus.lastBackup}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Database Size:</span>
                            <span className="font-medium">{systemStatus.databaseSize}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Network Latency:</span>
                            <span className="font-medium">{systemStatus.networkLatency}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Active Sessions:</span>
                            <span className="font-medium">{systemStatus.activeUsers}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Button variant="outline" className="flex items-center space-x-2" data-testid="export-logs">
                      <Download className="h-4 w-4" />
                      <span>Export Logs</span>
                    </Button>
                    <Button variant="outline" className="flex items-center space-x-2" data-testid="view-analytics">
                      <BarChart3 className="h-4 w-4" />
                      <span>View Analytics</span>
                    </Button>
                    <Button variant="outline" className="flex items-center space-x-2" data-testid="system-health">
                      <Activity className="h-4 w-4" />
                      <span>Health Check</span>
                    </Button>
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
