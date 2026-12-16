import { useRef } from "react";

const UseRefExample = () => {
  const inputRef = useRef<HTMLInputElement>(null);

  const focusInput = () => {
    inputRef.current?.focus();
  };

  return (
    <div>
      <h3>useRef Beispiel</h3>
      <button onClick={focusInput}>Focus input</button>
      <input ref={inputRef} placeholder="Klicke auf den Button..." />
    </div>
  );
};

export default UseRefExample;
