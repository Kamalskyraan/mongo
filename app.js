import express from "express";
import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
const app = express();
import Courses from "./models/course.js";
import Student from "./models/student.js";
import bcrypt from "bcrypt";
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));
app.use(express.json());

app.post("/register", async (req, res) => {
  try {
    const { name, mobile, password, age } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const student = await Student.create({
      name,
      mobile,
      password: hashedPassword,
      age,
    });
    res.json(student);
  } catch (err) {
    res.status(500).json(err.message);
  }
});

app.post("/course", async (req, res) => {
  try {
    const course = new Courses(req.body);

    const savedCourse = await course.save();
    res.status(201).json(savedCourse);
  } catch (err) {
    console.log(err);
    res.status(500).json(err);
  }
});

app.post("/get-course", async (req, res) => {
  try {
    const course = await Courses.findById(req.body.id);

    res.status(200).json(course);
  } catch (err) {
    res.status(500).json(err);
  }
});

app.post("/remove-course", async (req, res) => {
  try {
    await Courses.findByIdAndDelete(req.body.id);
    res.status(200).json({ message: "Course Deleted Successfully" });
  } catch (err) {
    res.status(500).json(err);
  }
});

const PORT = process.env.PORT || 5000;
app.get("/check", (req, res) => res.send("hii"));

app.listen(PORT, () => console.log(`server listening on ${PORT}`));
