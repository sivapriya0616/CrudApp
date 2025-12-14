import Course from "../models/course";
import Teacher from "../models/teacher";
import CourseCounter from "../models/courseCounter";

export class CourseService {
  
  async createCourse(name: string, teacher_id: string) {
    if (!name || !teacher_id) {
      throw new Error("Course name and teacher_id are required");
    }

    const teacher = await Teacher.findById(teacher_id);
    if (!teacher) {
      throw new Error("Teacher not found");
    }

    const counter = await CourseCounter.findOneAndUpdate(
      { id: "coursecounter" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    const course = await Course.create({
      courseId: `Cour${counter.seq}`,
      name,
      teacher_id,
      student_id: []
    });

    teacher.courses.push(course._id);
    await teacher.save();

    return course;
  }

  async getAllCourses() {
    const courses = await Course.find()
      .populate("teacher_id")
      .populate("student_id")
      .lean();

    if (!courses || courses.length === 0) {
      throw new Error("Courses not found");
    }

    return courses;
  }

  async getCourseByCourseId(courseId: string) {
    const course = await Course.findOne({ courseId })
      .populate("teacher_id")
      .populate("student_id");

    if (!course) {
      throw new Error("Course not found");
    }

    return course;
  }

  async getAllCoursesByTeacherId(teacher_id: string) {
    const courses = await Course.find({ teacher_id })
      .populate("student_id");

    if (!courses || courses.length === 0) {
      throw new Error("No courses found for this teacher");
    }

    return courses;
  }

  async getAllCoursesByStudentId(student_id: string) {
    const courses = await Course.find({ student_id })
      .populate("teacher_id");

    if (!courses || courses.length === 0) {
      throw new Error("No courses found for this student");
    }

    return courses;
  }

  async updateCourse(courseId: string, updateData: any) {
    const course = await Course.findOneAndUpdate(
      { courseId },
      updateData,
      { new: true }
    );

    if (!course) {
      throw new Error("Course not found");
    }

    return course;
  }

  async deleteCourse(courseId: string) {
    const course = await Course.findOneAndDelete({ courseId });
    
    if (!course) {
      throw new Error("Course not found");
    }

    return { message: "Course deleted successfully" };
  }
}

export default new CourseService();
