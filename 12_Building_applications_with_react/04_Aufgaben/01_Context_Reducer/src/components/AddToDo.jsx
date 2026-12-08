import { useState, useContext } from "react";
import { TodosContext } from "../context/TodosContext";

/**
 * AddToDo-Komponente
 * * Diese Komponente demonstriert, wie die Dispatch-Funktion aus unserem Reducer-Kontext
 * verwendet wird, um neue To-Do-Einträge zum State hinzuzufügen.
 */
const AddToDo = () => {
  // Extrahiere nur die Dispatch-Funktion aus dem Kontext
  // Wir benötigen den State hier nicht, da wir nur aktualisieren und nicht lesen
  const { dispatch } = useContext(TodosContext);

  // Lokaler State für das Eingabefeld
  const [newTodo, setNewTodo] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newTodo) return;

    // Sende eine Aktion (Action) an den Reducer
    // Die Aktion enthält:
    // 1. Einen 'type', der dem Reducer mitteilt, welche Operation ausgeführt werden soll ('ADD_TODO')
    // 2. Einen 'payload', der die benötigten Daten enthält (den To-Do-Text)
    dispatch({ type: "ADD_TODO", payload: newTodo });

    // Setze das Eingabefeld nach dem Hinzufügen zurück
    setNewTodo("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 flex">
      <input
        type="text"
        name="todo"
        value={newTodo}
        onChange={(e) => setNewTodo(e.target.value)}
        placeholder="Add a new to-do"
        className="flex-1 border rounded px-2 py-1 mr-2"
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Add
      </button>
    </form>
  );
};

export default AddToDo;
