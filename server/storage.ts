import { 
  users, type User, type InsertUser,
  faculty, type Faculty, type InsertFaculty,
  staffMembers, type Staff, type InsertStaff,
  students, type Student, type InsertStudent
} from "@shared/schema";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  // User methods
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Faculty methods
  getAllFaculty(): Promise<Faculty[]>;
  getFaculty(id: number): Promise<Faculty | undefined>;
  getFacultyByDepartment(department: string): Promise<Faculty[]>;
  createFaculty(faculty: InsertFaculty): Promise<Faculty>;
  updateFaculty(id: number, faculty: Partial<InsertFaculty>): Promise<Faculty | undefined>;
  deleteFaculty(id: number): Promise<boolean>;
  
  // Staff methods
  getAllStaff(): Promise<Staff[]>;
  getStaff(id: number): Promise<Staff | undefined>;
  getStaffByRole(role: string): Promise<Staff[]>;
  getStaffByDepartment(department: string): Promise<Staff[]>;
  createStaff(staff: InsertStaff): Promise<Staff>;
  updateStaff(id: number, staff: Partial<InsertStaff>): Promise<Staff | undefined>;
  deleteStaff(id: number): Promise<boolean>;
  
  // Student methods
  getAllStudents(): Promise<Student[]>;
  getStudent(id: number): Promise<Student | undefined>;
  getStudentsByGrade(grade: number): Promise<Student[]>;
  getStudentsByGradeAndSection(grade: number, section: string): Promise<Student[]>;
  createStudent(student: InsertStudent): Promise<Student>;
  updateStudent(id: number, student: Partial<InsertStudent>): Promise<Student | undefined>;
  deleteStudent(id: number): Promise<boolean>;
  
  // Statistics methods
  getStatistics(): Promise<{
    facultyCount: number;
    studentCount: number;
    staffCount: number;
    classCount: number;
  }>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private facultyData: Map<number, Faculty>;
  private staffData: Map<number, Staff>;
  private studentsData: Map<number, Student>;
  currentUserId: number;
  currentFacultyId: number;
  currentStaffId: number;
  currentStudentId: number;

  constructor() {
    this.users = new Map();
    this.facultyData = new Map();
    this.staffData = new Map();
    this.studentsData = new Map();
    this.currentUserId = 1;
    this.currentFacultyId = 1;
    this.currentStaffId = 1;
    this.currentStudentId = 1;
    
    // Add initial staff data
    this.createStaff({
      name: "Dr. Rajesh Kumar",
      email: "rajesh.kumar@narendravidyalayam.edu",
      photo: "https://randomuser.me/api/portraits/men/46.jpg",
      phone: "+91-9876543210",
      role: "Headmaster",
      department: "Administration",
      joinDate: new Date("2015-06-15"),
      employeeId: "ADMIN2015001",
      qualifications: "Ph.D. in Educational Leadership, M.Ed",
      responsibilities: "Overall school management, teacher supervision, academic planning",
      about: "An experienced educational leader with 20+ years in academic administration."
    });
    
    this.createStaff({
      name: "Mrs. Lakshmi Devi",
      email: "lakshmi.devi@narendravidyalayam.edu",
      photo: "https://randomuser.me/api/portraits/women/67.jpg",
      phone: "+91-9876543211",
      role: "Correspondent",
      department: "Administration",
      joinDate: new Date("2016-04-10"),
      employeeId: "ADMIN2016001",
      qualifications: "MBA, B.Ed",
      responsibilities: "Financial management, regulatory compliance, school operations",
      about: "A dedicated administrator committed to educational excellence and modern teaching methods."
    });
    
    this.createStaff({
      name: "Ramesh Singh",
      email: "ramesh.singh@narendravidyalayam.edu",
      photo: "https://randomuser.me/api/portraits/men/35.jpg",
      phone: "+91-9876543212",
      role: "Van Driver",
      department: "Transport",
      joinDate: new Date("2018-07-05"),
      employeeId: "TRAN2018001",
      responsibilities: "School bus operations, route management, vehicle maintenance",
      about: "An experienced driver with over 15 years of experience and perfect safety record."
    });
    
    this.createStaff({
      name: "Suresh Kumar",
      email: "suresh.kumar@narendravidyalayam.edu",
      photo: "https://randomuser.me/api/portraits/men/62.jpg",
      phone: "+91-9876543213",
      role: "Van Driver",
      department: "Transport",
      joinDate: new Date("2019-08-12"),
      employeeId: "TRAN2019001",
      responsibilities: "School bus operations, student transport safety",
      about: "A reliable driver dedicated to ensuring student safety during transport."
    });
    
    this.createStaff({
      name: "Venu Gopal",
      email: "venu.gopal@narendravidyalayam.edu",
      photo: "https://randomuser.me/api/portraits/men/58.jpg",
      phone: "+91-9876543214",
      role: "Peon",
      department: "Support",
      joinDate: new Date("2017-03-20"),
      employeeId: "SUP2017001",
      responsibilities: "General assistance, mail delivery, office support",
      about: "A dedicated support staff member serving the school for over 5 years."
    });
    
    this.createStaff({
      name: "Latha Kumari",
      email: "latha.kumari@narendravidyalayam.edu",
      photo: "https://randomuser.me/api/portraits/women/54.jpg",
      phone: "+91-9876543215",
      role: "Peon",
      department: "Support",
      joinDate: new Date("2018-11-15"),
      employeeId: "SUP2018001",
      responsibilities: "Office assistance, visitor management, general support",
      about: "A friendly and helpful support staff member who assists with various school operations."
    });
    
    // Add some initial faculty data
    this.createFaculty({
      name: "Sarah Johnson",
      email: "sarah.j@horizonschool.edu",
      photo: "https://randomuser.me/api/portraits/women/44.jpg",
      phone: "+1-555-123-4567",
      designation: "Mathematics Teacher",
      department: "Mathematics",
      qualifications: "M.Sc. Mathematics, B.Ed",
      joinDate: new Date("2018-08-15"),
      employeeId: "FAC20180815",
      classesTaught: "6, 7, 8",
      subjectsTaught: "Mathematics, Physics",
      about: "Experienced mathematics teacher with a passion for making numbers fun."
    });
    
    this.createFaculty({
      name: "Michael Davis",
      email: "michael.d@horizonschool.edu",
      photo: "https://randomuser.me/api/portraits/men/32.jpg",
      phone: "+1-555-987-6543",
      designation: "Science Teacher",
      department: "Science",
      qualifications: "Ph.D. Chemistry, B.Sc",
      joinDate: new Date("2019-06-10"),
      employeeId: "FAC20190610",
      classesTaught: "9, 10",
      subjectsTaught: "Chemistry, Physics",
      about: "Science enthusiast with a focus on practical learning and experiments."
    });
    
    this.createFaculty({
      name: "Robert Wilson",
      email: "robert.w@horizonschool.edu",
      photo: "https://randomuser.me/api/portraits/men/60.jpg",
      phone: "+1-555-456-7890",
      designation: "English Teacher",
      department: "English",
      qualifications: "M.A. English Literature",
      joinDate: new Date("2020-01-15"),
      employeeId: "FAC20200115",
      classesTaught: "4, 5, 6",
      subjectsTaught: "English, Literature",
      about: "Literature lover who believes in the power of storytelling."
    });
    
    // Add initial student data
    for (let grade = 1; grade <= 10; grade++) {
      for (let i = 1; i <= 15; i++) {
        const section = i <= 5 ? 'A' : i <= 10 ? 'B' : 'C';
        const rollNumber = `STU${new Date().getFullYear()}${grade}${i.toString().padStart(2, '0')}`;
        
        this.createStudent({
          name: `Student ${grade}-${i}`,
          email: `student${grade}${i}@student.horizonschool.edu`,
          photo: i % 2 === 0 
            ? `https://randomuser.me/api/portraits/men/${(grade * 10 + i) % 70}.jpg`
            : `https://randomuser.me/api/portraits/women/${(grade * 10 + i) % 70}.jpg`,
          grade: grade,
          section: section,
          rollNumber: rollNumber,
          dateOfBirth: new Date(2024 - 5 - grade, i % 12, 1 + (i % 28)),
          gender: i % 2 === 0 ? "Male" : "Female",
          admissionDate: new Date(2024 - grade, 7, 1),
          parentName: `Parent of Student ${grade}-${i}`,
          parentEmail: `parent${grade}${i}@email.com`,
          contactNumber: `+1-555-${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
          address: `${100 + i} Main Street, Springfield`,
          status: "active"
        });
      }
    }
  }

  // User methods
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }
  
  // Faculty methods
  async getAllFaculty(): Promise<Faculty[]> {
    return Array.from(this.facultyData.values());
  }
  
  async getFaculty(id: number): Promise<Faculty | undefined> {
    return this.facultyData.get(id);
  }
  
  async getFacultyByDepartment(department: string): Promise<Faculty[]> {
    return Array.from(this.facultyData.values()).filter(
      (faculty) => faculty.department === department
    );
  }
  
  async createFaculty(insertFaculty: InsertFaculty): Promise<Faculty> {
    const id = this.currentFacultyId++;
    const faculty: Faculty = { ...insertFaculty, id };
    this.facultyData.set(id, faculty);
    return faculty;
  }
  
  async updateFaculty(id: number, facultyData: Partial<InsertFaculty>): Promise<Faculty | undefined> {
    const faculty = await this.getFaculty(id);
    if (!faculty) return undefined;
    
    const updatedFaculty = { ...faculty, ...facultyData };
    this.facultyData.set(id, updatedFaculty);
    return updatedFaculty;
  }
  
  async deleteFaculty(id: number): Promise<boolean> {
    return this.facultyData.delete(id);
  }
  
  // Staff methods
  async getAllStaff(): Promise<Staff[]> {
    return Array.from(this.staffData.values());
  }
  
  async getStaff(id: number): Promise<Staff | undefined> {
    return this.staffData.get(id);
  }
  
  async getStaffByRole(role: string): Promise<Staff[]> {
    return Array.from(this.staffData.values()).filter(
      (staff) => staff.role === role
    );
  }
  
  async getStaffByDepartment(department: string): Promise<Staff[]> {
    return Array.from(this.staffData.values()).filter(
      (staff) => staff.department === department
    );
  }
  
  async createStaff(insertStaff: InsertStaff): Promise<Staff> {
    const id = this.currentStaffId++;
    const staff: Staff = { ...insertStaff, id };
    this.staffData.set(id, staff);
    return staff;
  }
  
  async updateStaff(id: number, staffData: Partial<InsertStaff>): Promise<Staff | undefined> {
    const staff = await this.getStaff(id);
    if (!staff) return undefined;
    
    const updatedStaff = { ...staff, ...staffData };
    this.staffData.set(id, updatedStaff);
    return updatedStaff;
  }
  
  async deleteStaff(id: number): Promise<boolean> {
    return this.staffData.delete(id);
  }
  
  // Student methods
  async getAllStudents(): Promise<Student[]> {
    return Array.from(this.studentsData.values());
  }
  
  async getStudent(id: number): Promise<Student | undefined> {
    return this.studentsData.get(id);
  }
  
  async getStudentsByGrade(grade: number): Promise<Student[]> {
    return Array.from(this.studentsData.values()).filter(
      (student) => student.grade === grade
    );
  }
  
  async getStudentsByGradeAndSection(grade: number, section: string): Promise<Student[]> {
    return Array.from(this.studentsData.values()).filter(
      (student) => student.grade === grade && student.section === section
    );
  }
  
  async createStudent(insertStudent: InsertStudent): Promise<Student> {
    const id = this.currentStudentId++;
    const student: Student = { ...insertStudent, id };
    this.studentsData.set(id, student);
    return student;
  }
  
  async updateStudent(id: number, studentData: Partial<InsertStudent>): Promise<Student | undefined> {
    const student = await this.getStudent(id);
    if (!student) return undefined;
    
    const updatedStudent = { ...student, ...studentData };
    this.studentsData.set(id, updatedStudent);
    return updatedStudent;
  }
  
  async deleteStudent(id: number): Promise<boolean> {
    return this.studentsData.delete(id);
  }
  
  // Statistics methods
  async getStatistics(): Promise<{ facultyCount: number; studentCount: number; staffCount: number; classCount: number; }> {
    const studentGrades = new Set(Array.from(this.studentsData.values()).map(student => student.grade));
    
    return {
      facultyCount: this.facultyData.size,
      studentCount: this.studentsData.size,
      staffCount: this.staffData.size,
      classCount: studentGrades.size
    };
  }
}

export const storage = new MemStorage();
