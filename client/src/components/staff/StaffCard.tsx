import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Staff } from "@shared/schema";
import { formatDate } from "@/lib/utils";
import { Link } from "wouter";

interface StaffCardProps {
  staff: Staff;
  onClick?: () => void;
}

const StaffCard = ({ staff, onClick }: StaffCardProps) => {
  // Role-based color mapping
  const getRoleColor = (role: string) => {
    switch (role.toLowerCase()) {
      case "headmaster":
        return "bg-blue-100 text-blue-800";
      case "correspondent":
        return "bg-purple-100 text-purple-800";
      case "van driver":
        return "bg-orange-100 text-orange-800";
      case "peon":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // Department-based color mapping
  const getDepartmentColor = (department: string | null) => {
    if (!department) return "bg-gray-100 text-gray-800";
    
    switch (department.toLowerCase()) {
      case "administration":
        return "bg-indigo-100 text-indigo-800";
      case "transport":
        return "bg-amber-100 text-amber-800";
      case "support":
        return "bg-emerald-100 text-emerald-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Card 
      className="hover:shadow-md transition-shadow cursor-pointer overflow-hidden"
      onClick={onClick}
    >
      <div className="relative">
        <div className="aspect-square w-full overflow-hidden">
          <img 
            src={staff.photo || 'https://via.placeholder.com/400?text=No+Image'} 
            alt={staff.name}
            className="w-full h-full object-cover" 
          />
        </div>
      </div>
      <CardContent className="p-4">
        <div className="flex flex-col space-y-2">
          <h3 className="font-semibold text-lg">{staff.name}</h3>
          
          <div className="flex space-x-2 my-1">
            <Badge variant="outline" className={getRoleColor(staff.role)}>{staff.role}</Badge>
            {staff.department && (
              <Badge variant="outline" className={getDepartmentColor(staff.department)}>{staff.department}</Badge>
            )}
          </div>

          <div className="text-sm text-gray-500">
            <div className="flex items-center my-1">
              <span className="material-icons text-sm mr-1">mail</span>
              <span>{staff.email}</span>
            </div>
            {staff.phone && (
              <div className="flex items-center my-1">
                <span className="material-icons text-sm mr-1">phone</span>
                <span>{staff.phone}</span>
              </div>
            )}
            <div className="flex items-center my-1">
              <span className="material-icons text-sm mr-1">badge</span>
              <span>ID: {staff.employeeId}</span>
            </div>
            {staff.joinDate && (
              <div className="flex items-center my-1">
                <span className="material-icons text-sm mr-1">calendar_today</span>
                <span>Joined: {formatDate(staff.joinDate)}</span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StaffCard;