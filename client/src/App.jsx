import { Switch, Route } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "./components/ThemeProvider";
import { AuthProvider } from "./hooks/useAuth";

// Public pages
import Home from "./pages/public/Home";
import About from "./pages/public/About";
import Services from "./pages/public/Services";
import Recycle from "./pages/public/Recycle";
import DIY from "./pages/public/DIY";
import Blog from "./pages/public/Blog";
import Contact from "./pages/public/Contact";
import FAQ from "./pages/public/FAQ";
import Testimonials from "./pages/public/Testimonials";

// Auth pages
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";

// Dashboard pages
import Overview from "./pages/dashboard/Overview";
import RequestPickup from "./pages/dashboard/RequestPickup";
import CollectorDashboard from "./pages/dashboard/CollectorDashboard";
import RecyclerDashboard from "./pages/dashboard/RecyclerDashboard";
import EmployerDashboard from "./pages/dashboard/EmployerDashboard";
import Orders from "./pages/dashboard/Orders";
import Notifications from "./pages/dashboard/Notifications";
import Profile from "./pages/dashboard/Profile";

// Admin pages
import AdminOverview from "./pages/admin/AdminOverview";
import UsersManagement from "./pages/admin/UsersManagement";
import JobPosting from "./pages/admin/JobPosting";
import EventDecisions from "./pages/admin/EventDecisions";
import DashboardControl from "./pages/admin/DashboardControl";

import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      {/* Public pages */}
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/services" component={Services} />
      <Route path="/recycle" component={Recycle} />
      <Route path="/diy" component={DIY} />
      <Route path="/blog" component={Blog} />
      <Route path="/contact" component={Contact} />
      <Route path="/faq" component={FAQ} />
      <Route path="/testimonials" component={Testimonials} />

      {/* Auth pages */}
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Signup} />

      {/* Dashboard pages */}
      <Route path="/dashboard" component={Overview} />
      <Route path="/dashboard/pickup" component={RequestPickup} />
      <Route path="/dashboard/collector" component={CollectorDashboard} />
      <Route path="/dashboard/recycler" component={RecyclerDashboard} />
      <Route path="/dashboard/employer" component={EmployerDashboard} />
      <Route path="/dashboard/orders" component={Orders} />
      <Route path="/dashboard/notifications" component={Notifications} />
      <Route path="/dashboard/profile" component={Profile} />

      {/* Admin pages */}
      <Route path="/admin" component={AdminOverview} />
      <Route path="/admin/users" component={UsersManagement} />
      <Route path="/admin/jobs" component={JobPosting} />
      <Route path="/admin/events" component={EventDecisions} />
      <Route path="/admin/control" component={DashboardControl} />
      <Route path="/admin/profile" component={Profile} />

      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <ThemeProvider>
          <AuthProvider>
            <Toaster />
            <Router />
          </AuthProvider>
        </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
