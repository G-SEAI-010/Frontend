import { useContext } from "react";
import { TodosContext } from "../context/TodosContext";

/**
 * ToDoItem-Komponente
 * * Diese Komponente demonstriert, wie die Dispatch-Funktion verwendet wird,
 * um den Erledigungsstatus eines To-Do-Eintrags umzuschalten (togglen).
 * * Sie empfängt ein To-Do-Objekt als Prop von ihrer Elternkomponente (ToDoList)
 * und verwendet die Dispatch-Funktion aus dem Kontext, um dieses To-Do zu aktualisieren.
 */
const ToDoItem = ({ todo }) => {
  // Extrahiere nur die Dispatch-Funktion aus dem Kontext
  // Wir benötigen hier nur Dispatch, da die To-Do-Daten als Prop übergeben werden
  const { dispatch } = useContext(TodosContext);

  return (
    <li className="flex items-center mb-2">
      <input
        type="checkbox"
        checked={todo.completed}
        // Wenn die Checkbox angeklickt wird, dispatche eine 'TOGGLE_TODO'-Aktion
        // Der Payload ist die ID des To-Dos, die der Reducer verwendet, um
        // den korrekten To-Do-Eintrag im State zu finden und umzuschalten
        onChange={() => dispatch({ type: "TOGGLE_TODO", payload: todo.id })}
        className="mr-2"
      />
      {/* Wende bedingtes Styling basierend auf dem Erledigungsstatus des To-Dos an */}
      <span className={todo.completed ? "line-through text-gray-400" : ""}>
        {todo.text}
      </span>
      <button
        type="button"
        onClick={() => dispatch({ type: "DELETE_TODO", payload: todo.id })}
        aria-label="Todo löschen"
        className="ml-2 text-red-500 hover:text-red-700 font-bold"
      >
        x
      </button>
    </li>
  );
};

export default ToDoItem;
