import { Response } from "express";
import courseService from "../services/courseService";

export const createCourse = async (req: any, res: Response) => {
  try {
    const { name, teacher_id } = req.body;
    const course = await courseService.createCourse(name, teacher_id);
    res.status(201).json(course);
  } catch (err) {
    res.status(400).json({ message: (err as Error).message });
  }
};

export const getAllCourses = async (req: any, res: Response) => {
  try {
    const courses = await courseService.getAllCourses();
    res.status(200).json(courses);
  } catch (err) {
    res.status(404).json({ message: (err as Error).message });
  }
};

export const getCourseByCourseId = async (req: any, res: Response) => {
  try {
    const course = await courseService.getCourseByCourseId(req.params.courseId as string);
    res.status(200).json(course);
  } catch (err) {
    res.status(404).json({ message: (err as Error).message });
  }
};

export const getAllCoursesByTeacherId = async (req: any, res: Response) => {
  try {
    const courses = await courseService.getAllCoursesByTeacherId(req.params.teacher_id as string);
    res.status(200).json(courses);
  } catch (err) {
    res.status(404).json({ message: (err as Error).message });
  }
};

export const getAllCoursesByStudentId = async (req: any, res: Response) => {
  try {
    const courses = await courseService.getAllCoursesByStudentId(req.params.student_id as string);
    res.status(200).json(courses);
  } catch (err) {
    res.status(404).json({ message: (err as Error).message });
  }
};

export const updateCourse = async (req: any, res: Response) => {
  try {
    const course = await courseService.updateCourse(req.params.courseId as string, req.body);
    res.status(200).json(course);
  } catch (err) {
    res.status(404).json({ message: (err as Error).message });
  }
};

export const deleteCourse = async (req: any, res: Response) => {
  try {
    const result = await courseService.deleteCourse(req.params.courseId as string);
    res.status(200).json(result);
  } catch (err) {
    res.status(404).json({ message: (err as Error).message });
  }
};
