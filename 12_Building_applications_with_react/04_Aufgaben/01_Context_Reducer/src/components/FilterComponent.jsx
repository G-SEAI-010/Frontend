import { useContext } from "react";
import { TodosContext } from "../context/TodosContext";

/**
 * FilterComponent
 * * Diese Komponente demonstriert, wie man:
 * 1. State aus dem Kontext liest (state.filter)
 * 2. Aktionen (Actions) dispatcht, um den Filter zu aktualisieren
 * * Sie zeigt beide Seiten des Reducer-Patterns: das Lesen und das Aktualisieren des States.
 */
const FilterComponent = () => {
  // Extrahiere sowohl State als auch Dispatch aus dem Kontext
  // Wir benötigen den State, um den aktiven Filter-Button hervorzuheben
  // Wir benötigen Dispatch, um den Filter zu ändern, wenn ein Button geklickt wird
  const { dispatch, state } = useContext(TodosContext);

  return (
    <div className="mb-4 flex space-x-2">
      {["all", "completed", "active"].map((filter, i) => (
        <button
          key={i}
          // Dispatche eine 'SET_FILTER'-Aktion, wenn ein Button geklickt wird
          // Der Payload ist der Filterwert ('all', 'completed' oder 'active')
          onClick={() => dispatch({ type: "SET_FILTER", payload: filter })}
          // Verwende state.filter, um zu bestimmen, welcher Button hervorgehoben werden soll
          // Dies demonstriert das Lesen aus dem State, der vom Reducer verwaltet wird
          className={`bg-gray-200 px-3 py-1 rounded capitalize ${
            state.filter === filter ? "bg-gray-400" : ""
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
};

export default FilterComponent;
