import { useState, useEffect } from "react";
import { TodosContext } from "./TodosContext";

const TodosProvider = ({ children }) => {
  // Todos aus dem localStorage initialisieren oder ein leeres Array verwenden, falls nichts gespeichert ist
  const [todos, setTodos] = useState(() => {
    const storedTodos = JSON.parse(localStorage.getItem("todos")) || [];
    return storedTodos;
  });
  const [filter, setFilter] = useState("all");

  // localStorage aktualisieren, sobald sich die Todos ändern
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // Funktionen zum Ändern des States
  const addTodo = (text) => {
    setTodos((prevTodos) => [
      { id: Date.now(), text, completed: false },
      ...prevTodos,
    ]);
  };

  const toggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  // Todo anhand seiner ID aus dem Array entfernen
  const deleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  // Context-Wert mit State und Funktionen
  const contextValue = {
    todos,
    filter,
    addTodo,
    toggleTodo,
    deleteTodo,
    setFilter,
  };

  return (
    <TodosContext.Provider value={contextValue}>
      {children}
    </TodosContext.Provider>
  );
};

export default TodosProvider;
