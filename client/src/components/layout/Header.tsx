import { useLocation } from "wouter";
import { Input } from "@/components/ui/input";
import { Bell, Search, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HeaderProps {
  toggleSidebar: () => void;
}

const Header = ({ toggleSidebar }: HeaderProps) => {
  const [location] = useLocation();
  
  // Get the current page title based on the location
  const getPageTitle = () => {
    if (location === "/") return "Dashboard";
    if (location.startsWith("/faculty")) return "Faculty";
    if (location.startsWith("/students")) return "Students";
    if (location === "/settings") return "Settings";
    if (location === "/profile") return "User Profile";
    return "Narendra Vidyalayam";
  };
  
  return (
    <header className="bg-white shadow">
      <div className="py-4 px-6 flex items-center justify-between">
        <div className="flex items-center">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={toggleSidebar}
            className="md:hidden text-neutral-dark mr-4"
          >
            <Menu className="h-5 w-5" />
          </Button>
          <h2 className="text-xl font-medium text-neutral-darkest">{getPageTitle()}</h2>
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative hidden sm:block">
            <Input 
              type="text"
              placeholder="Search..." 
              className="bg-[#F5F7FA] rounded-lg py-2 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary w-60" 
            />
            <Search className="h-4 w-4 absolute left-3 top-3 text-neutral-medium" />
          </div>
          <Button variant="ghost" size="icon" className="text-neutral-dark hover:text-primary">
            <Bell className="h-5 w-5" />
          </Button>
          <div className="flex items-center">
            <img 
              src="https://randomuser.me/api/portraits/men/32.jpg" 
              alt="User profile" 
              className="h-8 w-8 rounded-full object-cover"
            />
            <span className="ml-2 text-sm font-medium text-neutral-dark hidden sm:inline-block">Admin User</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
