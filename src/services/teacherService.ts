import Teacher from "../models/teacher";
import TeacherCounter from "../models/teacherCounter";
import Course from "../models/course";

export class TeacherService {
  
  async createTeacher(name: string, subject: string) {
    if (!name || !subject) {
      throw new Error("Name and subject are required");
    }

    const counter = await TeacherCounter.findOneAndUpdate(
      { id: "teachercounter" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );

    const teacher = await Teacher.create({
      teacherId: `Teach${counter.seq}`,
      name,
      subject,
      courses: []
    });

    return teacher;
  }

  async getAllTeachers() {
    const teachers = await Teacher.find().populate("courses").lean();
    if (!teachers || teachers.length === 0) {
      throw new Error("Teacher not found");
    }
    return teachers;
  }

  async getTeacherByTeacherId(teacherId: string) {
    const teacher = await Teacher.findOne({ teacherId }).populate("courses").lean();
    if (!teacher) {
      throw new Error("Teacher not found");
    }
    return teacher;
  }

  async getAllTeachersByCourse(courseId: string) {
    const course = await Course.findOne({ courseId }).lean();
    if (!course) {
      throw new Error("Course not found");
    }

    const courseID = course._id;
    const teachers = await Teacher.find({ courses: courseID }).lean();
    if (!teachers || teachers.length === 0) {
      throw new Error("Teacher not found");
    }

    return teachers;
  }

  async updateTeacher(teacherId: string, updateData: any) {
    const teacher = await Teacher.findOneAndUpdate(
      { teacherId },
      updateData,
      { new: true }
    );

    if (!teacher) {
      throw new Error("Teacher not found");
    }

    return teacher;
  }

  async deleteTeacher(teacherId: string) {
    const teacher = await Teacher.findOneAndDelete({ teacherId });
    
    if (!teacher) {
      throw new Error("Teacher not found");
    }

    await Course.updateMany(
      { teacher_id: teacher._id },
      { $unset: { teacher_id: "" } }
    );

    return { message: "Teacher is deleted" };
  }

  async assignCoursesToTeacher(teacherId: string, courses: string[]) {
    if (!teacherId || !courses || !Array.isArray(courses)) {
      throw new Error("Teacher ID and courses array are required");
    }

    const validCourses = await Course.find({ _id: { $in: courses } });
    if (validCourses.length !== courses.length) {
      throw new Error("Some course IDs are invalid");
    }

    const teacher = await Teacher.findOneAndUpdate(
      { teacherId },
      { $addToSet: { courses: { $each: courses } } },
      { new: true }
    );

    if (!teacher) {
      throw new Error("Teacher not found");
    }

    await Course.updateMany(
      { _id: { $in: courses } },
      { teacher_id: teacher._id }
    );

    return { message: "Courses assigned to teacher", teacher };
  }
}

export default new TeacherService();
