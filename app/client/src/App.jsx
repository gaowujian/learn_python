import { useState, useEffect } from 'react'
import { getMessage, postMessage, getTodos, createTodo, updateTodo, deleteTodo } from './api.js'

function TodoItem({ todo, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editTitle, setEditTitle] = useState(todo.title)

  const handleToggle = () => {
    onUpdate({ ...todo, completed: !todo.completed })
  }

  const handleSave = () => {
    onUpdate({ ...todo, title: editTitle })
    setIsEditing(false)
  }

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={handleToggle}
      />
      {isEditing ? (
        <>
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          />
          <button onClick={handleSave} style={{ backgroundColor: '#2196F3' }}>
            保存
          </button>
        </>
      ) : (
        <>
          <span onClick={() => setIsEditing(true)}>{todo.title}</span>
          <button onClick={() => setIsEditing(true)} style={{ backgroundColor: '#2196F3' }}>
            编辑
          </button>
        </>
      )}
      <button onClick={() => onDelete(todo.id)}>删除</button>
    </div>
  )
}

function App() {
  const [message, setMessage] = useState('')
  const [messageResponse, setMessageResponse] = useState(null)
  const [todos, setTodos] = useState([])
  const [newTodoTitle, setNewTodoTitle] = useState('')

  useEffect(() => {
    loadTodos()
  }, [])

  const loadTodos = async () => {
    const data = await getTodos()
    setTodos(data.todos)
  }

  const handleGetMessage = async () => {
    const data = await getMessage()
    setMessageResponse(data)
  }

  const handlePostMessage = async () => {
    if (!message) return
    const data = await postMessage(message)
    setMessageResponse(data)
    setMessage('')
  }

  const handleCreateTodo = async () => {
    if (!newTodoTitle) return
    const newTodo = await createTodo(newTodoTitle)
    setTodos([...todos, newTodo])
    setNewTodoTitle('')
  }

  const handleUpdateTodo = async (updatedTodo) => {
    const result = await updateTodo(updatedTodo)
    setTodos(todos.map(t => t.id === updatedTodo.id ? result : t))
  }

  const handleDeleteTodo = async (todoId) => {
    await deleteTodo(todoId)
    setTodos(todos.filter(t => t.id !== todoId))
  }

  return (
    <div className="container">
      <h1>React + FastAPI 联调演示</h1>

      <div className="api-section">
        <h2>消息 API</h2>
        <button onClick={handleGetMessage}>获取消息</button>
        <div>
          <input
            type="text"
            placeholder="输入消息..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <button onClick={handlePostMessage}>发送消息</button>
        </div>
        {messageResponse && (
          <div className="response">
            响应: {JSON.stringify(messageResponse, null, 2)}
          </div>
        )}
      </div>

      <div className="api-section">
        <h2>待办事项管理</h2>
        <div className="add-todo">
          <input
            type="text"
            placeholder="添加新的待办事项..."
            value={newTodoTitle}
            onChange={(e) => setNewTodoTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleCreateTodo()}
          />
          <button onClick={handleCreateTodo}>添加</button>
        </div>
        {todos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onUpdate={handleUpdateTodo}
            onDelete={handleDeleteTodo}
          />
        ))}
      </div>
    </div>
  )
}

export default App
