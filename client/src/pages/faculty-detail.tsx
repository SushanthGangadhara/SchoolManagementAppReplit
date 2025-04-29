import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { Faculty } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Mail, 
  Phone, 
  School, 
  Calendar, 
  ArrowLeft,
  Edit,
  Award,
  BookOpen
} from "lucide-react";
import { useState } from "react";
import FacultyForm from "@/components/faculty/FacultyForm";

const FacultyDetail = () => {
  const { id } = useParams();
  const [showEditForm, setShowEditForm] = useState(false);
  
  // Fetch faculty details
  const { data: faculty, isLoading, error } = useQuery<Faculty>({
    queryKey: [`/api/faculty/${id}`],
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
  
  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-3 text-neutral-dark">Loading faculty details...</p>
        </div>
      </div>
    );
  }
  
  if (error || !faculty) {
    return (
      <div className="bg-white rounded-lg shadow p-10 text-center">
        <h3 className="text-lg font-medium text-red-500">Error loading faculty details</h3>
        <p className="text-neutral-medium mt-2">The faculty member you're looking for couldn't be found.</p>
        <Link href="/faculty">
          <Button className="mt-4">Back to Faculty List</Button>
        </Link>
      </div>
    );
  }
  
  // Parse subjects and classes
  const subjects = faculty.subjectsTaught.split(",").map(s => s.trim());
  const classes = faculty.classesTaught.split(",").map(c => c.trim());
  
  return (
    <div>
      <div className="flex items-center mb-6">
        <Link href="/faculty">
          <Button variant="ghost" className="mr-2">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back
          </Button>
        </Link>
        <h2 className="text-2xl font-medium text-neutral-darkest flex-1">Faculty Profile</h2>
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
              src={faculty.photo || "https://randomuser.me/api/portraits/lego/5.jpg"}
              alt={faculty.name}
              className="w-32 h-32 rounded-full object-cover mb-4"
            />
            <h3 className="text-xl font-medium text-neutral-darkest">{faculty.name}</h3>
            <p className="text-secondary font-medium mb-2">{faculty.designation}</p>
            <p className="text-neutral-medium text-sm mb-4">{faculty.department} Department</p>
            
            <div className="flex space-x-2 mb-6">
              <Button size="icon" className="bg-primary text-white p-2 rounded-full">
                <Mail className="h-5 w-5" />
              </Button>
              <Button size="icon" className="bg-primary text-white p-2 rounded-full">
                <Phone className="h-5 w-5" />
              </Button>
            </div>
            
            <div className="w-full space-y-4">
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-neutral-medium mr-3" />
                <div>
                  <p className="text-sm text-neutral-medium">Email</p>
                  <p className="text-neutral-dark">{faculty.email}</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-neutral-medium mr-3" />
                <div>
                  <p className="text-sm text-neutral-medium">Phone</p>
                  <p className="text-neutral-dark">{faculty.phone || "N/A"}</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <Calendar className="h-5 w-5 text-neutral-medium mr-3" />
                <div>
                  <p className="text-sm text-neutral-medium">Join Date</p>
                  <p className="text-neutral-dark">{formatDate(faculty.joinDate)}</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <Award className="h-5 w-5 text-neutral-medium mr-3" />
                <div>
                  <p className="text-sm text-neutral-medium">Employee ID</p>
                  <p className="text-neutral-dark">{faculty.employeeId}</p>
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
                <School className="h-5 w-5 text-primary mr-2" />
                Education & Qualifications
              </h4>
              <ul className="space-y-3 pl-9">
                {faculty.qualifications.split(",").map((qualification, index) => (
                  <li key={index} className="text-neutral-dark list-disc">
                    {qualification.trim()}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="mb-6">
              <h4 className="text-lg font-medium text-neutral-darkest mb-2 flex items-center">
                <BookOpen className="h-5 w-5 text-primary mr-2" />
                Classes & Subjects
              </h4>
              <div className="flex flex-wrap gap-2 pl-9">
                {classes.map((cls, i) => 
                  subjects.map((subj, j) => (
                    <Badge key={`${i}-${j}`} variant="outline" className="bg-primary-light bg-opacity-20 text-primary">
                      Class {cls} - {subj}
                    </Badge>
                  ))
                )}
              </div>
            </div>
            
            {faculty.about && (
              <div className="mb-6">
                <h4 className="text-lg font-medium text-neutral-darkest mb-2">About</h4>
                <p className="text-neutral-dark">{faculty.about}</p>
              </div>
            )}
            
            <div className="border-t border-neutral-light pt-6">
              <h4 className="text-lg font-medium text-neutral-darkest mb-4">Recent Activity</h4>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-neutral-light p-2 rounded-full mr-4">
                    <span className="material-icons text-neutral-dark">assignment</span>
                  </div>
                  <div>
                    <p className="text-neutral-darkest">Submitted Grade Reports for Class {classes[0]}</p>
                    <p className="text-sm text-neutral-medium">Yesterday at 3:45 PM</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-neutral-light p-2 rounded-full mr-4">
                    <span className="material-icons text-neutral-dark">event</span>
                  </div>
                  <div>
                    <p className="text-neutral-darkest">Created {subjects[0]} Quiz for Class {classes[0]}</p>
                    <p className="text-sm text-neutral-medium">October 12, 2023 at 10:30 AM</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Edit Faculty Form */}
      <FacultyForm
        isOpen={showEditForm}
        onClose={() => setShowEditForm(false)}
        faculty={faculty}
      />
    </div>
  );
};

export default FacultyDetail;
