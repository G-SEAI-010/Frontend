import { useEffect, useState } from "react";

type User = {
  id: number;
  name: string;
};

const UseEffectExample = () => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (user) {
      document.title = `Welcome, ${user.name}`;
    } else {
      document.title = "React + TypeScript Hooks";
    }
  }, [user]);

  return (
    <div>
      <h3>useEffect Beispiel</h3>
      <p>Aktueller User: {user ? user.name : "Gast"}</p>
      <button onClick={() => setUser({ id: 42, name: "Linus Torvalds" })}>
        Login simulieren
      </button>
      <button onClick={() => setUser(null)}>Logout simulieren</button>
    </div>
  );
};

export default UseEffectExample;
