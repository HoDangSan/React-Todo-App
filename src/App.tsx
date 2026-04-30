import { useState } from "react";
import "./App.css";

type Todo = {
  id: number;
  title: string;
  completed: boolean;
  isEditing: boolean;
};

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState("");

  function handleAddTodo() {
    if (text.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      title: text,
      completed: false,
      isEditing: false,
    };

    setTodos([...todos, newTodo]);
    setText("");
  }

  function handleToggleTodo(id: number) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  function handleDeleteTodo(id: number) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  return (
    <div className="app">
      <h1>Todo App</h1>

      <div className="todo-form">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Nhập việc cần làm..."
        />

        <button onClick={handleAddTodo}>Add</button>
      </div>

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id}>
            <div className="todo-item">
              {todo.isEditing ? (
                <input
                  value={todo.title}
                  onChange={(e) =>
                    setTodos(
                      todos.map((t) =>
                        t.id === todo.id
                          ? { ...t, title: e.target.value }
                          : t
                      )
                    )
                  }
                />
              ) : (
                <span
                  onClick={() => handleToggleTodo(todo.id)}
                  style={{
                    textDecoration: todo.completed ? "line-through" : "none",
                    cursor: "pointer",
                  }}
                >
                  {todo.title}
                </span>
              )}
            </div>

            <button
              onClick={() =>
                setTodos(
                  todos.map((t) =>
                    t.id === todo.id
                      ? { ...t, isEditing: !t.isEditing }
                      : t
                  )
                )
              }
            >
              {todo.isEditing ? "Save" : "Edit"}
            </button>

            <button
              className="delete-btn"
              onClick={() => handleDeleteTodo(todo.id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
