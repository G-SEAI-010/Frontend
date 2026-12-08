import { useContext } from "react";
import { TodosContext } from "../context/TodosContext";

const ToDoItem = ({ todo }) => {
  const { toggleTodo, deleteTodo } = useContext(TodosContext);

  return (
    <li className="flex items-center mb-2">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => toggleTodo(todo.id)}
        className="mr-2"
      />
      <span className={todo.completed ? "line-through text-gray-400" : ""}>
        {todo.text}
      </span>
      <button
        type="button"
        onClick={() => deleteTodo(todo.id)}
        aria-label="Todo löschen"
        className="ml-2 text-red-500 hover:text-red-700 font-bold"
      >
        x
      </button>
    </li>
  );
};

export default ToDoItem;
