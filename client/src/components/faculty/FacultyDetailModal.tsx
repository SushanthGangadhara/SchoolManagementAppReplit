import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogClose } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Faculty } from "@shared/schema";
import { Mail, Phone, School, Calendar, Equal, Ticket } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface FacultyDetailModalProps {
  faculty: Faculty | null;
  isOpen: boolean;
  onClose: () => void;
}

const FacultyDetailModal = ({ faculty, isOpen, onClose }: FacultyDetailModalProps) => {
  if (!faculty) return null;
  
  // Format date
  const formatDate = (date: Date | string | null | undefined) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  };
  
  // Parse subjects and classes - with null/undefined handling
  const subjects = faculty.subjectsTaught ? faculty.subjectsTaught.split(",").map(s => s.trim()) : [];
  const classes = faculty.classesTaught ? faculty.classesTaught.split(",").map(c => c.trim()) : [];
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-medium text-neutral-darkest">Faculty Profile</DialogTitle>
          <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
            <span className="material-icons">close</span>
            <span className="sr-only">Close</span>
          </DialogClose>
        </DialogHeader>
        
        <div className="mt-2">
          <div className="flex flex-col md:flex-row">
            <div className="md:w-1/3 flex flex-col items-center mb-6 md:mb-0">
              <img
                src={faculty.photo || "https://randomuser.me/api/portraits/lego/5.jpg"}
                alt={faculty.name}
                className="w-40 h-40 rounded-full object-cover"
              />
              <h3 className="text-xl font-medium text-neutral-darkest mt-4">{faculty.name}</h3>
              <p className="text-secondary font-medium">{faculty.designation}</p>
              <div className="flex space-x-2 mt-4">
                <Button size="icon" className="bg-primary text-white p-2 rounded-full">
                  <Mail className="h-5 w-5" />
                </Button>
                <Button size="icon" className="bg-primary text-white p-2 rounded-full">
                  <Phone className="h-5 w-5" />
                </Button>
              </div>
            </div>
            
            <div className="md:w-2/3 md:pl-6">
              <div className="mb-6">
                <h4 className="text-lg font-medium text-neutral-darkest mb-2">Personal Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-neutral-medium">Email</p>
                    <p className="text-neutral-dark">{faculty.email}</p>
                  </div>
                  <div>
                    <p className="text-sm text-neutral-medium">Phone</p>
                    <p className="text-neutral-dark">{faculty.phone || "N/A"}</p>
                  </div>
                  <div>
                    <p className="text-sm text-neutral-medium">Join Date</p>
                    <p className="text-neutral-dark">{formatDate(faculty.joinDate)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-neutral-medium">Employee ID</p>
                    <p className="text-neutral-dark">{faculty.employeeId}</p>
                  </div>
                </div>
              </div>
              
              <div className="mb-6">
                <h4 className="text-lg font-medium text-neutral-darkest mb-2">Education & Qualifications</h4>
                <ul className="space-y-2">
                  {faculty.qualifications && faculty.qualifications.split(",").map((qualification, index) => (
                    <li key={index} className="flex items-start">
                      <School className="h-5 w-5 text-primary mr-2 mt-0.5" />
                      <span className="text-neutral-dark">{qualification.trim()}</span>
                    </li>
                  ))}
                  {!faculty.qualifications && (
                    <li className="text-neutral-dark">No qualifications listed</li>
                  )}
                </ul>
              </div>
              
              <div>
                <h4 className="text-lg font-medium text-neutral-darkest mb-2">Classes & Subjects</h4>
                <div className="flex flex-wrap gap-2">
                  {classes.map((cls, i) => 
                    subjects.map((subj, j) => (
                      <Badge key={`${i}-${j}`} variant="outline" className="bg-primary-light bg-opacity-20 text-primary">
                        Class {cls} - {subj}
                      </Badge>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-8 border-t border-neutral-light pt-6">
            <h4 className="text-lg font-medium text-neutral-darkest mb-4">Recent Activity</h4>
            <div className="space-y-4">
              {classes.length > 0 ? (
                <>
                  <div className="flex items-start">
                    <div className="bg-neutral-light p-2 rounded-full mr-4">
                      <Equal className="h-5 w-5 text-neutral-dark" />
                    </div>
                    <div>
                      <p className="text-neutral-darkest">Submitted Grade Reports for Class {classes[0]}</p>
                      <p className="text-sm text-neutral-medium">Yesterday at 3:45 PM</p>
                    </div>
                  </div>
                  {subjects.length > 0 && (
                    <div className="flex items-start">
                      <div className="bg-neutral-light p-2 rounded-full mr-4">
                        <Ticket className="h-5 w-5 text-neutral-dark" />
                      </div>
                      <div>
                        <p className="text-neutral-darkest">Created {subjects[0]} Quiz for Class {classes[0]}</p>
                        <p className="text-sm text-neutral-medium">October 12, 2023 at 10:30 AM</p>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <p className="text-neutral-dark">No recent activities found</p>
              )}
            </div>
          </div>
          
          <div className="mt-6 flex justify-end">
            <Button variant="outline" className="mr-2">Edit Profile</Button>
            <Button className="bg-primary hover:bg-primary-dark text-white">Schedule Meeting</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default FacultyDetailModal;
