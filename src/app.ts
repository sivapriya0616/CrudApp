import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./swaggerConfig";
import authRoutes from "./routes/authRoutes";
import teacherRoutes from "./routes/teacherRoutes";
import courseRoutes from "./routes/courseRoutes";
import studentRoutes from "./routes/studentRoutes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use("/auth", authRoutes);

app.use("/teachers", teacherRoutes);
app.use("/courses", courseRoutes);
app.use("/students", studentRoutes);

app.get("/", (req, res) => {
  res.json({ 
    message: "CRUD API is running",
    docs: "Visit http://localhost:3000/api-docs for API documentation"
  });
});

export default app;

