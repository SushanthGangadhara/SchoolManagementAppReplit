import { useQuery } from "@tanstack/react-query";
import { Staff } from "@shared/schema";
import StaffCard from "@/components/staff/StaffCard";
import StaffDetailModal from "@/components/staff/StaffDetailModal";
import StaffForm from "@/components/staff/StaffForm";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Plus } from "lucide-react";
import { useLocation } from "wouter";

const StaffPage = () => {
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [departmentFilter, setDepartmentFilter] = useState<string>("all");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const navigate = useLocation()[1];

  const { data: staffList, isLoading, error } = useQuery<Staff[]>({
    queryKey: ['/api/staff'],
  });

  const roles = staffList ? [...new Set(staffList.map(staff => staff.role))] : [];
  const departments = staffList ? [...new Set(staffList.filter(staff => staff.department).map(staff => staff.department!))] : [];

  const filteredStaff = staffList?.filter(staff => {
    const matchesDepartment = departmentFilter === "all" || staff.department === departmentFilter;
    const matchesRole = roleFilter === "all" || staff.role === roleFilter;
    return matchesRole && matchesDepartment;
  });

  const handleViewStaff = (staff: Staff) => {
    setSelectedStaff(staff);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };
  
  const handleOpenForm = () => {
    setIsFormOpen(true);
  };
  
  const handleCloseForm = () => {
    setIsFormOpen(false);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-10">
        <p className="text-red-500 mb-4">Error loading staff data</p>
        <Button onClick={() => window.location.reload()} variant="outline">
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
        <h1 className="text-2xl font-bold mb-4 md:mb-0">Staff Directory</h1>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            onClick={handleOpenForm}
            className="bg-primary text-white"
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Staff
          </Button>
          
          <Select 
            value={roleFilter}
            onValueChange={setRoleFilter}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Roles</SelectItem>
              {roles.map(role => (
                <SelectItem key={role} value={role}>{role}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Select 
            value={departmentFilter}
            onValueChange={setDepartmentFilter}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              {departments.map(dept => (
                <SelectItem key={dept} value={dept}>{dept}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      
      {filteredStaff && filteredStaff.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredStaff.map((staff) => (
            <StaffCard 
              key={staff.id} 
              staff={staff} 
              onClick={() => handleViewStaff(staff)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-10">
          <p className="text-gray-500 mb-4">No staff members found</p>
          {(departmentFilter !== "all" || roleFilter !== "all") && (
            <Button onClick={() => {
              setDepartmentFilter("all");
              setRoleFilter("all");
            }} variant="outline">
              Clear Filters
            </Button>
          )}
        </div>
      )}
      
      <StaffDetailModal 
        staff={selectedStaff}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
      
      <StaffForm 
        isOpen={isFormOpen}
        onClose={handleCloseForm}
      />
    </div>
  );
};

export default StaffPage;