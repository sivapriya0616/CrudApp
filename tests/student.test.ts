import request from "supertest";
import app from "../src/app";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { expect } from "chai";
import Course from "../src/models/course";

dotenv.config({ path: ".env.test" });

before(async () => {
  await mongoose.connect(process.env.MONGO_URI_TEST!);
});

after(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

describe("student API", () => {
  let courseId: string;
    let courseId1: string;

  let studentId1: string;
  let studentId2: string;

  before(async () => {
    const course = await Course.create({ courseId: "Cour1", name: "Physics", teacher_id: new mongoose.Types.ObjectId()});
    courseId=course.courseId;
    courseId1 = course._id.toString();
  });

  it("should create a student", async () => {
    const res = await request(app)
      .post("/students")
      .send({ name: "Priya", age: 21, enrolledCourses: [courseId1] });

    expect(res.status).to.equal(201);
    expect(res.body.name).to.equal("Priya");

    studentId1 = res.body.studentId;
  });

  it(" create another student", async () => {
    const res = await request(app)
      .post("/students")
      .send({ name: "Thusy", age: 22, enrolledCourses: [courseId1] });

    expect(res.status).to.equal(201);
    expect(res.body.name).to.equal("Thusy");
    studentId2 = res.body.studentId;
  });

  it(" get all students", async () => {
    const res = await request(app).get("/students");
    expect(res.status).to.equal(200);
    expect(res.body).to.be.an("array");
  });

  it(" get student by studentId", async () => {
    const res = await request(app).get(`/students/student/${studentId1}`);
    expect(res.status).to.equal(200);
    expect(res.body.name).to.equal("Priya");
  });

  it(" get students by courseId", async () => {
    const res = await request(app).get(`/students/${courseId}`);
    expect(res.status).to.equal(200);
    expect(res.body).to.be.an("array");
    
  });

  it(" update student", async () => {
    const res = await request(app)
      .put(`/students/${studentId1}`)
      .send({ name: "Priya Updated" });

    expect(res.status).to.equal(200);
    expect(res.body.name).to.equal("Priya Updated");
  });

  it(" delete student", async () => {
    const res = await request(app).delete(`/students/${studentId1}`);
    expect(res.status).to.equal(200);
    expect(res.body.message).to.equal("Student deleted");
  });
});
