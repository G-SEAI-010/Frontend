import UseStateExamples from "./components/hooks/UseStateExamples";
import UseRefExample from "./components/hooks/UseRefExample";
import UseEffectExample from "./components/hooks/UseEffectExample";
import UseMemoCallbackExample from "./components/hooks/UseMemoCallbackExample";
import UseReducerExample from "./components/hooks/UseReducerExample";

const App = () => {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>React + TypeScript: Typing Hooks</h1>
      <hr />

      <section>
        <UseStateExamples />
      </section>
      <hr />

      <section>
        <UseRefExample />
      </section>
      <hr />

      <section>
        <UseEffectExample />
      </section>
      <hr />

      <section>
        <UseMemoCallbackExample />
      </section>
      <hr />

      <section>
        <UseReducerExample />
      </section>
      <hr />
    </main>
  );
};

export default App;
