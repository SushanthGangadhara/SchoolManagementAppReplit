import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Staff } from "@shared/schema";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface StaffDetailModalProps {
  staff: Staff | null;
  isOpen: boolean;
  onClose: () => void;
}

const StaffDetailModal = ({ staff, isOpen, onClose }: StaffDetailModalProps) => {
  if (!staff) return null;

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
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">{staff.name}</DialogTitle>
        </DialogHeader>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
          <div className="md:col-span-1">
            <div className="aspect-square w-full overflow-hidden rounded-lg mb-4">
              <img 
                src={staff.photo || 'https://via.placeholder.com/400?text=No+Image'} 
                alt={staff.name}
                className="w-full h-full object-cover" 
              />
            </div>
            
            <div className="flex flex-wrap gap-2 mb-4">
              <Badge variant="outline" className={getRoleColor(staff.role)}>{staff.role}</Badge>
              {staff.department && (
                <Badge variant="outline" className={getDepartmentColor(staff.department)}>{staff.department}</Badge>
              )}
              {staff.status && (
                <Badge variant={staff.status.toLowerCase() === "active" ? "success" : "secondary"}>
                  {staff.status}
                </Badge>
              )}
            </div>
            
            <div className="space-y-2 text-sm">
              <div>
                <span className="text-gray-500">Employee ID:</span> {staff.employeeId}
              </div>
              {staff.joinDate && (
                <div>
                  <span className="text-gray-500">Join Date:</span> {formatDate(staff.joinDate)}
                </div>
              )}
            </div>
          </div>
          
          <div className="md:col-span-2 space-y-6">
            <div>
              <h3 className="text-lg font-medium">Contact Information</h3>
              <div className="mt-2 space-y-2">
                <div className="flex items-center">
                  <span className="material-icons text-primary mr-2">mail</span>
                  <span>{staff.email}</span>
                </div>
                {staff.phone && (
                  <div className="flex items-center">
                    <span className="material-icons text-primary mr-2">phone</span>
                    <span>{staff.phone}</span>
                  </div>
                )}
              </div>
            </div>
            
            {staff.qualifications && (
              <div>
                <h3 className="text-lg font-medium">Qualifications</h3>
                <p className="mt-2">{staff.qualifications}</p>
              </div>
            )}
            
            {staff.responsibilities && (
              <div>
                <h3 className="text-lg font-medium">Responsibilities</h3>
                <p className="mt-2">{staff.responsibilities}</p>
              </div>
            )}
            
            {staff.about && (
              <div>
                <h3 className="text-lg font-medium">About</h3>
                <p className="mt-2">{staff.about}</p>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default StaffDetailModal;