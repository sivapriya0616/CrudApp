import { Router } from "express";
import {
  addStudent,
  getAllStudents,
  getStudentDetailsBystudentId,
  getAllStudentsByCourseId,
  updateStudent,
  deleteStudent,
  assignCoursesToStudent
} from "../controllers/studentcontroller";
import { authenticateToken, authorizeRole } from "../middleware/authMiddleware";

const router = Router();

/**
 * @swagger
 * /students:
 *   post:
 *     summary: Create a new student
 *     description: Add a new student to the database
 *     tags:
 *       - Students
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/StudentCreateRequest'
 *     responses:
 *       201:
 *         description: Student created successfully
 
 */
router.post("/", addStudent);

/**
 * @swagger
 * /students:
 *   get:
 *     summary: Get all students
 *     description: Retrieve a list of all students
 *     tags:
 *       - Students
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successfully retrieved all students
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Student'
 *       500:
 *         description: Server error
 */
router.get("/", authenticateToken, getAllStudents);

/**
 * @swagger
 * /students/{studentId}:
 *   get:
 *     summary: Get student by ID
 *     description: Retrieve a specific student's details using their ID
 *     tags:
 *       - Students
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: studentId
 *         required: true
 *         schema:
 *           type: string
 *         description: The student ID (e.g., Stu1, Stu2)
 *     responses:
 *       200:
 *         description: Student found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Student'
 *       404:
 *         description: Student not found
 */
router.get("/:studentId", authenticateToken, getStudentDetailsBystudentId);

/**
 * @swagger
 * /students/course/{courseId}:
 *   get:
 *     summary: Get all students in a course
 *     description: Retrieve all students enrolled in a specific course
 *     tags:
 *       - Students
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: courseId
 *         required: true
 *         schema:
 *           type: string
 *         description: The course ID (MongoDB ObjectId)
 *     responses:
 *       200:
 *         description: Students retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Student'
 *       404:
 *         description: Course not found
 */
router.get("/course/:courseId", authenticateToken, getAllStudentsByCourseId);

/**
 * @swagger
 * /students/{studentId}:
 *   put:
 *     summary: Update student
 *     description: Update a student's information
 *     tags:
 *       - Students
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: studentId
 *         required: true
 *         schema:
 *           type: string
 *         description: The student ID (e.g., Stu1, Stu2)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/StudentUpdateRequest'
 *     responses:
 *       200:
 *         description: Student updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Student'
 *       404:
 *         description: Student not found
 */
router.put("/:studentId", authenticateToken, authorizeRole("admin", "teacher"), updateStudent);

/**
 * @swagger
 * /students/{studentId}:
 *   delete:
 *     summary: Delete student
 *     description: Delete a student from the database
 *     tags:
 *       - Students
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: studentId
 *         required: true
 *         schema:
 *           type: string
 *         description: The student ID (e.g., Stu1, Stu2)
 *     responses:
 *       200:
 *         description: Student deleted successfully
 *       404:
 *         description: Student not found
 */
router.delete("/:studentId", authenticateToken, authorizeRole("admin", "teacher"), deleteStudent);

/**
 * @swagger
 * /students/assign-courses:
 *   post:
 *     summary: Assign courses to student
 *     description: Assign one or more courses to a student
 *     tags:
 *       - Students
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AssignCoursesRequest'
 *     responses:
 *       200:
 *         description: Courses assigned successfully
 *       400:
 *         description: Invalid input data
 *       404:
 *         description: Student or course not found
 */
router.post("/assign-courses", authenticateToken, authorizeRole( "student"), assignCoursesToStudent);

export default router;
