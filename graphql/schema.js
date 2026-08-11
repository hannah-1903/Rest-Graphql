const { buildSchema } = require("graphql");
const students = require("../data/students");

const schema = buildSchema(`
  type Student {
    id: Int!
    name: String!
    age: Int!
    course: String!
  }

  type Query {
    students: [Student!]!
    student(id: Int!): Student
  }
`);

const root = {
  students: () => students,
  student: ({ id }) => students.find((student) => student.id === id)
};

module.exports = { schema, root };