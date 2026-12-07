import { useActionState } from "react";

import { sleep, validate } from "./utils/index.js";
import SubmitBtn from "./components/SubmitBtn.jsx";

const action = async (_prevState, formData) => {
  const data = Object.fromEntries(formData);
  const validationErrors = validate(data);

  if (Object.keys(validationErrors).length === 0) {
    await sleep(2000);
    // throw new Error("Server down!");
    console.log("Submitted:", data);
    alert("Form submitted successfully!");
    return {};
  }

  return {
    errors: validationErrors,
    input: data,
  };
};

const App = () => {
  const [state, formAction, isPending] = useActionState(action, {});

  return (
    <main className="min-h-screen bg-gray-100 p-8 font-sans">
      <div className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow space-y-6">
        <h2 className="text-2xl font-bold text-center text-gray-800">
          Contact Us
        </h2>

        <form action={formAction} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              name="name"
              disabled={isPending}
              defaultValue={state.input?.name}
              className="w-full mt-1 border border-gray-300 rounded px-3 py-2"
              placeholder="Leia Organa"
            />
            {state.errors?.name && (
              <p className="text-sm text-red-600 mt-1">{state.errors.name}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              name="email"
              disabled={isPending}
              defaultValue={state.input?.email}
              className="w-full mt-1 border border-gray-300 rounded px-3 py-2"
              placeholder="leia@rebellion.org"
            />
            {state.errors?.email && (
              <p className="text-sm text-red-600 mt-1">{state.errors.email}</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Message
            </label>
            <textarea
              name="message"
              rows={4}
              disabled={isPending}
              defaultValue={state.input?.message}
              className="w-full mt-1 border border-gray-300 rounded px-3 py-2"
              placeholder="Tell us how we can help..."
            />
            {state.errors?.message && (
              <p className="text-sm text-red-600 mt-1">
                {state.errors.message}
              </p>
            )}
          </div>
          <SubmitBtn />
        </form>
      </div>
    </main>
  );
};

export default App;
