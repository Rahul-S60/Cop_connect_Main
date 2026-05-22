import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  User, BarChart3, Calendar, DollarSign, MapPin, 
  LogOut, Menu, X, Shield, Users, Settings
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getAuthState, logout, isAdmin } from "@/utils/auth";
import { useIsMobile } from "@/hooks/use-mobile";

interface DashboardLayoutProps {
  children: React.ReactNode;
  activeSection: 'personal' | 'duty' | 'cases' | 'salary' | 'admin' | 'settings';
}

const DashboardLayout = ({ children, activeSection }: DashboardLayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const authState = getAuthState();
  const adminAccess = isAdmin();

  useEffect(() => {
    if (!authState.isAuthenticated) {
      navigate("/");
    }

    if (isMobile) {
      setSidebarOpen(false);
    }
  }, [authState.isAuthenticated, navigate, isMobile]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navItems = [
    {
      name: "Personal Details",
      icon: User,
      path: "/dashboard",
      active: activeSection === 'personal',
    },
    {
      name: "Duty",
      icon: MapPin,
      path: "/dashboard/duty",
      active: activeSection === 'duty',
    },
    {
      name: "Previous Cases",
      icon: Calendar,
      path: "/dashboard/cases",
      active: activeSection === 'cases',
    },
    {
      name: "Salary List",
      icon: DollarSign,
      path: "/dashboard/salary",
      active: activeSection === 'salary',
    },
  ];

  if (adminAccess) {
    navItems.push({
      name: "Admin Panel",
      icon: Shield,
      path: "/dashboard/admin",
      active: activeSection === 'admin',
    });
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-police-primary text-white p-4 shadow-md flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-white hover:bg-police-primary/80 md:hidden"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6" />
            <h1 className="text-xl font-bold hidden sm:inline">Cop Connect</h1>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm hidden md:inline-block">
            {authState.user?.name} ({authState.user?.role})
          </span>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={handleLogout}
            className="text-white hover:bg-police-primary/80"
          >
            <LogOut size={20} />
          </Button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <aside 
          className={cn(
            "bg-white border-r border-gray-200 w-64 flex-shrink-0 flex flex-col transition-all duration-300 ease-in-out z-50",
            sidebarOpen ? "translate-x-0" : "-translate-x-full",
            isMobile ? "fixed h-[calc(100vh-4rem)]" : "relative h-[calc(100vh-4rem)]"
          )}
        >
          <div className="p-4 border-b border-gray-200 flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-police-secondary flex items-center justify-center text-white">
                {authState.user?.profileImage ? (
                  <img 
                    src={authState.user.profileImage} 
                    alt={authState.user.name} 
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <User className="h-6 w-6" />
                )}
              </div>
              <div>
                <p className="font-medium text-gray-800">{authState.user?.name}</p>
                <p className="text-xs text-gray-500">{authState.user?.role === 'admin' ? 'Administrator' : authState.user?.rank}</p>
              </div>
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto p-4 min-h-0">
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.name}>
                  <Button
                    variant="ghost"
                    onClick={() => navigate(item.path)}
                    className={cn(
                      "w-full justify-start text-gray-700 hover:bg-gray-100 hover:text-police-primary",
                      item.active && "bg-police-secondary/10 text-police-primary font-medium"
                    )}
                  >
                    <item.icon className="mr-2 h-5 w-5" />
                    {item.name}
                  </Button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="p-4 border-t border-gray-200 flex-shrink-0">
            <Button
              variant="outline"
              className={cn(
                "w-full justify-start text-gray-700",
                activeSection === 'settings' && "bg-police-secondary/10 text-police-primary font-medium"
              )}
              onClick={() => navigate("/dashboard/settings")}
            >
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </Button>
          </div>
        </aside>

        <main 
          className={cn(
            "flex-1 overflow-y-auto p-6 transition-all duration-300 ease-in-out",
            isMobile && sidebarOpen ? "opacity-30 pointer-events-none" : "opacity-100"
          )}
          onClick={() => isMobile && sidebarOpen && setSidebarOpen(false)}
        >
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
