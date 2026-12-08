import { useContext } from "react";
import { TodosContext } from "../context/TodosContext";
import ToDoItem from "./ToDoItem";

/**
 * ToDoList-Komponente
 * * Diese Komponente demonstriert, wie State aus dem Reducer-Kontext gelesen wird,
 * um To-Do-Einträge anzuzeigen und zu filtern.
 * * Sie zeigt, wie man:
 * 1. Auf das 'todos'-Array im State zugreift
 * 2. Auf den aktuellen Filter im State zugreift
 * 3. Filterlogik basierend auf dem aktuellen Filter anwendet
 */
const ToDoList = () => {
  // Extrahiere nur den State aus dem Kontext
  // Wir benötigen Dispatch hier nicht, da wir nur lesen, nicht aktualisieren
  const { state } = useContext(TodosContext);

  // Filtere To-Dos basierend auf dem aktuellen Filterwert im State
  // Dies demonstriert, wie man mehrere Teile des States zusammen verwendet
  const filteredTodos = state.todos.filter((todo) => {
    // Wende unterschiedliche Filterlogik basierend auf dem aktuellen Filterwert an
    if (state.filter === "all") return true;
    if (state.filter === "completed" && todo.completed) return true;
    if (state.filter === "active" && !todo.completed) return true;
    return false;
  });

  return (
    <ul>
      {/* Iteriere durch die gefilterten To-Dos und rendere ein ToDoItem für jedes */}
      {/* Übergib jedes To-Do als Prop an die ToDoItem-Komponente */}
      {filteredTodos.map((todo) => (
        <ToDoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
};

export default ToDoList;
