import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "CRUD API Documentation",
      version: "1.0.0",
      description: "API documentation for Student, Teacher, and Course management system",
      
    },
    servers: [
      {
        url: `http://localhost:3000`,
        description: "Development server",
      },
    
    ],
    components: {
      schemas: {
        Student: {
          type: "object",
          required: ["name"],
          properties: {
            _id: {
              type: "string",
              description: "Student MongoDB ID (auto-generated)",
            },
            studentId: {
              type: "string",
              description: "Auto-generated student ID (Stu1, Stu2, etc.)",
            },
            name: {
              type: "string",
              description: "Student name (required)",
            },
            enrolledCourses: {
              type: "array",
              description: "Array of enrolled course MongoDB IDs",
              items: {
                type: "string",
              },
            },
          },
        },
        Teacher: {
          type: "object",
          required: ["name", "subject"],
          properties: {
            _id: {
              type: "string",
              description: "Teacher MongoDB ID (auto-generated)",
            },
            teacherId: {
              type: "string",
              description: "Auto-generated teacher ID (Teach1, Teach2, etc.)",
            },
            name: {
              type: "string",
              description: "Teacher name (required)",
            },
            subject: {
              type: "string",
              description: "Subject taught by teacher (required)",
            },
            courses: {
              type: "array",
              description: "Array of course MongoDB IDs taught by teacher",
              items: {
                type: "string",
              },
            },
          },
        },
        Course: {
          type: "object",
          required: ["name", "teacher_id"],
          properties: {
            _id: {
              type: "string",
              description: "Course MongoDB ID (auto-generated)",
            },
            courseId: {
              type: "string",
              description: "Auto-generated course ID (Cour1, Cour2, etc.) - DO NOT PASS in request",
            },
            name: {
              type: "string",
              description: "Course name (required)",
            },
            teacher_id: {
              type: "string",
              description: "Teacher MongoDB ID (required) - Use _id from created teacher",
            },
            student_id: {
              type: "array",
              description: "Array of student MongoDB IDs enrolled in course (auto-populated)",
              items: {
                type: "string",
              },
            },
          },
        },
        User: {
          type: "object",
          required: ["username", "email", "password"],
          properties: {
           
            username: {
              type: "string",
              description: "User username (required, unique)",
            },
            email: {
              type: "string",
              description: "User email (required, unique)",
            },
            password: {
              type: "string",
              description: "User password (required, hashed in database)",
            },
            role: {
              type: "string",
              enum: ["admin", "teacher", "student"],
              description: "User role (default: student)",
            },
          },
        },
        AuthResponse: {
          type: "object",
          properties: {
            message: {
              type: "string",
              description: "Response message",
            },
            token: {
              type: "string",
              description: "JWT authentication token",
            },
            user: {
              type: "object",
              properties: {
                id: {
                  type: "string",
                  description: "User ID",
                },
                username: {
                  type: "string",
                },
                email: {
                  type: "string",
                },
                role: {
                  type: "string",
                  enum: ["admin", "teacher", "student"],
                },
              },
            },
          },
        },
        LoginRequest: {
          type: "object",
          required: ["email", "password"],
          properties: {
            email: {
              type: "string",
              description: "User email",
            },
            password: {
              type: "string",
              description: "User password",
            },
          },
        },
        CourseUpdateRequest: {
          type: "object",
          properties: {
            name: {
              type: "string",
              description: "Course name",
            },
            teacher_id: {
              type: "string",
              description: "Teacher MongoDB ID",
            },
          },
        },
        StudentCreateRequest: {
          type: "object",
          required: ["name"],
          properties: {
            name: {
              type: "string",
              description: "Student name",
            },
            enrolledCourses: {
              type: "array",
              description: "Array of course MongoDB IDs",
              items: {
                type: "string",
              },
            },
          },
        },
        StudentUpdateRequest: {
          type: "object",
          properties: {
            name: {
              type: "string",
              description: "Student name",
            },
            enrolledCourses: {
              type: "array",
              description: "Array of course MongoDB IDs",
              items: {
                type: "string",
              },
            },
          },
        },
        TeacherCreateRequest: {
          type: "object",
          required: ["name", "subject"],
          properties: {
            name: {
              type: "string",
              description: "Teacher name",
            },
            subject: {
              type: "string",
              description: "Subject taught",
            },
          },
        },
        TeacherUpdateRequest: {
          type: "object",
          properties: {
            name: {
              type: "string",
              description: "Teacher name",
            },
            subject: {
              type: "string",
              description: "Subject taught",
            },
          },
        },
        AssignCoursesRequest: {
          type: "object",
          required: ["studentId", "courses"],
          properties: {
            studentId: {
              type: "string",
              description: "Student ID",
            },
            courses: {
              type: "array",
              description: "Array of course MongoDB IDs",
              items: {
                type: "string",
              },
            },
          },
        },
        AssignCoursesTeacherRequest: {
          type: "object",
          required: ["teacherId", "courses"],
          properties: {
            teacherId: {
              type: "string",
              description: "Teacher ID",
            },
            courses: {
              type: "array",
              description: "Array of course MongoDB IDs",
              items: {
                type: "string",
              },
            },
          },
        },
        Error: {
          type: "object",
          properties: {
            message: {
              type: "string",
              description: "Error message",
            },
            status: {
              type: "integer",
              description: "HTTP status code",
            },
          },
        },
      },
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "JWT Authentication token",
        },
      },
    },
    security: [{bearerAuth:[]}],
  },
  apis: ["./src/routes/*.ts"],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
