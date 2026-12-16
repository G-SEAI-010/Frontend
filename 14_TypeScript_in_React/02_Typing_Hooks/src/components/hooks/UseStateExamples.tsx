import { useState } from "react";

type RequestStatus = "loading" | "error" | "success";

type User = {
  id: number;
  name: string;
};

const UseStateExamples = () => {
  // 1. Typinferenz: count wird automatisch als number erkannt
  const [count, setCount] = useState(0);

  // 2. Literal Union Type: nur exakt diese drei Statuswerte sind erlaubt
  const [status, setStatus] = useState<RequestStatus>("loading");

  // 3. Nullable State: kann null oder string sein
  const [name, setName] = useState<string | null>(null);

  // 4. Komplexer Objekttyp mit null als Initialwert
  const [user, setUser] = useState<User | null>(null);

  return (
    <div>
      <h3>useState Beispiele</h3>

      <p>Count: {count}</p>
      <button onClick={() => setCount((prev) => prev + 1)}>+1</button>

      <p>Status: {status}</p>
      <button onClick={() => setStatus("success")}>Auf Success setzen</button>
      <button onClick={() => setStatus("error")}>Auf Error setzen</button>

      <p>Name: {name ?? "Nicht gesetzt"}</p>
      <button onClick={() => setName("Ada Lovelace")}>Name setzen</button>

      <p>
        User: {user ? `${user.name} (#${user.id})` : "Kein Benutzer geladen"}
      </p>
      <button onClick={() => setUser({ id: 1, name: "Grace Hopper" })}>
        User laden
      </button>
    </div>
  );
};

export default UseStateExamples;
