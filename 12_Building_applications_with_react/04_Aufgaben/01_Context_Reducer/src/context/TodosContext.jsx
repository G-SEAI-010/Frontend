import { createContext } from "react";

// Erstellt den Context als zentralen „Kanal“, über den TodosProvider State und Dispatch
// direkt an verschachtelte Komponenten ohne Prop-Drilling über mehrere Ebenen weitergeben kann,.
export const TodosContext = createContext();
