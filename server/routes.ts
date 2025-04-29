import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertFacultySchema, insertStaffSchema, insertStudentSchema } from "@shared/schema";
import { z } from "zod";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  // prefix all routes with /api
  const httpServer = createServer(app);
  
  // Get statistics for dashboard
  app.get("/api/statistics", async (req, res) => {
    try {
      const statistics = await storage.getStatistics();
      res.json(statistics);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch statistics" });
    }
  });
  
  // Faculty routes
  app.get("/api/faculty", async (req, res) => {
    try {
      const { department } = req.query;
      
      if (typeof department === 'string' && department) {
        const facultyList = await storage.getFacultyByDepartment(department);
        return res.json(facultyList);
      }
      
      const facultyList = await storage.getAllFaculty();
      res.json(facultyList);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch faculty data" });
    }
  });
  
  app.get("/api/faculty/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid faculty ID" });
      }
      
      const faculty = await storage.getFaculty(id);
      if (!faculty) {
        return res.status(404).json({ message: "Faculty not found" });
      }
      
      res.json(faculty);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch faculty details" });
    }
  });
  
  app.post("/api/faculty", async (req, res) => {
    try {
      const validatedData = insertFacultySchema.safeParse(req.body);
      
      if (!validatedData.success) {
        const error = fromZodError(validatedData.error);
        return res.status(400).json({ message: error.message });
      }
      
      const newFaculty = await storage.createFaculty(validatedData.data);
      res.status(201).json(newFaculty);
    } catch (error) {
      res.status(500).json({ message: "Failed to create faculty record" });
    }
  });
  
  app.put("/api/faculty/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid faculty ID" });
      }
      
      // Allow partial updates
      const validatedData = insertFacultySchema.partial().safeParse(req.body);
      
      if (!validatedData.success) {
        const error = fromZodError(validatedData.error);
        return res.status(400).json({ message: error.message });
      }
      
      const updatedFaculty = await storage.updateFaculty(id, validatedData.data);
      if (!updatedFaculty) {
        return res.status(404).json({ message: "Faculty not found" });
      }
      
      res.json(updatedFaculty);
    } catch (error) {
      res.status(500).json({ message: "Failed to update faculty record" });
    }
  });
  
  app.delete("/api/faculty/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid faculty ID" });
      }
      
      const success = await storage.deleteFaculty(id);
      if (!success) {
        return res.status(404).json({ message: "Faculty not found" });
      }
      
      res.status(204).end();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete faculty record" });
    }
  });
  
  // Student routes
  app.get("/api/students", async (req, res) => {
    try {
      const { grade, section } = req.query;
      
      if (typeof grade === 'string' && grade) {
        const gradeNum = parseInt(grade);
        
        if (isNaN(gradeNum)) {
          return res.status(400).json({ message: "Invalid grade" });
        }
        
        if (typeof section === 'string' && section) {
          const students = await storage.getStudentsByGradeAndSection(gradeNum, section);
          return res.json(students);
        }
        
        const students = await storage.getStudentsByGrade(gradeNum);
        return res.json(students);
      }
      
      const students = await storage.getAllStudents();
      res.json(students);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch student data" });
    }
  });
  
  app.get("/api/students/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid student ID" });
      }
      
      const student = await storage.getStudent(id);
      if (!student) {
        return res.status(404).json({ message: "Student not found" });
      }
      
      res.json(student);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch student details" });
    }
  });
  
  app.post("/api/students", async (req, res) => {
    try {
      const validatedData = insertStudentSchema.safeParse(req.body);
      
      if (!validatedData.success) {
        const error = fromZodError(validatedData.error);
        return res.status(400).json({ message: error.message });
      }
      
      const newStudent = await storage.createStudent(validatedData.data);
      res.status(201).json(newStudent);
    } catch (error) {
      res.status(500).json({ message: "Failed to create student record" });
    }
  });
  
  app.put("/api/students/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid student ID" });
      }
      
      // Allow partial updates
      const validatedData = insertStudentSchema.partial().safeParse(req.body);
      
      if (!validatedData.success) {
        const error = fromZodError(validatedData.error);
        return res.status(400).json({ message: error.message });
      }
      
      const updatedStudent = await storage.updateStudent(id, validatedData.data);
      if (!updatedStudent) {
        return res.status(404).json({ message: "Student not found" });
      }
      
      res.json(updatedStudent);
    } catch (error) {
      res.status(500).json({ message: "Failed to update student record" });
    }
  });
  
  app.delete("/api/students/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid student ID" });
      }
      
      const success = await storage.deleteStudent(id);
      if (!success) {
        return res.status(404).json({ message: "Student not found" });
      }
      
      res.status(204).end();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete student record" });
    }
  });
  
  // Staff routes
  app.get("/api/staff", async (req, res) => {
    try {
      const { role, department } = req.query;
      
      if (typeof role === 'string' && role) {
        const staffList = await storage.getStaffByRole(role);
        return res.json(staffList);
      }
      
      if (typeof department === 'string' && department) {
        const staffList = await storage.getStaffByDepartment(department);
        return res.json(staffList);
      }
      
      const staffList = await storage.getAllStaff();
      res.json(staffList);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch staff data" });
    }
  });
  
  app.get("/api/staff/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid staff ID" });
      }
      
      const staff = await storage.getStaff(id);
      if (!staff) {
        return res.status(404).json({ message: "Staff member not found" });
      }
      
      res.json(staff);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch staff details" });
    }
  });
  
  app.post("/api/staff", async (req, res) => {
    try {
      const validatedData = insertStaffSchema.safeParse(req.body);
      
      if (!validatedData.success) {
        const error = fromZodError(validatedData.error);
        return res.status(400).json({ message: error.message });
      }
      
      const newStaff = await storage.createStaff(validatedData.data);
      res.status(201).json(newStaff);
    } catch (error) {
      res.status(500).json({ message: "Failed to create staff record" });
    }
  });
  
  app.put("/api/staff/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid staff ID" });
      }
      
      // Allow partial updates
      const validatedData = insertStaffSchema.partial().safeParse(req.body);
      
      if (!validatedData.success) {
        const error = fromZodError(validatedData.error);
        return res.status(400).json({ message: error.message });
      }
      
      const updatedStaff = await storage.updateStaff(id, validatedData.data);
      if (!updatedStaff) {
        return res.status(404).json({ message: "Staff member not found" });
      }
      
      res.json(updatedStaff);
    } catch (error) {
      res.status(500).json({ message: "Failed to update staff record" });
    }
  });
  
  app.delete("/api/staff/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid staff ID" });
      }
      
      const success = await storage.deleteStaff(id);
      if (!success) {
        return res.status(404).json({ message: "Staff member not found" });
      }
      
      res.status(204).end();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete staff record" });
    }
  });
  
  return httpServer;
}
