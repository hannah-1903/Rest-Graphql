const express = require("express");
const cors = require("cors");
const { graphqlHTTP } = require("express-graphql");

const students = require("./data/students");
const { schema, root } = require("./graphql/schema");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = 3000;

// GET ALL STUDENTS
app.get("/api/students", (req, res) => {
  res.json(students);
});

// GET STUDENT BY ID
app.get("/api/students/:id", (req, res) => {
  const id = Number(req.params.id);

  const student = students.find(
    (student) => student.id === id
  );

  if (!student) {
    return res.status(404).json({
      message: "Student not found"
    });
  }

  res.json(student);
});

// POST STUDENT
app.post("/api/students", (req, res) => {
  const { name, age, course } = req.body;

  const newStudent = {
    id: students.length + 1,
    name,
    age,
    course
  };

  students.push(newStudent);

  res.status(201).json(newStudent);
});

// PUT STUDENT
app.put("/api/students/:id", (req, res) => {
  const id = Number(req.params.id);

  const student = students.find(
    (student) => student.id === id
  );

  if (!student) {
    return res.status(404).json({
      message: "Student not found"
    });
  }

  student.name = req.body.name ?? student.name;
  student.age = req.body.age ?? student.age;
  student.course = req.body.course ?? student.course;

  res.json(student);
});

// DELETE STUDENT
app.delete("/api/students/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = students.findIndex(
    (student) => student.id === id
  );

  if (index === -1) {
    return res.status(404).json({
      message: "Student not found"
    });
  }

  const deletedStudent = students.splice(index, 1);

  res.json({
    message: "Student deleted successfully",
    student: deletedStudent[0]
  });
});

app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true
  })
);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});