import express from 'express'
import crypto from 'node:crypto'
import { z } from 'zod'

const app = express()
app.use(express.json())

const tasks = []

const taskSchema = z.object({
  task: z.string().min(1, { message: 'task es requerido' }),
  status: z.boolean().optional()
})

app.get('/tareas', (req, res) => {
  res.status(200).json({ tasks })
})

app.get('/tareas/:id', (req, res) => {
  const { id } = req.params
  const task = tasks.find((task) => {
    return task.id === id
  })
  if (!task) {
    res.status(404).json({ message: 'Task Not Found' })
  }
  res.status(200).json({ data: task })
})

app.put('/tareas/:id', (req, res) => {
  try {
    const { id } = req.params
    const data = taskSchema.partial().safeParse(req.body)
    const taskIndex = tasks.findIndex((task) => {
      return task.id === id
    })
    if (taskIndex === -1) {
      res.status(404).json({ message: 'Task Not Found' })
    }

    const updateTask = {
      ...tasks[taskIndex],
      ...data
    }

    tasks[taskIndex] = updateTask

    res.status(200).json({ task: updateTask })
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor' })
  }
})

app.delete('/tareas/:id', (req, res) => {
  const { id } = req.params
  const taskIndex = tasks.findIndex((task) => {
    return task.id === id
  })

  if (taskIndex === -1) {
    res.status(404).json({ message: 'Task Not Fount' })
  }

  tasks.splice(taskIndex, 1)
  res.status(200).json({ message: 'Task Delete' })
})

app.post('/tareas', (req, res) => {
  try {
    const data = taskSchema.parse(req.body)
    const newTask = {
      id: crypto.randomUUID(),
      ...data
    }
    tasks.push(newTask)
    console.log(tasks)
    res.status(201).json({ data: newTask })
  } catch (error) {
    res.status(400).json({ message: 'Datos inválidos', errors: error.errors })
  }
})

app.listen(3000)
