const API_BASE = 'http://localhost:8000'

export async function getMessage() {
  const res = await fetch(`${API_BASE}/api/message`)
  return res.json()
}

export async function postMessage(message) {
  const res = await fetch(`${API_BASE}/api/message`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ message })
  })
  return res.json()
}

export async function getTodos() {
  const res = await fetch(`${API_BASE}/api/todos`)
  return res.json()
}

export async function createTodo(title) {
  const res = await fetch(`${API_BASE}/api/todos`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ title, completed: false })
  })
  return res.json()
}

export async function updateTodo(todo) {
  const res = await fetch(`${API_BASE}/api/todos/${todo.id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(todo)
  })
  return res.json()
}

export async function deleteTodo(todoId) {
  const res = await fetch(`${API_BASE}/api/todos/${todoId}`, {
    method: 'DELETE'
  })
  return res.json()
}
