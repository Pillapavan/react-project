import { useState } from "react";
import "./style.css";

const Todo = () => {
  const [todo, setTodo] = useState([]);
  const [Input, setInput] = useState("");

  function generateId() {
    return Math.floor(Math.random() * 10000);
  }

  const AddTodo = () => {
    if (Input.trim()) {
      setTodo((todo) => [
        ...todo,
        {
          text: Input,
          id: generateId(),
        },
      ]);
      setInput("");
    }else{
      alert("Enter the Todo")
    }
  };

  const clear = (id) => {
    setTodo((todo) => todo.filter((t) => t.id !== id));
  };

  return (
    <div className="container">
      <input
        type="text"
        value={Input}
        placeholder="Enter the Todo"
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={AddTodo}>Add</button>
      <ul className="todos-list">
        {todo.map(({ text, id }) => (
          <li key={id} className="todo">
            {text}
            <button className="close" onClick={() => clear(id)}>
              x
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;
