import { pgTable, text, serial, integer, boolean, timestamp, date } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Faculty schema
export const faculty = pgTable("faculty", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  photo: text("photo"),
  phone: text("phone"),
  designation: text("designation").notNull(),
  department: text("department").notNull(),
  qualifications: text("qualifications").notNull(),
  joinDate: date("join_date"),
  employeeId: text("employee_id").notNull().unique(),
  classesTaught: text("classes_taught").notNull(),
  subjectsTaught: text("subjects_taught").notNull(),
  about: text("about")
});

export const insertFacultySchema = createInsertSchema(faculty).omit({
  id: true
});

export type InsertFaculty = z.infer<typeof insertFacultySchema>;
export type Faculty = typeof faculty.$inferSelect;

// Support Staff schema
export const staffMembers = pgTable("staff_members", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  photo: text("photo"),
  phone: text("phone"),
  role: text("role").notNull(), // Headmaster, Correspondent, Driver, Peon, etc.
  department: text("department"), // Administration, Transport, Maintenance, etc.
  joinDate: date("join_date"),
  employeeId: text("employee_id").notNull().unique(),
  qualifications: text("qualifications"),
  responsibilities: text("responsibilities"),
  about: text("about"),
  status: text("status").default("Active")
});

export const insertStaffSchema = createInsertSchema(staffMembers).omit({
  id: true
});

export type InsertStaff = z.infer<typeof insertStaffSchema>;
export type Staff = typeof staffMembers.$inferSelect;

// Student schema
export const students = pgTable("students", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  photo: text("photo"),
  grade: integer("grade").notNull(),
  section: text("section").notNull(),
  rollNumber: text("roll_number").notNull().unique(),
  dateOfBirth: date("date_of_birth"),
  gender: text("gender").notNull(),
  admissionDate: date("admission_date"),
  parentName: text("parent_name").notNull(),
  parentEmail: text("parent_email"),
  contactNumber: text("contact_number").notNull(),
  address: text("address"),
  status: text("status").notNull().default("active")
});

export const insertStudentSchema = createInsertSchema(students).omit({
  id: true
});

export type InsertStudent = z.infer<typeof insertStudentSchema>;
export type Student = typeof students.$inferSelect;
