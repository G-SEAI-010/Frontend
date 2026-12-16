import { useCallback, useEffect, useMemo, useState } from "react";

const UseMemoCallbackExample = () => {
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [count, setCount] = useState(0);
  const [log, setLog] = useState<string[]>([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeElapsed((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Wird nur neu berechnet, wenn sich `count` ändert
  const doubledCached = useMemo(() => count * 2, [count]);

  // Wird bei jedem Render-Durchlauf neu berechnet (z. B. jede Sekunde durch timeElapsed)
  const doubledNoCached = count * 2;

  // Behält über alle Renders hinweg dieselbe Funktionsreferenz
  const addLog = useCallback((entry: string) => {
    setLog((prev) => [...prev, entry]);
  }, []);

  const handleIncrement = () => {
    setCount((prev) => {
      const nextCount = prev + 1;
      addLog(`Count increased to ${nextCount}`);
      return nextCount;
    });
  };

  return (
    <div>
      <h3>useMemo & useCallback Beispiel</h3>
      <p>Time Elapsed: {timeElapsed}s</p>
      <p>Count: {count}</p>
      <p>Doubled (cached): {doubledCached}</p>
      <p>Doubled (not cached): {doubledNoCached}</p>

      <button onClick={handleIncrement}>Increment</button>

      <ul>
        {log.map((entry, index) => (
          <li key={index}>{entry}</li>
        ))}
      </ul>
    </div>
  );
};

export default UseMemoCallbackExample;
