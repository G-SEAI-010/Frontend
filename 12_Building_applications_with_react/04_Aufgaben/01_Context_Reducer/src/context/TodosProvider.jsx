import { useReducer } from "react";
import { TodosContext } from "./TodosContext";

// ========== REDUCER IMPLEMENTATION ==========
/**
 * Ein Reducer ist eine reine Funktion (pure function), die den aktuellen State und eine Action nimmt,
 * und basierend auf dem Action-Type einen neuen State zurückgibt.
 * * Hauptmerkmale von Reducern:
 * 1. Sie sind reine Funktionen - gleiche Eingabe erzeugt immer gleiche Ausgabe
 * 2. Sie modifizieren nicht den existierenden State, sondern geben ein neues State-Objekt zurück
 * 3. Sie verwenden eine Switch-Anweisung, um verschiedene Action-Typen zu behandeln
 * * @param {Object} state - Das aktuelle State-Objekt
 * @param {Object} action - Ein Objekt mit einem Type und optionalem Payload
 * @returns {Object} - Der neue State
 */
const reducer = (state, action) => {
  // Die Switch-Anweisung prüft action.type, um zu bestimmen, welche Operation ausgeführt werden soll
  switch (action.type) {
    // Jeder Case repräsentiert eine andere Operation auf dem State
    case "ADD_TODO": {
      // Erstelle ein neues State-Objekt mit dem Spread-Operator, um die Immutability (Unveränderlichkeit) zu wahren
      return {
        ...state, // Kopiere alle existierenden State-Eigenschaften
        todos: [
          // Erstelle einen neuen To-Do-Eintrag und füge ihn am Anfang des Arrays hinzu
          { id: Date.now(), text: action.payload, completed: false },
          ...state.todos, // Füge alle existierenden To-Dos ein
        ],
      };
    }
    case "TOGGLE_TODO": {
      return {
        ...state, // Kopiere alle existierenden State-Eigenschaften
        todos: state.todos.map((todo) =>
          // Für das To-Do, das mit der Payload-ID übereinstimmt, schalte den Erledigungsstatus um (toggle)
          // Gib alle anderen To-Dos unverändert zurück
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo,
        ),
      };
    }
    case "DELETE_TODO": {
      return {
        ...state,
        // Nur Todos behalten, deren ID nicht der gelöschten ID entspricht
        todos: state.todos.filter((todo) => todo.id !== action.payload),
      };
    }
    case "SET_FILTER": {
      return {
        ...state, // Kopiere alle existierenden State-Eigenschaften
        filter: action.payload, // Aktualisiere nur die Filter-Eigenschaft
      };
    }
    default:
      // Wenn der Action-Type mit keinem Case übereinstimmt, gib den State unverändert zurück
      // Dies ist wichtig für die Behandlung unbekannter Aktionen
      return state;
  }
};

const TodosProvider = ({ children }) => {
  /**
   * useReducer ist ein React Hook, der eine Alternative zu useState für komplexe State-Logik darstellt.
   * * Er akzeptiert zwei Argumente:
   * 1. Die oben definierte Reducer-Funktion
   * 2. Das initiale State-Objekt
   * * Er gibt ein Array mit zwei Elementen zurück:
   * 1. Der aktuelle State
   * 2. Eine Dispatch-Funktion, um Aktionen an den Reducer zu senden
   */
  const [state, dispatch] = useReducer(reducer, { filter: "all", todos: [] });

  /**
   * Um dies in Komponenten zu verwenden:
   * 1. Importiere useContext und TodosContext
   * 2. const { state, dispatch } = useContext(TodosContext)
   * 3. Greife auf den State zu mit: state.todos, state.filter
   * 4. Dispatche Aktionen mit: dispatch({ type: 'ACTION_TYPE', payload: data })
   * Zum Beispiel: dispatch({ type: 'ADD_TODO', payload: 'New task' })
   */
  return (
    <TodosContext.Provider value={{ state, dispatch }}>
      {children}
    </TodosContext.Provider>
  );
};

export default TodosProvider;
