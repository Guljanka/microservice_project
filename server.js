const express = require('express')

const app = express()

app.get('/', (req, res) => {
  res.send('Student Service Running')
})

app.get('/api/students', (req, res) => {
  res.json([
    {
      id: 1,
      name: "Emma"
    },
    {
      id: 2,
      name: "John"
    }
  ])
})

app.listen(3000, '0.0.0.0', () => {
  console.log('Student service running')
})

async function loadCourses() {

  try {

    const response = await fetch('/api/courses')

    const courses = await response.json()

    console.log('Courses:', courses)

  } catch (error) {

    console.error('Course Error:', error)
  }
}

async function loadStudents() {

  try {

    const response = await fetch('/api/students')

    const students = await response.json()

    console.log('Students:', students)

  } catch (error) {

    console.error('Student Error:', error)
  }
}

loadCourses()
loadStudents()
