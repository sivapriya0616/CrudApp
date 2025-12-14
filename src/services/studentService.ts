import Student from "../models/student";
import StudentCounter from "../models/studentCounter";
import Course from "../models/course";
import mongoose from "mongoose";

export class StudentService {
  
  async addStudent(name: string, enrolledCourses?: string[]) {
    if (!name) {
      throw new Error("Name is required");
    }

    const counter = await StudentCounter.findOneAndUpdate(
      { id: "studentcounter" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    let validCourseIds: mongoose.Types.ObjectId[] = [];

    if (enrolledCourses && Array.isArray(enrolledCourses)) {
      const validCourses = await Course.find({ _id: { $in: enrolledCourses } });
      if (validCourses.length !== enrolledCourses.length) {
        throw new Error("Some course IDs are invalid");
      }
      validCourseIds = validCourses.map(c => c._id);
    }

    const student = new Student({
      studentId: `Stu${counter.seq}`,
      name,
      enrolledCourses: validCourseIds
    });

    await student.save();

    if (validCourseIds.length > 0) {
      await Course.updateMany(
        { _id: { $in: validCourseIds } },
        { $addToSet: { student_id: student._id } }
      );
    }

    return student;
  }

  async getAllStudents() {
    const students = await Student.find().populate("enrolledCourses").lean();
    if (!students || students.length === 0) {
      throw new Error("Student not found");
    }
    return students;
  }

  async getStudentDetailsByStudentId(studentId: string) {
    const student = await Student.findOne({ studentId }).populate("enrolledCourses").lean();
    if (!student) {
      throw new Error("Student not found");
    }
    return student;
  }

  async getAllStudentsByCourseId(courseId: string) {
    const course = await Course.findOne({ courseId });
    if (!course) {
      throw new Error("Course not found");
    }

    const students = await Student.find({ enrolledCourses: course._id }).lean();
    if (students.length === 0) {
      throw new Error("No students found for this course");
    }

    return students;
  }

  async updateStudent(studentId: string, updateData: any) {
    const student = await Student.findOneAndUpdate(
      { studentId },
      updateData,
      { new: true }
    );

    if (!student) {
      throw new Error("Student not found");
    }

    return student;
  }

  async deleteStudent(studentId: string) {
    const student = await Student.findOneAndDelete({ studentId });
    
    if (!student) {
      throw new Error("Student not found");
    }

    await Course.updateMany(
      { student_id: student._id },
      { $pull: { student_id: student._id } }
    );

    return { message: "Student deleted successfully" };
  }

  async assignCoursesToStudent(studentId: string, courses: string[]) {
    if (!studentId || !courses || !Array.isArray(courses)) {
      throw new Error("Student ID and courses array are required");
    }

    const validCourses = await Course.find({ _id: { $in: courses } });
    if (validCourses.length !== courses.length) {
      throw new Error("Some course IDs are invalid");
    }

    const student = await Student.findOneAndUpdate(
      { studentId },
      { $addToSet: { enrolledCourses: { $each: courses } } },
      { new: true }
    );

    if (!student) {
      throw new Error("Student not found");
    }

    await Course.updateMany(
      { _id: { $in: courses } },
      { $addToSet: { student_id: student._id } }
    );

    return { message: "Courses assigned to student", student };
  }
}

export default new StudentService();
