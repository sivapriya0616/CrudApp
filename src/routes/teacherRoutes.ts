import { Router } from "express";
import {
  createTeacher,
  getAllTeachers,
  getTeacherByTeacherId,
  getAllTeachersByCourse,
  updateTeacher,
  assignCoursesToTeacher,
  deleteTeacher
} from "../controllers/teachercontroller";
import { authenticateToken, authorizeRole } from "../middleware/authMiddleware";

const router = Router();

/**
 * @swagger
 * /teachers:
 *   post:
 *     summary: Create a new teacher
 *     description: Add a new teacher to the database
 *     tags:
 *       - Teachers
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TeacherCreateRequest'
 *     responses:
 *       201:
 *         description: Teacher created successfully
 
 */
router.post("/", authenticateToken, authorizeRole("admin"), createTeacher);

/**
 * @swagger
 * /teachers:
 *   get:
 *     summary: Get all teachers
 *     description: Retrieve a list of all teachers
 *     tags:
 *       - Teachers
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successfully retrieved all teachers
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Teacher'
 *       500:
 *         description: Server error
 */
router.get("/", authenticateToken, getAllTeachers);

/**
 * @swagger
 * /teachers/{teacherId}:
 *   get:
 *     summary: Get teacher by ID
 *     description: Retrieve a specific teacher's details using their ID
 *     tags:
 *       - Teachers
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: teacherId
 *         required: true
 *         schema:
 *           type: string
 *         description: The teacher ID (e.g., Teach1, Teach2)
 *     responses:
 *       200:
 *         description: Teacher found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Teacher'
 *       404:
 *         description: Teacher not found
 */
router.get("/:teacherId", authenticateToken, getTeacherByTeacherId);

/**
 * @swagger
 * /teachers/course/{courseId}:
 *   get:
 *     summary: Get all teachers for a course
 *     description: Retrieve all teachers assigned to a specific course
 *     tags:
 *       - Teachers
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: courseId
 *         required: true
 *         schema:
 *           type: string
 *         description: The course ID (e.g., Cour1, Cour2)
 *     responses:
 *       200:
 *         description: Teachers retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Teacher'
 *       404:
 *         description: Course not found
 */
router.get("/course/:courseId", authenticateToken, getAllTeachersByCourse);

/**
 * @swagger
 * /teachers/{teacherId}:
 *   put:
 *     summary: Update teacher
 *     description: Update a teacher's information
 *     tags:
 *       - Teachers
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: teacherId
 *         required: true
 *         schema:
 *           type: string
 *         description: The teacher ID (e.g., Teach1, Teach2)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TeacherUpdateRequest'
 *     responses:
 *       200:
 *         description: Teacher updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Teacher'
 *       404:
 *         description: Teacher not found
 */
router.put("/:teacherId", authenticateToken, authorizeRole("admin"), updateTeacher);

/**
 * @swagger
 * /teachers/{teacherId}:
 *   delete:
 *     summary: Delete teacher
 *     description: Delete a teacher from the database
 *     tags:
 *       - Teachers
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: teacherId
 *         required: true
 *         schema:
 *           type: string
 *         description: The teacher ID (e.g., Teach1, Teach2)
 *     responses:
 *       200:
 *         description: Teacher deleted successfully
 *       404:
 *         description: Teacher not found
 */
router.delete("/:teacherId", authenticateToken, authorizeRole("admin"), deleteTeacher);

/**
 * @swagger
 * /teachers/assign-courses:
 *   post:
 *     summary: Assign courses to teacher
 *     description: Assign one or more courses to a teacher
 *     tags:
 *       - Teachers
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AssignCoursesTeacherRequest'
 *     responses:
 *       200:
 *         description: Courses assigned successfully
 *       400:
 *         description: Invalid input data
 *       404:
 *         description: Teacher or course not found
 */
router.post("/assign-courses", authenticateToken, authorizeRole("admin"), assignCoursesToTeacher);

export default router;
