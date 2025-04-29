import { Student } from "@shared/schema";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { useState } from "react";
import { 
  Pagination, 
  PaginationContent, 
  PaginationItem, 
  PaginationLink, 
  PaginationNext, 
  PaginationPrevious 
} from "@/components/ui/pagination";

interface StudentListProps {
  students: Student[];
  onViewStudent: (student: Student) => void;
}

const StudentList = ({ students, onViewStudent }: StudentListProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const studentsPerPage = 10;
  
  // Calculate pagination
  const indexOfLastStudent = currentPage * studentsPerPage;
  const indexOfFirstStudent = indexOfLastStudent - studentsPerPage;
  const currentStudents = students.slice(indexOfFirstStudent, indexOfLastStudent);
  const totalPages = Math.ceil(students.length / studentsPerPage);
  
  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);
  
  // Generate page numbers
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }
  
  return (
    <div className="bg-white border border-neutral-light rounded-lg shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader className="bg-[#F5F7FA]">
            <TableRow>
              <TableHead className="px-6 py-3 text-left text-xs font-medium text-neutral-dark uppercase tracking-wider">Student</TableHead>
              <TableHead className="px-6 py-3 text-left text-xs font-medium text-neutral-dark uppercase tracking-wider">Roll No.</TableHead>
              <TableHead className="px-6 py-3 text-left text-xs font-medium text-neutral-dark uppercase tracking-wider">Class</TableHead>
              <TableHead className="px-6 py-3 text-left text-xs font-medium text-neutral-dark uppercase tracking-wider">Section</TableHead>
              <TableHead className="px-6 py-3 text-left text-xs font-medium text-neutral-dark uppercase tracking-wider">Guardian</TableHead>
              <TableHead className="px-6 py-3 text-left text-xs font-medium text-neutral-dark uppercase tracking-wider">Contact</TableHead>
              <TableHead className="px-6 py-3 text-xs font-medium text-neutral-dark uppercase tracking-wider">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {currentStudents.map((student) => (
              <TableRow key={student.id} className="hover:bg-[#F5F7FA]">
                <TableCell className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="h-10 w-10 flex-shrink-0">
                      <img 
                        className="h-10 w-10 rounded-full object-cover" 
                        src={student.photo || "https://randomuser.me/api/portraits/lego/1.jpg"} 
                        alt={student.name} 
                      />
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-neutral-darkest">{student.name}</div>
                      <div className="text-sm text-neutral-medium">{student.email}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="px-6 py-4 whitespace-nowrap text-sm text-neutral-dark">{student.rollNumber}</TableCell>
                <TableCell className="px-6 py-4 whitespace-nowrap text-sm text-neutral-dark">{student.grade}</TableCell>
                <TableCell className="px-6 py-4 whitespace-nowrap text-sm text-neutral-dark">{student.section}</TableCell>
                <TableCell className="px-6 py-4 whitespace-nowrap text-sm text-neutral-dark">{student.parentName}</TableCell>
                <TableCell className="px-6 py-4 whitespace-nowrap text-sm text-neutral-dark">{student.contactNumber}</TableCell>
                <TableCell className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <Button 
                    variant="ghost" 
                    className="text-primary hover:text-primary-dark"
                    onClick={() => onViewStudent(student)}
                  >
                    View
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      
      {/* Pagination */}
      <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-neutral-light">
        <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-neutral-dark">
              Showing <span className="font-medium">{indexOfFirstStudent + 1}</span> to{" "}
              <span className="font-medium">
                {indexOfLastStudent > students.length ? students.length : indexOfLastStudent}
              </span> of <span className="font-medium">{students.length}</span> results
            </p>
          </div>
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious 
                  onClick={() => paginate(currentPage > 1 ? currentPage - 1 : 1)}
                  className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                />
              </PaginationItem>
              
              {pageNumbers.map(number => (
                <PaginationItem key={number}>
                  <PaginationLink
                    isActive={currentPage === number}
                    onClick={() => paginate(number)}
                  >
                    {number}
                  </PaginationLink>
                </PaginationItem>
              ))}
              
              <PaginationItem>
                <PaginationNext 
                  onClick={() => paginate(currentPage < totalPages ? currentPage + 1 : totalPages)}
                  className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </div>
    </div>
  );
};

export default StudentList;
