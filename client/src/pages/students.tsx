import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useState, useEffect } from "react";
import { Student } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import StudentList from "@/components/students/StudentList";
import StudentDetailModal from "@/components/students/StudentDetailModal";
import StudentForm from "@/components/students/StudentForm";
import { Search, Plus } from "lucide-react";

const Students = () => {
  const [location, setLocation] = useLocation();
  const [search, setSearch] = useState("");
  const [gradeFilter, setGradeFilter] = useState<string>("");
  const [sectionFilter, setSectionFilter] = useState("");
  const [activeGrade, setActiveGrade] = useState<number | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showStudentForm, setShowStudentForm] = useState(false);
  
  // Parse URL query params
  useEffect(() => {
    const params = new URLSearchParams(location.split('?')[1]);
    const grade = params.get('grade');
    if (grade) {
      setGradeFilter(grade);
      setActiveGrade(parseInt(grade));
    }
  }, [location]);
  
  // Fetch student list
  const { data: studentList, isLoading } = useQuery<Student[]>({
    queryKey: ['/api/students'],
  });
  
  // Filter students based on search, grade and section
  const filteredStudents = studentList?.filter(student => {
    const matchesSearch = search === "" || 
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase()) ||
      student.rollNumber.toLowerCase().includes(search.toLowerCase());
    
    const matchesGrade = gradeFilter === "" || gradeFilter === "all-classes" || student.grade.toString() === gradeFilter;
    const matchesSection = sectionFilter === "" || sectionFilter === "all-sections" || student.section === sectionFilter;
    
    return matchesSearch && matchesGrade && matchesSection;
  }) || [];
  
  // Get unique sections for the current grade filter
  const sections = studentList && gradeFilter
    ? Array.from(new Set(studentList
        .filter(s => s.grade.toString() === gradeFilter)
        .map(s => s.section)))
    : [];
  
  const handleGradeTabClick = (grade: number) => {
    setGradeFilter(grade.toString());
    setActiveGrade(grade);
    setSectionFilter("");
    // Update URL
    setLocation(`/students?grade=${grade}`);
  };
  
  const handleViewStudent = (student: Student) => {
    setSelectedStudent(student);
    setShowDetailModal(true);
  };
  
  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
        <h2 className="text-xl font-medium text-neutral-darkest mb-4 sm:mb-0">Student Records</h2>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative">
            <Input
              type="text"
              placeholder="Search students..."
              className="bg-[#F5F7FA] rounded-lg py-2 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary w-full"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Search className="h-4 w-4 absolute left-3 top-3 text-neutral-medium" />
          </div>
          <Select value={gradeFilter} onValueChange={(value) => {
            setGradeFilter(value);
            setSectionFilter("");
            setActiveGrade(value && value !== "all-classes" ? parseInt(value) : null);
            // Update URL if grade is selected
            if (value && value !== "all-classes") {
              setLocation(`/students?grade=${value}`);
            } else {
              setLocation('/students');
            }
          }}>
            <SelectTrigger className="bg-[#F5F7FA] rounded-lg py-2 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
              <SelectValue placeholder="All Classes" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all-classes">All Classes</SelectItem>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((grade) => (
                <SelectItem key={grade} value={grade.toString()}>Class {grade}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {gradeFilter && gradeFilter !== "all-classes" && (
            <Select value={sectionFilter} onValueChange={setSectionFilter}>
              <SelectTrigger className="bg-[#F5F7FA] rounded-lg py-2 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                <SelectValue placeholder="All Sections" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-sections">All Sections</SelectItem>
                {sections.map((section) => (
                  <SelectItem key={section} value={section}>Section {section}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          <Button 
            className="bg-primary hover:bg-primary-dark text-white py-2 px-4 rounded-lg text-sm flex items-center"
            onClick={() => setShowStudentForm(true)}
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Student
          </Button>
        </div>
      </div>
      
      {/* Class tabs */}
      <div className="mb-6 overflow-x-auto">
        <Tabs value={activeGrade?.toString() || "all"}>
          <TabsList className="bg-transparent border-b border-neutral-light flex space-x-2 overflow-x-auto">
            <TabsTrigger 
              value="all" 
              onClick={() => {
                setGradeFilter("all-classes");
                setActiveGrade(null);
                setSectionFilter("");
                setLocation('/students');
              }}
              className="px-4 py-2 text-neutral-dark hover:text-primary text-sm whitespace-nowrap data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none"
            >
              All Classes
            </TabsTrigger>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((grade) => (
              <TabsTrigger
                key={grade}
                value={grade.toString()}
                onClick={() => handleGradeTabClick(grade)}
                className="px-4 py-2 text-neutral-dark hover:text-primary text-sm whitespace-nowrap data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:shadow-none"
              >
                Class {grade}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>
      
      {isLoading ? (
        <div className="flex justify-center py-20">Loading student data...</div>
      ) : filteredStudents.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-10 text-center">
          <h3 className="text-lg font-medium text-neutral-dark">No students found</h3>
          <p className="text-neutral-medium mt-2">Try changing your search criteria or add a new student.</p>
        </div>
      ) : (
        <StudentList 
          students={filteredStudents}
          onViewStudent={handleViewStudent}
        />
      )}
      
      {/* Student Detail Modal */}
      <StudentDetailModal
        student={selectedStudent}
        isOpen={showDetailModal}
        onClose={() => setShowDetailModal(false)}
      />
      
      {/* Add Student Form */}
      <StudentForm
        isOpen={showStudentForm}
        onClose={() => setShowStudentForm(false)}
      />
    </div>
  );
};

export default Students;
