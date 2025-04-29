import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Student } from "@shared/schema";
import { Mail, Home, Calendar, CheckCircle, XCircle, Clock } from "lucide-react";
import { 
  Card, 
  CardContent 
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface StudentDetailModalProps {
  student: Student | null;
  isOpen: boolean;
  onClose: () => void;
}

const StudentDetailModal = ({ student, isOpen, onClose }: StudentDetailModalProps) => {
  if (!student) return null;
  
  // Format date
  const formatDate = (date: Date | string | null | undefined) => {
    if (!date) return "N/A";
    try {
      return new Date(date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
      });
    } catch (error) {
      console.error("Date parsing error:", error);
      return "Invalid Date";
    }
  };
  
  // Mock academic data for display purposes
  const academicData = [
    { subject: "Mathematics", midTerm: 85, final: 88, grade: "A" },
    { subject: "English", midTerm: 78, final: 82, grade: "B+" },
    { subject: "Science", midTerm: 92, final: 90, grade: "A+" },
    { subject: "Social Studies", midTerm: 80, final: 84, grade: "B+" },
    { subject: "Art", midTerm: 95, final: 96, grade: "A+" },
  ];
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-medium text-neutral-darkest">Student Profile</DialogTitle>
          <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
            <span className="material-icons">close</span>
            <span className="sr-only">Close</span>
          </DialogClose>
        </DialogHeader>
        
        <div className="mt-2">
          <div className="flex flex-col md:flex-row">
            <div className="md:w-1/3 flex flex-col items-center mb-6 md:mb-0">
              <img
                src={student.photo || "https://randomuser.me/api/portraits/lego/1.jpg"}
                alt={student.name}
                className="w-40 h-40 rounded-full object-cover"
              />
              <h3 className="text-xl font-medium text-neutral-darkest mt-4">{student.name}</h3>
              <p className="text-secondary font-medium">Class {student.grade}{student.section}</p>
              <div className={`mt-2 px-3 py-1 text-white text-sm rounded-full ${
                student.status === 'Active' ? 'bg-green-500' : 
                student.status === 'Inactive' ? 'bg-red-500' :
                student.status === 'Suspended' ? 'bg-amber-500' : 'bg-blue-500'
              }`}>
                {student.status || 'Unknown'}
              </div>
            </div>
            
            <div className="md:w-2/3 md:pl-6">
              <div className="mb-6">
                <h4 className="text-lg font-medium text-neutral-darkest mb-2">Student Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-neutral-medium">Roll Number</p>
                    <p className="text-neutral-dark">{student.rollNumber}</p>
                  </div>
                  <div>
                    <p className="text-sm text-neutral-medium">Admission Date</p>
                    <p className="text-neutral-dark">{formatDate(student.admissionDate)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-neutral-medium">Date of Birth</p>
                    <p className="text-neutral-dark">{formatDate(student.dateOfBirth)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-neutral-medium">Gender</p>
                    <p className="text-neutral-dark">{student.gender}</p>
                  </div>
                </div>
              </div>
              
              <div className="mb-6">
                <h4 className="text-lg font-medium text-neutral-darkest mb-2">Parent/Guardian Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-neutral-medium">Parent's Name</p>
                    <p className="text-neutral-dark">{student.parentName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-neutral-medium">Contact Number</p>
                    <p className="text-neutral-dark">{student.contactNumber}</p>
                  </div>
                  <div>
                    <p className="text-sm text-neutral-medium">Email</p>
                    <p className="text-neutral-dark">{student.parentEmail || "N/A"}</p>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-sm text-neutral-medium">Address</p>
                    <p className="text-neutral-dark">{student.address || "N/A"}</p>
                  </div>
                </div>
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-lg font-medium text-neutral-darkest">Academic Performance</h4>
                  <span className="text-xs text-neutral-medium italic">Sample data - coming soon</span>
                </div>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader className="bg-[#F5F7FA]">
                      <TableRow>
                        <TableHead className="px-3 py-2 text-left text-xs font-medium text-neutral-dark uppercase tracking-wider">Subject</TableHead>
                        <TableHead className="px-3 py-2 text-center text-xs font-medium text-neutral-dark uppercase tracking-wider">Mid-Term</TableHead>
                        <TableHead className="px-3 py-2 text-center text-xs font-medium text-neutral-dark uppercase tracking-wider">Final</TableHead>
                        <TableHead className="px-3 py-2 text-center text-xs font-medium text-neutral-dark uppercase tracking-wider">Grade</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {academicData.map((subject, index) => (
                        <TableRow key={index}>
                          <TableCell className="px-3 py-2 whitespace-nowrap text-sm text-neutral-dark">{subject.subject}</TableCell>
                          <TableCell className="px-3 py-2 whitespace-nowrap text-sm text-neutral-dark text-center">{subject.midTerm}%</TableCell>
                          <TableCell className="px-3 py-2 whitespace-nowrap text-sm text-neutral-dark text-center">{subject.final}%</TableCell>
                          <TableCell className="px-3 py-2 whitespace-nowrap text-sm text-green-500 font-medium text-center">{subject.grade}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-8 border-t border-neutral-light pt-6">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-lg font-medium text-neutral-darkest">Attendance Overview</h4>
              <span className="text-xs text-neutral-medium italic">Sample data - coming soon</span>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <Card className="bg-[#F5F7FA]">
                <CardContent className="p-4">
                  <div className="text-sm text-neutral-medium">Present</div>
                  <div className="text-2xl font-bold text-green-500">92%</div>
                </CardContent>
              </Card>
              <Card className="bg-[#F5F7FA]">
                <CardContent className="p-4">
                  <div className="text-sm text-neutral-medium">Absent</div>
                  <div className="text-2xl font-bold text-red-500">5%</div>
                </CardContent>
              </Card>
              <Card className="bg-[#F5F7FA]">
                <CardContent className="p-4">
                  <div className="text-sm text-neutral-medium">Late</div>
                  <div className="text-2xl font-bold text-amber-500">3%</div>
                </CardContent>
              </Card>
            </div>
          </div>
          
          <div className="mt-6 flex justify-end">
            <Button variant="outline" className="mr-2">Edit Profile</Button>
            <Button className="bg-primary hover:bg-primary-dark text-white">Generate Report</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default StudentDetailModal;
