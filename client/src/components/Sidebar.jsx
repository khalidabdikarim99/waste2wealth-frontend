import { Link, useLocation } from "wouter";
import { useAuth } from "../hooks/useAuth";
import { 
  LayoutDashboard, 
  Truck, 
  ShoppingCart, 
  Bell, 
  Users, 
  Briefcase, 
  User,
  Settings,
  BarChart3,
  Recycle
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function Sidebar({ isOpen, onClose }) {
  const [location] = useLocation();
  const { user, isAdmin, isCollector, isRecycler, isEmployer, isNormalUser } = useAuth();

  const getNavigationItems = () => {
    const baseItems = [
      { href: "/dashboard", icon: LayoutDashboard, label: "Overview" },
    ];

    if (isNormalUser) {
      return [
        ...baseItems,
        { href: "/dashboard/pickup", icon: Truck, label: "Request Pickup" },
        { href: "/dashboard/orders", icon: ShoppingCart, label: "Orders" },
        { href: "/dashboard/notifications", icon: Bell, label: "Notifications", badge: 3 },
        { href: "/dashboard/profile", icon: User, label: "Profile" },
      ];
    }

    if (isCollector) {
      return [
        ...baseItems,
        { href: "/dashboard/collector", icon: Truck, label: "Pickup Management" },
        { href: "/dashboard/orders", icon: ShoppingCart, label: "Orders" },
        { href: "/dashboard/notifications", icon: Bell, label: "Notifications", badge: 3 },
        { href: "/dashboard/profile", icon: User, label: "Profile" },
      ];
    }

    if (isRecycler) {
      return [
        ...baseItems,
        { href: "/dashboard/recycler", icon: Recycle, label: "Recycling Hub" },
        { href: "/dashboard/orders", icon: ShoppingCart, label: "Orders" },
        { href: "/dashboard/notifications", icon: Bell, label: "Notifications", badge: 3 },
        { href: "/dashboard/profile", icon: User, label: "Profile" },
      ];
    }

    if (isEmployer) {
      return [
        ...baseItems,
        { href: "/dashboard/employer", icon: Briefcase, label: "Job Management" },
        { href: "/dashboard/orders", icon: ShoppingCart, label: "Orders" },
        { href: "/dashboard/notifications", icon: Bell, label: "Notifications", badge: 3 },
        { href: "/dashboard/profile", icon: User, label: "Profile" },
      ];
    }

    if (isAdmin) {
      return [
        { href: "/admin", icon: LayoutDashboard, label: "Admin Overview" },
        { href: "/admin/users", icon: Users, label: "User Management" },
        { href: "/admin/jobs", icon: Briefcase, label: "Job Postings" },
        { href: "/admin/events", icon: BarChart3, label: "Event Decisions" },
        { href: "/admin/control", icon: Settings, label: "Dashboard Control" },
        { href: "/admin/profile", icon: User, label: "Profile" },
      ];
    }

    return baseItems;
  };

  const navigationItems = getNavigationItems();
  const isActive = (href) => location === href || (href !== "/" && location.startsWith(href));

  if (!user) return null;

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden" 
          onClick={onClose}
          data-testid="sidebar-overlay"
        />
      )}

      {/* Sidebar */}
      <aside 
        className={cn(
          "fixed left-0 top-16 h-[calc(100vh-4rem)] w-72 bg-sidebar border-r border-sidebar-border z-50 transition-transform duration-300 ease-in-out",
          "lg:sticky lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
        data-testid="sidebar"
      >
        <div className="p-6 h-full overflow-y-auto">
          <div className="space-y-6">
            {/* User Profile Section */}
            <div className="flex items-center space-x-3 p-3 bg-sidebar-accent rounded-lg">
              <div className="w-10 h-10 bg-sidebar-primary text-sidebar-primary-foreground rounded-full flex items-center justify-center">
                <User className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-medium text-sm text-sidebar-foreground truncate">
                  {user.firstName} {user.lastName}
                </div>
                <div className="text-xs text-sidebar-accent-foreground capitalize">
                  {user.role}
                </div>
              </div>
            </div>

            {/* Navigation Menu */}
            <nav className="space-y-2">
              <div className="text-xs font-semibold text-sidebar-accent-foreground uppercase tracking-wide mb-3">
                {isAdmin ? "Administration" : "Dashboard"}
              </div>
              
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "flex items-center space-x-3 p-3 rounded-lg transition-colors group",
                      active
                        ? "bg-sidebar-primary/10 text-sidebar-primary"
                        : "text-sidebar-accent-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground"
                    )}
                    onClick={onClose}
                    data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <Icon className="h-4 w-4 flex-shrink-0" />
                    <span className="font-medium flex-1">{item.label}</span>
                    {item.badge && (
                      <Badge 
                        variant="secondary" 
                        className="bg-accent text-accent-foreground text-xs px-2 py-0.5"
                      >
                        {item.badge}
                      </Badge>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </aside>
    </>
  );
}
