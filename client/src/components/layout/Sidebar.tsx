import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { School } from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  toggleSidebar: () => void;
}

const Sidebar = ({ isOpen, toggleSidebar }: SidebarProps) => {
  const [location] = useLocation();
  
  // Define main menu items
  const mainMenuItems = [
    { name: "Dashboard", path: "/", icon: "dashboard" },
    { name: "Faculty", path: "/faculty", icon: "groups" },
    { name: "Students", path: "/students", icon: "face" },
    { name: "Staff", path: "/staff", icon: "badge" },
  ];
  
  // Define admin menu items
  const adminMenuItems = [
    { name: "Settings", path: "/settings", icon: "settings" },
    { name: "User Profile", path: "/profile", icon: "person" },
    { name: "Logout", path: "/logout", icon: "logout" },
  ];
  
  const isActive = (path: string) => {
    if (path === "/" && location === "/") return true;
    if (path !== "/" && location.startsWith(path)) return true;
    return false;
  };
  
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black bg-opacity-50 md:hidden"
          onClick={toggleSidebar}
        />
      )}
      
      <aside 
        className={cn(
          "bg-white w-64 shadow-md transition-all duration-300 ease-in-out overflow-y-auto fixed inset-y-0 left-0 z-50 md:relative md:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}
      >
        <div className="p-4 bg-primary flex items-center">
          <School className="h-6 w-6 text-white mr-2" />
          <h1 className="text-white text-xl font-bold">Narendra Vidyalayam</h1>
        </div>
        
        <div className="pt-4">
          <div className="px-4 py-2 text-neutral-medium text-sm uppercase font-medium">
            Main Menu
          </div>
          
          {mainMenuItems.map((item) => (
            <Link 
              key={item.path} 
              href={item.path}
              onClick={() => {
                if (window.innerWidth < 768) {
                  toggleSidebar();
                }
              }}
            >
              <div 
                className={cn(
                  "sidebar-item px-4 py-2 flex items-center cursor-pointer hover:bg-neutral-lightest",
                  isActive(item.path) 
                    ? "active text-primary" 
                    : "text-neutral-dark"
                )}
              >
                <span className="material-icons mr-3">{item.icon}</span>
                <span>{item.name}</span>
              </div>
            </Link>
          ))}
          
          <div className="px-4 py-2 text-neutral-medium text-sm uppercase font-medium mt-4">
            Administration
          </div>
          
          {adminMenuItems.map((item) => (
            <Link 
              key={item.path} 
              href={item.path}
              onClick={() => {
                if (window.innerWidth < 768) {
                  toggleSidebar();
                }
              }}
            >
              <div 
                className={cn(
                  "sidebar-item px-4 py-2 flex items-center cursor-pointer hover:bg-neutral-lightest",
                  isActive(item.path) 
                    ? "active text-primary" 
                    : "text-neutral-dark"
                )}
              >
                <span className="material-icons mr-3">{item.icon}</span>
                <span>{item.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
