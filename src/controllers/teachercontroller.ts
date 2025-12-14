import { Response } from "express";
import teacherService from "../services/teacherService";

export const createTeacher = async (req: any, res: Response) => {
  try {
    const { name, subject } = req.body;
    const teacher = await teacherService.createTeacher(name, subject);
    res.status(201).json(teacher);
  } catch (err) {
    res.status(400).json({ message: (err as Error).message });
  }
};


export const getAllTeachers = async (req: any, res: Response) => {
  try {
    const teachers = await teacherService.getAllTeachers();
    res.status(200).json(teachers);
  } catch (err) {
    res.status(404).json({ message: (err as Error).message });
  }
};





export const getTeacherByTeacherId = async (req: any, res: Response) => {
  try {
    const teacher = await teacherService.getTeacherByTeacherId(req.params.teacherId as string);
    res.status(200).json(teacher);
  } catch (err) {
    res.status(404).json({ message: (err as Error).message });
  }
};




export const getAllTeachersByCourse = async (req: any, res: Response) => {
  try {
    const teachers = await teacherService.getAllTeachersByCourse(req.params.courseId as string);
    res.status(200).json(teachers);
  } catch (err) {
    res.status(404).json({ message: (err as Error).message });
  }
};




export const updateTeacher = async (req: any, res: Response) => {
  try {
    const teacher = await teacherService.updateTeacher(req.params.teacherId as string, req.body);
    res.status(200).json(teacher);
  } catch (err) {
    res.status(404).json({ message: (err as Error).message });
  }
};




export const deleteTeacher = async (req: any, res: Response) => {
  try {
    const result = await teacherService.deleteTeacher(req.params.teacherId as string);
    res.status(200).json(result);
  } catch (err) {
    res.status(404).json({ message: (err as Error).message });
  }
};
export const assignCoursesToTeacher = async (req: any, res: Response) => {
  try {
    const { teacherId, courses } = req.body;
    const result = await teacherService.assignCoursesToTeacher(teacherId, courses);
    res.status(200).json(result);
  } catch (err) {
    res.status(400).json({ message: (err as Error).message });
  }
};