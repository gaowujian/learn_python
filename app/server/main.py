from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI(title="FastAPI Demo Server")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Message(BaseModel):
    message: str

class TodoItem(BaseModel):
    id: Optional[int] = None
    title: str
    completed: bool = False

todos = [
    TodoItem(id=1, title="Learn FastAPI", completed=False),
    TodoItem(id=2, title="Learn React", completed=True),
]

@app.get("/")
async def root():
    return {"message": "Hello from FastAPI!"}

@app.get("/api/message")
async def get_message():
    return {"message": "Hello from API!"}

@app.post("/api/message")
async def post_message(msg: Message):
    return {"message": f"Received: {msg.message}"}

@app.get("/api/todos")
async def get_todos():
    return {"todos": todos}

@app.post("/api/todos")
async def create_todo(todo: TodoItem):
    new_id = max([t.id for t in todos]) + 1 if todos else 1
    new_todo = TodoItem(id=new_id, title=todo.title, completed=todo.completed)
    todos.append(new_todo)
    return new_todo

@app.put("/api/todos/{todo_id}")
async def update_todo(todo_id: int, updated_todo: TodoItem):
    for i, todo in enumerate(todos):
        if todo.id == todo_id:
            todos[i] = TodoItem(id=todo_id, title=updated_todo.title, completed=updated_todo.completed)
            return todos[i]
    return None

@app.delete("/api/todos/{todo_id}")
async def delete_todo(todo_id: int):
    global todos
    todos = [t for t in todos if t.id != todo_id]
    return {"message": "Todo deleted"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
