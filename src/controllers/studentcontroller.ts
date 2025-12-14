import { Response } from "express";
import studentService from "../services/studentService";

export const addStudent = async (req: any, res: Response) => {
  try {
    const { name, enrolledCourses } = req.body;
    const student = await studentService.addStudent(name, enrolledCourses);
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ message: (err as Error).message });
  }
};

export const getAllStudents = async (req: any, res: Response) => {
  try {
    const students = await studentService.getAllStudents();
    res.status(200).json(students);
  } catch (err) {
    res.status(404).json({ message: (err as Error).message });
  }
};

export const getStudentDetailsBystudentId = async (req: any, res: Response) => {
  try {
    const student = await studentService.getStudentDetailsByStudentId(req.params.studentId as string);
    res.status(200).json(student);
  } catch (err) {
    res.status(404).json({ message: (err as Error).message });
  }
};

export const getAllStudentsByCourseId = async (req: any, res: Response) => {
  try {
    const students = await studentService.getAllStudentsByCourseId(req.params.courseId as string);
    res.status(200).json(students);
  } catch (err) {
    res.status(404).json({ message: (err as Error).message });
  }
};

export const updateStudent = async (req: any, res: Response) => {
  try {
    const student = await studentService.updateStudent(req.params.studentId as string, req.body);
    res.status(200).json(student);
  } catch (err) {
    res.status(404).json({ message: (err as Error).message });
  }
};

export const deleteStudent = async (req: any, res: Response) => {
  try {
    const result = await studentService.deleteStudent(req.params.studentId as string);
    res.status(200).json(result);
  } catch (err) {
    res.status(404).json({ message: (err as Error).message });
  }
};

export const assignCoursesToStudent = async (req: any, res: Response) => {
  try {
    const { studentId, courses } = req.body;
    const result = await studentService.assignCoursesToStudent(studentId, courses);
    res.status(200).json(result);
  } catch (err) {
    res.status(400).json({ message: (err as Error).message });
  }
};



