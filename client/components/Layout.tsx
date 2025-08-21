import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Home, User, Users, LogOut } from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation();

  const navigationItems = [
    {
      name: "Home",
      href: "/",
      icon: Home,
      active: location.pathname === "/",
    },
    {
      name: "Profile",
      href: "/profile",
      icon: User,
      active: location.pathname === "/profile",
    },
    {
      name: "User Management",
      href: "/users",
      icon: Users,
      active: location.pathname === "/users",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F8F8] flex">
      {/* Sidebar */}
      <div className="w-[378px] flex flex-col justify-between p-16 bg-[#F8F8F8]">
        <div className="space-y-14">
          {/* Logo */}
          <div className="flex flex-col items-center gap-6">
            <div className="text-center">
              <div className="text-[32px] font-bold text-[#03045E] tracking-wider mb-2">
                fifthlab
              </div>
              <div className="text-xs font-bold text-black tracking-[0.1em] uppercase">
                CONTRACT . MANAGEMENT . PORTAL
              </div>
            </div>
            
            {/* Gradient line */}
            <div className="w-full h-1 bg-gradient-to-r from-transparent via-[#03045E] to-transparent"></div>
            
            {/* Active Home Section */}
            <div className="relative w-full">
              <div className="w-full h-18 rounded-[10px] border border-white/10 bg-gradient-to-r from-[rgba(6,8,196,0)] via-[rgba(3,4,94,0.4)] to-[rgba(6,8,196,0)] backdrop-blur-none p-5">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 flex items-center justify-center">
                    <Home className="w-7 h-7 text-white" />
                  </div>
                  <span className="text-white text-xl font-semibold">Home</span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Items */}
          <div className="space-y-12">
            <Link 
              to="/profile"
              className="flex items-center gap-4 text-[#1E1E1E]/50 hover:text-[#1E1E1E]/70 transition-colors"
            >
              <User className="w-7 h-7" />
              <span className="text-xl font-semibold">Profile</span>
            </Link>
            
            <Link 
              to="/users"
              className="flex items-center gap-4 text-[#1E1E1E]/50 hover:text-[#1E1E1E]/70 transition-colors"
            >
              <Users className="w-9 h-6" />
              <span className="text-xl font-semibold">User Management</span>
            </Link>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="space-y-6">
          {/* User Profile */}
          <div className="bg-white rounded-[10px] border border-white/10 shadow-[0_0_8px_rgba(0,0,0,0.25)] p-6">
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-full bg-[#EDEDED] flex-shrink-0"></div>
              <div className="flex flex-col gap-1">
                <div className="text-[#1E1E1E] text-xl font-semibold">John Doe</div>
                <div className="text-[#1E1E1E]/50 text-[15px] font-semibold">System Admin</div>
              </div>
            </div>
          </div>

          {/* Logout */}
          <button className="flex items-center gap-4 text-[#DC2626] hover:text-[#DC2626]/80 transition-colors">
            <LogOut className="w-7 h-7" />
            <span className="text-xl font-semibold">Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        {children}
      </div>
    </div>
  );
}
