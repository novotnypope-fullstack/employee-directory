const express = require('express')
const app = express()
const PORT = process.env.PORT || 3000

// placeholder data
const employees = [
  { id: 1, name: "Alice Johnson", department: "Engineering" },
  { id: 2, name: "Bob Smith", department: "Marketing" },
  { id: 3, name: "Carol Williams", department: "HR" },
  { id: 4, name: "David Brown", department: "Sales" }
]

app.get('/', (req, res) => {
  res.send("Hello employees!")
})

app.get('/employees', (req, res) => {
  res.json(employees)
})

app.get('/employees/random', (req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length)
  console.log('sending random employee') // debug
  res.json(employees[randomIndex])
})

app.get('/employees/:id', (req, res) => {
  const id = parseInt(req.params.id)
  const employee = employees.find(e => e.id === id)
  
  if (employee) {
    res.json(employee)
  } else {
    res.status(404).send(`No employee with id ${id}`)
  }
})

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`)
})

module.exports = app
