import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Faculty } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import FacultyCard from "@/components/faculty/FacultyCard";
import FacultyDetailModal from "@/components/faculty/FacultyDetailModal";
import FacultyForm from "@/components/faculty/FacultyForm";
import { 
  Pagination, 
  PaginationContent, 
  PaginationItem, 
  PaginationLink, 
  PaginationNext, 
  PaginationPrevious 
} from "@/components/ui/pagination";
import { Search, Plus } from "lucide-react";

const FacultyPage = () => {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedFaculty, setSelectedFaculty] = useState<Faculty | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showFacultyForm, setShowFacultyForm] = useState(false);
  
  // Fetch faculty list
  const { data: facultyList, isLoading } = useQuery<Faculty[]>({
    queryKey: ['/api/faculty'],
  });
  
  // Filter faculty based on search and department
  const filteredFaculty = facultyList?.filter(faculty => {
    const matchesSearch = search === "" || 
      faculty.name.toLowerCase().includes(search.toLowerCase()) ||
      faculty.email.toLowerCase().includes(search.toLowerCase()) ||
      faculty.designation.toLowerCase().includes(search.toLowerCase());
    
    const matchesDepartment = department === "" || faculty.department === department;
    
    return matchesSearch && matchesDepartment;
  }) || [];
  
  // Get unique departments for filter
  const departments = facultyList 
    ? Array.from(new Set(facultyList.map(f => f.department)))
    : [];
  
  // Pagination
  const facultyPerPage = 9;
  const indexOfLastFaculty = currentPage * facultyPerPage;
  const indexOfFirstFaculty = indexOfLastFaculty - facultyPerPage;
  const currentFaculty = filteredFaculty.slice(indexOfFirstFaculty, indexOfLastFaculty);
  const totalPages = Math.ceil(filteredFaculty.length / facultyPerPage);
  
  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);
  
  // Generate page numbers
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }
  
  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
        <h2 className="text-xl font-medium text-neutral-darkest mb-4 sm:mb-0">Faculty Members</h2>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative">
            <Input
              type="text"
              placeholder="Search faculty..."
              className="bg-[#F5F7FA] rounded-lg py-2 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary w-full"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Search className="h-4 w-4 absolute left-3 top-3 text-neutral-medium" />
          </div>
          <Select value={department} onValueChange={setDepartment}>
            <SelectTrigger className="bg-[#F5F7FA] rounded-lg py-2 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
              <SelectValue placeholder="All Departments" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All Departments</SelectItem>
              {departments.map((dept) => (
                <SelectItem key={dept} value={dept}>{dept}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button 
            className="bg-primary hover:bg-primary-dark text-white py-2 px-4 rounded-lg text-sm flex items-center"
            onClick={() => setShowFacultyForm(true)}
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Faculty
          </Button>
        </div>
      </div>
      
      {isLoading ? (
        <div className="flex justify-center py-20">Loading faculty data...</div>
      ) : filteredFaculty.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-10 text-center">
          <h3 className="text-lg font-medium text-neutral-dark">No faculty members found</h3>
          <p className="text-neutral-medium mt-2">Try changing your search criteria or add a new faculty member.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentFaculty.map((faculty) => (
              <div 
                key={faculty.id} 
                onClick={() => {
                  setSelectedFaculty(faculty);
                  setShowDetailModal(true);
                }}
              >
                <FacultyCard faculty={faculty} />
              </div>
            ))}
          </div>
          
          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center mt-8">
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
          )}
        </>
      )}
      
      {/* Faculty Detail Modal */}
      <FacultyDetailModal
        faculty={selectedFaculty}
        isOpen={showDetailModal}
        onClose={() => setShowDetailModal(false)}
      />
      
      {/* Add/Edit Faculty Form */}
      <FacultyForm
        isOpen={showFacultyForm}
        onClose={() => setShowFacultyForm(false)}
      />
    </div>
  );
};

export default FacultyPage;
