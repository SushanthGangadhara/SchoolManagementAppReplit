import { useQuery } from "@tanstack/react-query";
import { Staff } from "@shared/schema";
import { useRoute, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { ChevronLeft } from "lucide-react";

const StaffDetail = () => {
  const [match, params] = useRoute("/staff/:id");
  const staffId = params?.id ? parseInt(params.id) : null;

  const { data: staff, isLoading, error } = useQuery<Staff>({
    queryKey: ['/api/staff', staffId],
    enabled: !!staffId,
  });
  
  // Skip rendering if there's no valid ID in the URL
  if (!staffId) {
    return <div>Invalid staff ID</div>;
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error || !staff) {
    return (
      <div className="text-center py-10">
        <p className="text-red-500 mb-4">Error loading staff details</p>
        <div className="flex justify-center gap-4">
          <Button
            onClick={() => window.location.reload()}
            variant="outline"
          >
            Try Again
          </Button>
          <Link href="/staff">
            <Button>Back to Staff Directory</Button>
          </Link>
        </div>
      </div>
    );
  }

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
    <div>
      <div className="mb-6">
        <Link href="/staff">
          <Button variant="outline" size="sm" className="mb-4">
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back to Staff
          </Button>
        </Link>
        <h1 className="text-3xl font-bold">{staff.name}</h1>
        <div className="flex flex-wrap gap-2 mt-2">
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
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Photo and Basic Info */}
        <div>
          <Card>
            <CardContent className="p-6">
              <div className="aspect-square w-full overflow-hidden rounded-lg mb-6">
                <img 
                  src={staff.photo || 'https://via.placeholder.com/400?text=No+Image'} 
                  alt={staff.name}
                  className="w-full h-full object-cover" 
                />
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">Basic Information</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Employee ID:</span>
                      <span className="font-medium">{staff.employeeId}</span>
                    </div>
                    {staff.joinDate && (
                      <div className="flex justify-between">
                        <span className="text-gray-500">Joined:</span>
                        <span className="font-medium">{formatDate(staff.joinDate)}</span>
                      </div>
                    )}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium mb-2">Contact Information</h3>
                  <div className="space-y-2">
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
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Right Column - Details */}
        <div className="lg:col-span-2 space-y-6">
          {staff.qualifications && (
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-medium mb-2">Qualifications</h3>
                <p>{staff.qualifications}</p>
              </CardContent>
            </Card>
          )}
          
          {staff.responsibilities && (
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-medium mb-2">Responsibilities</h3>
                <p>{staff.responsibilities}</p>
              </CardContent>
            </Card>
          )}
          
          {staff.about && (
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-medium mb-2">About</h3>
                <p>{staff.about}</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default StaffDetail;