import { Router } from "express";
import { createCourse, getAllCourses, getCourseByCourseId, getAllCoursesByTeacherId, getAllCoursesByStudentId, updateCourse, deleteCourse } from "../controllers/coursecontroller";
import { authenticateToken, authorizeRole } from "../middleware/authMiddleware";

const router = Router();

/**
 * @swagger
 * /courses:
 *   post:
 *     summary: Create a new course
 *     description: Add a new course to the database
 *     tags:
 *       - Courses
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Course'
 *     responses:
 *       201:
 *         description: Course created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Course'
 *       400:
 *         description: Invalid input data
 */
router.post("/", authenticateToken, authorizeRole("admin", "teacher"), createCourse);

/**
 * @swagger
 * /courses:
 *   get:
 *     summary: Get all courses
 *     description: Retrieve a list of all courses
 *     tags:
 *       - Courses
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Successfully retrieved all courses
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Course'
 *       500:
 *         description: Server error
 */
router.get("/", authenticateToken, getAllCourses);

/**
 * @swagger
 * /courses/{courseId}:
 *   get:
 *     summary: Get course by ID
 *     description: Retrieve a specific course's details using its ID
 *     tags:
 *       - Courses
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: courseId
 *         required: true
 *         schema:
 *           type: string
 *         description: The course ID
 *     responses:
 *       200:
 *         description: Course found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Course'
 *       404:
 *         description: Course not found
 */
router.get("/:courseId", authenticateToken, getCourseByCourseId);

/**
 * @swagger
 * /courses/teacher/{teacher_id}:
 *   get:
 *     summary: Get all courses by teacher
 *     description: Retrieve all courses taught by a specific teacher
 *     tags:
 *       - Courses
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: teacher_id
 *         required: true
 *         schema:
 *           type: string
 *         description: The teacher ID (MongoDB ObjectId)
 *     responses:
 *       200:
 *         description: Courses retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Course'
 *       404:
 *         description: Teacher not found
 */
router.get("/teacher/:teacher_id", authenticateToken, getAllCoursesByTeacherId);

/**
 * @swagger
 * /courses/student/{student_id}:
 *   get:
 *     summary: Get all courses by student
 *     description: Retrieve all courses enrolled by a specific student
 *     tags:
 *       - Courses
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: student_id
 *         required: true
 *         schema:
 *           type: string
 *         description: The student ID (MongoDB ObjectId)
 *     responses:
 *       200:
 *         description: Courses retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Course'
 *       404:
 *         description: Student not found
 */
router.get("/student/:student_id", authenticateToken, getAllCoursesByStudentId);

/**
 * @swagger
 * /courses/{courseId}:
 *   put:
 *     summary: Update course
 *     description: Update a course's information
 *     tags:
 *       - Courses
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: courseId
 *         required: true
 *         schema:
 *           type: string
 *         description: The course ID (e.g., Cour1, Cour2)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CourseUpdateRequest'
 *     responses:
 *       200:
 *         description: Course updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Course'
 *       404:
 *         description: Course not found
 */
router.put("/:courseId", authenticateToken, authorizeRole("admin", "teacher"), updateCourse);

/**
 * @swagger
 * /courses/{courseId}:
 *   delete:
 *     summary: Delete course
 *     description: Delete a course from the database
 *     tags:
 *       - Courses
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
 *         description: Course deleted successfully
 *       404:
 *         description: Course not found
 */
router.delete("/:courseId", authenticateToken, authorizeRole("admin", "teacher"), deleteCourse);

export default router;
