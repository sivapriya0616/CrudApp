

import request from "supertest";
import app from "../src/app";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { expect } from "chai";

dotenv.config({ path: ".env.test" });
before(async () => {
  await mongoose.connect(process.env.MONGO_URI_TEST!);
});

after(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

describe("Teacher API", () => {
  let teacherId_1: string;

  it("create a teacher", async () => {
    const res = await request(app)
      .post("/teachers")
      .send({ name: "priya" , subject:"physics"});
    expect(res.status).to.equal(201);
    expect(res.body.name).to.equal("priya");
    expect(res.body.subject).to.equal("physics");
    expect(res.body).to.have.property("teacherId");
    teacherId_1=res.body.teacherId;


  });
  let teacherId_2: string;

  it("create a teacher", async () => {
    const res = await request(app)
      .post("/teachers")
      .send({ name: "thusy" , subject:"physics"});
    expect(res.status).to.equal(201);
    expect(res.body.name).to.equal("thusy");
    expect(res.body.subject).to.equal("physics");
    expect(res.body).to.have.property("teacherId");
    teacherId_2=res.body.teacherId;


  });
  
    
   it("create a teacher", async () => {
    const res = await request(app)
      .post("/teachers")
      // .send({ name: 5 });
    expect(res.status).to.equal(400);
    expect(res.body.name).to.equal("priya");
  });

  

  it("get a teacher using teacher id ", async () => {
    const res = await request(app).get(`/teachers/${teacherId_1}`);
    expect(res.status).to.equal(200);
    expect(res.body.name).to.equal("priya");
  });

  it("should return all teachers", async () => {
    const res = await request(app).get("/teachers");

    expect(res.status).to.equal(200);
    expect(res.body).to.be.an("array");
  });

it("should get teachers by subject", async () => {
    const res = await request(app).get("/teachers/subject/physics");

    expect(res.status).to.equal(200);
    expect(res.body).to.be.an("array");
    expect(res.body[0].subject).to.equal("physics");
    expect(res.body[1].subject).to.equal("physics");

  });


   it("should update teacher", async () => {
    const res = await request(app)
      .put(`/teachers/${teacherId_1}`)
      .send({ name: "Updated" });

    expect(res.status).to.equal(200);
    expect(res.body.name).to.equal("Updated");
  });

  it("should delete teacher", async () => {
    const res = await request(app).delete(`/teachers/${teacherId_1}`);

    expect(res.status).to.equal(200);
    expect(res.body.message).to.equal("Teacher deleted");
  });
});


