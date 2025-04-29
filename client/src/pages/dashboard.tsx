import { useQuery } from "@tanstack/react-query";
import StatsCard from "@/components/dashboard/StatsCard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Faculty, Student } from "@shared/schema";
import FacultyCard from "@/components/faculty/FacultyCard";
import StudentList from "@/components/students/StudentList";
import { useState } from "react";
import StudentDetailModal from "@/components/students/StudentDetailModal";

const Dashboard = () => {
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [showStudentModal, setShowStudentModal] = useState(false);
  
  // Fetch statistics
  const { data: stats, isLoading: statsLoading } = useQuery<{
    facultyCount: number;
    studentCount: number;
    classCount: number;
  }>({
    queryKey: ['/api/statistics'],
  });
  
  // Fetch faculty list (limit to 3 for dashboard)
  const { data: facultyList, isLoading: facultyLoading } = useQuery<Faculty[]>({
    queryKey: ['/api/faculty'],
  });
  
  // Fetch student list (limit to 10 for dashboard)
  const { data: studentList, isLoading: studentLoading } = useQuery<Student[]>({
    queryKey: ['/api/students'],
  });
  
  const handleViewStudent = (student: Student) => {
    setSelectedStudent(student);
    setShowStudentModal(true);
  };
  
  return (
    <div>
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatsCard 
          title="Total Faculty" 
          value={statsLoading ? "Loading..." : stats?.facultyCount || 0} 
          icon="groups" 
          color="primary" 
        />
        <StatsCard 
          title="Total Students" 
          value={statsLoading ? "Loading..." : stats?.studentCount || 0} 
          icon="school" 
          color="secondary" 
        />
        <StatsCard 
          title="Classes" 
          value={statsLoading ? "Loading..." : stats?.classCount || 0} 
          icon="meeting_room" 
          color="accent" 
        />
        <StatsCard 
          title="Events" 
          value={5} 
          icon="event" 
          color="info" 
        />
      </div>
      
      {/* Main tabs */}
      <Card className="shadow">
        <Tabs defaultValue="faculty">
          <div className="border-b border-neutral-light">
            <TabsList className="bg-transparent border-none">
              <TabsTrigger
                value="faculty"
                className="data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none py-4 px-6"
              >
                Faculty
              </TabsTrigger>
              <TabsTrigger
                value="students"
                className="data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none py-4 px-6"
              >
                Students
              </TabsTrigger>
              <TabsTrigger
                value="classes"
                className="data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none py-4 px-6"
              >
                Classes
              </TabsTrigger>
            </TabsList>
          </div>
          
          <TabsContent value="faculty" className="p-6">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
              <h2 className="text-xl font-medium text-neutral-darkest mb-4 sm:mb-0">Faculty Members</h2>
              <Link href="/faculty">
                <Button className="bg-primary hover:bg-primary-dark text-white">
                  View All Faculty
                </Button>
              </Link>
            </div>
            
            {facultyLoading ? (
              <div className="flex justify-center py-10">Loading faculty data...</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {facultyList?.slice(0, 3).map((faculty) => (
                  <Link key={faculty.id} href={`/faculty/${faculty.id}`}>
                    <FacultyCard 
                      faculty={faculty}
                      onClick={() => {}}
                    />
                  </Link>
                ))}
              </div>
            )}
          </TabsContent>
          
          <TabsContent value="students" className="p-6">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
              <h2 className="text-xl font-medium text-neutral-darkest mb-4 sm:mb-0">Student Records</h2>
              <Link href="/students">
                <Button className="bg-primary hover:bg-primary-dark text-white">
                  View All Students
                </Button>
              </Link>
            </div>
            
            {studentLoading ? (
              <div className="flex justify-center py-10">Loading student data...</div>
            ) : (
              <StudentList 
                students={studentList?.slice(0, 10) || []}
                onViewStudent={handleViewStudent}
              />
            )}
          </TabsContent>
          
          <TabsContent value="classes" className="p-6">
            <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
              <h2 className="text-xl font-medium text-neutral-darkest">Class Overview</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((grade) => (
                <Link key={grade} href={`/students?grade=${grade}`}>
                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-6 flex flex-col items-center justify-center">
                      <span className="material-icons text-primary text-3xl mb-2">school</span>
                      <h3 className="text-lg font-medium">Grade {grade}</h3>
                      <p className="text-sm text-neutral-medium mt-1">
                        {studentList?.filter(s => s.grade === grade).length || 0} Students
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </Card>
      
      {/* Student Detail Modal */}
      <StudentDetailModal
        student={selectedStudent}
        isOpen={showStudentModal}
        onClose={() => setShowStudentModal(false)}
      />
    </div>
  );
};

export default Dashboard;
