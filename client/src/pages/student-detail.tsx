import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { Student } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowLeft,
  Edit,
  Calendar,
  Mail,
  Home,
  Phone,
  User,
  Clock,
  CheckCircle,
  XCircle
} from "lucide-react";
import { useState } from "react";
import StudentForm from "@/components/students/StudentForm";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const StudentDetail = () => {
  const { id } = useParams();
  const [showEditForm, setShowEditForm] = useState(false);
  
  // Fetch student details
  const { data: student, isLoading, error } = useQuery<Student>({
    queryKey: [`/api/students/${id}`],
  });
  
  // Format date
  const formatDate = (date: Date | null | undefined) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  };
  
  // Mock academic data for display purposes
  const academicData = [
    { subject: "Mathematics", midTerm: 85, final: 88, grade: "A" },
    { subject: "English", midTerm: 78, final: 82, grade: "B+" },
    { subject: "Science", midTerm: 92, final: 90, grade: "A+" },
    { subject: "Social Studies", midTerm: 80, final: 84, grade: "B+" },
    { subject: "Art", midTerm: 95, final: 96, grade: "A+" },
  ];
  
  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-3 text-neutral-dark">Loading student details...</p>
        </div>
      </div>
    );
  }
  
  if (error || !student) {
    return (
      <div className="bg-white rounded-lg shadow p-10 text-center">
        <h3 className="text-lg font-medium text-red-500">Error loading student details</h3>
        <p className="text-neutral-medium mt-2">The student you're looking for couldn't be found.</p>
        <Link href="/students">
          <Button className="mt-4">Back to Students List</Button>
        </Link>
      </div>
    );
  }
  
  return (
    <div>
      <div className="flex items-center mb-6">
        <Link href="/students">
          <Button variant="ghost" className="mr-2">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back
          </Button>
        </Link>
        <h2 className="text-2xl font-medium text-neutral-darkest flex-1">Student Profile</h2>
        <Button 
          className="bg-primary hover:bg-primary-dark text-white" 
          onClick={() => setShowEditForm(true)}
        >
          <Edit className="h-4 w-4 mr-1" />
          Edit Profile
        </Button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column - Profile info */}
        <Card className="lg:col-span-1">
          <CardContent className="p-6 flex flex-col items-center">
            <img
              src={student.photo || "https://randomuser.me/api/portraits/lego/1.jpg"}
              alt={student.name}
              className="w-32 h-32 rounded-full object-cover mb-4"
            />
            <h3 className="text-xl font-medium text-neutral-darkest">{student.name}</h3>
            <p className="text-secondary font-medium mb-2">Class {student.grade}{student.section}</p>
            <div className="mt-2 px-3 py-1 bg-green-500 text-white text-sm rounded-full">
              {student.status}
            </div>
            
            <div className="w-full space-y-4 mt-6">
              <div className="flex items-center">
                <Calendar className="h-5 w-5 text-neutral-medium mr-3" />
                <div>
                  <p className="text-sm text-neutral-medium">Date of Birth</p>
                  <p className="text-neutral-dark">{formatDate(student.dateOfBirth)}</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <User className="h-5 w-5 text-neutral-medium mr-3" />
                <div>
                  <p className="text-sm text-neutral-medium">Gender</p>
                  <p className="text-neutral-dark">{student.gender}</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-neutral-medium mr-3" />
                <div>
                  <p className="text-sm text-neutral-medium">Email</p>
                  <p className="text-neutral-dark">{student.email}</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <Calendar className="h-5 w-5 text-neutral-medium mr-3" />
                <div>
                  <p className="text-sm text-neutral-medium">Admission Date</p>
                  <p className="text-neutral-dark">{formatDate(student.admissionDate)}</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <span className="material-icons text-neutral-medium mr-3">badge</span>
                <div>
                  <p className="text-sm text-neutral-medium">Roll Number</p>
                  <p className="text-neutral-dark">{student.rollNumber}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Right column - Details */}
        <Card className="lg:col-span-2">
          <CardContent className="p-6">
            <div className="mb-6">
              <h4 className="text-lg font-medium text-neutral-darkest mb-2 flex items-center">
                <User className="h-5 w-5 text-primary mr-2" />
                Parent/Guardian Information
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-9">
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
            
            <div className="mb-6">
              <h4 className="text-lg font-medium text-neutral-darkest mb-2 flex items-center">
                <span className="material-icons text-primary mr-2">menu_book</span>
                Academic Performance
              </h4>
              <div className="overflow-x-auto pl-9">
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
            
            <div className="mt-8 pt-6 border-t border-neutral-light">
              <h4 className="text-lg font-medium text-neutral-darkest mb-2">Attendance Overview</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                <Card className="bg-[#F5F7FA]">
                  <CardContent className="p-4">
                    <div className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                      <div className="text-sm text-neutral-medium">Present</div>
                    </div>
                    <div className="text-2xl font-bold text-green-500 mt-1">92%</div>
                  </CardContent>
                </Card>
                <Card className="bg-[#F5F7FA]">
                  <CardContent className="p-4">
                    <div className="flex items-center">
                      <XCircle className="h-5 w-5 text-red-500 mr-2" />
                      <div className="text-sm text-neutral-medium">Absent</div>
                    </div>
                    <div className="text-2xl font-bold text-red-500 mt-1">5%</div>
                  </CardContent>
                </Card>
                <Card className="bg-[#F5F7FA]">
                  <CardContent className="p-4">
                    <div className="flex items-center">
                      <Clock className="h-5 w-5 text-amber-500 mr-2" />
                      <div className="text-sm text-neutral-medium">Late</div>
                    </div>
                    <div className="text-2xl font-bold text-amber-500 mt-1">3%</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Edit Student Form */}
      <StudentForm
        isOpen={showEditForm}
        onClose={() => setShowEditForm(false)}
        student={student}
      />
    </div>
  );
};

export default StudentDetail;
