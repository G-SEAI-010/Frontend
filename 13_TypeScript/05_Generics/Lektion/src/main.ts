// Generics

// Generic Functions
function example<T>(item: T): T {
  return item;
}

const num = example(10);
const str = example("hallo");
const arr = example([1, 2]);

console.group("1 Generic Function: example<T>");
console.log(num, str, arr);
console.groupEnd();

// ------------------------------------------------

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

type Todo = {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
};

async function fetchData<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Fetch failed");
  return res.json();
}

const posts = await fetchData<Post[]>(
  "https://jsonplaceholder.typicode.com/posts",
);

const todos = await fetchData<Todo[]>(
  "https://jsonplaceholder.typicode.com/todos",
);

console.group("1.1 Generic Function");
console.log(posts[0].title);
console.log(todos[0].completed);
// const wrongTitle: number = posts[0].title;
console.groupEnd();

// Generic Types and Type Aliases
type ApiResponse<T> = {
  success: boolean;
  data: T;
};

type User = {
  name: string;
};

const userResponse: ApiResponse<User> = {
  success: true,
  data: { name: "Ada" },
};

const postResponse: ApiResponse<Post> = {
  success: true,
  data: {
    userId: 1,
    id: 1,
    title:
      "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
    body: "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto",
  },
};

// const brokenResponse: ApiResponse<{ name: string }> = {
//   success: true,
//   data: { age: 36 }, // ❌ Error: Object literal may only specify known properties, and 'age' does not exist in type '{ name: string; }'.
// };

console.group("1.2 Generic Type: ApiResponse<T>");
console.log(userResponse.data.name);
console.groupEnd();

// Constraining Generics
function getLength<T extends { length: number }>(value: T): number {
  return value.length;
}

console.group("1.3 Constraint: T extends { length: number }");
getLength("hello"); // ✅
getLength([1, 2, 3]); // ✅
// getLength(123); // ❌ Error: number doesn't have a 'length'
console.groupEnd();

// ------------------------------------------------

function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const person = { id: 1, name: "Ada", active: true };

const personName = getProperty(person, "name"); // string
const isActive = getProperty(person, "active"); // boolean

console.group("1.3 Constraint: K extends keyof T");
console.log(personName.toUpperCase(), isActive);
console.groupEnd();

// getProperty(person, "email"); // ❌ Error: Argument of type '"email"' is not assignable to parameter of type '"id" | "name" | "active"'.

// // Default Generic Types
// type FormField<T> = {
//   label: string;
//   value: T;
// };

// // const nameField: FormField = { label: "Name", value: "Ada" }; // ❌ Error: Generic type 'FormField' requires 1 type argument(s).

// const nameField: FormField<string> = { label: "Name", value: "Ada" }; // <string> muss man jedes Mal schreiben
// const emailField: FormField<string> = {
//   label: "E-Mail",
//   value: "ada@mail.com",
// };

// console.group("1.4 Ohne Default: FormField<T>");
// console.log(nameField, emailField);
// console.groupEnd();

// ------------------------------------------------

type FormField<T = string> = {
  label: string;
  value: T;
};

const nameField: FormField = { label: "Name", value: "Ada" }; // T = string (Default)
const emailField: FormField = { label: "E-Mail", value: "ada@mail.com" }; // T = string (Default)

const ageField: FormField<number> = { label: "Alter", value: 36 }; // T = number (überschrieben)
const newsletterField: FormField<boolean> = {
  label: "Newsletter",
  value: true,
}; // T = boolean (überschrieben)

// const brokenField: FormField = { label: "Name", value: 42 }; // ❌ Error: Type 'number' is not assignable to type 'string'.

console.group("1.4 Mit Default: FormField<T = string>");
console.log(nameField, emailField, ageField, newsletterField);
console.groupEnd();

// Built-in Utility Types

type UserP = {
  id: number;
  name: string;
  email: string;
};

// Objekt-Transformations-Utilities

// Partial<T>

// const changes: UserP = { name: "Ada" }; // ❌ Error: Type '{ name: string; }' is missing the following properties from type 'UserP': id, email

// Partial<T>: nur geänderte Felder nötig
const onlyName: Partial<UserP> = { name: "Ada" }; // ✅
const nameAndEmail: Partial<UserP> = {
  name: "Ada",
  email: "ada@mail.com",
}; // ✅
const nothing: Partial<UserP> = {}; // ✅

// const wrongType: Partial<UserP> = { name: 42 }; // ❌ Error: Type 'number' is not assignable to type 'string'.
// const unknownKey: Partial<UserP> = { age: 36 }; // ❌ Error: Object literal may only specify known properties, and 'age' does not exist in type 'Partial<UserP>'.

console.group("2.1 Partial<T>");
console.log(onlyName, nameAndEmail, nothing);
console.groupEnd();

// Pick<T, K> und Omit<T, K>
type PublicUser = Pick<UserP, "id" | "name">;
type UserWithoutEmail = Omit<UserP, "email">;

const publicView: PublicUser = { id: 1, name: "Ada" };
const userWithoutEmail: UserWithoutEmail = { id: 2, name: "Reagan" };
// const invalidPublic: PublicUser = { id: 1, name: "Ada", email: "ada@mail.com" }; // ❌ Error: Object literal may only specify known properties, and 'email' does not exist in type 'Pick<UserP, "id" | "name">'.

console.group("2.2 Pick<T, K> und Omit<T, K>");
console.log(publicView, userWithoutEmail);
console.groupEnd();

// Readonly<T>
type TodoAgain = { title: string };
const todo: Readonly<TodoAgain> = { title: "Learn TypeScript" };
// todo.title = "Try JS"; // ❌ Error: Cannot assign to 'title' because it is a read-only property.

console.group("2.3 Readonly<T>");
console.log(todo);
console.groupEnd();

// Required<T>
type Settings = {
  darkMode?: boolean;
  language?: string;
};

function initSettings(config: Required<Settings>): void {
  console.log(config.darkMode, config.language);
}

console.group("2.4 Required<T>");
initSettings({ darkMode: true, language: "de" });
console.groupEnd();
// initSettings({ darkMode: true }); // ❌ Error: Property 'language' is missing in type '{ darkMode: true; }' but required in type 'Required<Settings>'.

// Record<K, T>
type Roles = "admin" | "user" | "guest";
type RoleAccess = Record<Roles, boolean>;

const access: RoleAccess = {
  admin: true,
  user: true,
  guest: false,
};
// const incomplete: RoleAccess = { admin: true }; // ❌ Error: Type '{ admin: true; }' is missing the following properties from type 'Record<Roles, boolean>': user, guest

console.group("2.5 Record<K, T>");
console.log(access);
console.groupEnd();

// Union- und Null-Utilities

type AppEvent = "click" | "hover" | "scroll";

type WithoutScroll = Exclude<AppEvent, "scroll">; // "click" | "hover"
type OnlyClick = Extract<AppEvent, "click">; // "click"

type MaybeName = string | null | undefined;
type DefiniteName = NonNullable<MaybeName>; // string

const eventName: WithoutScroll = "click";
const onlyClick: OnlyClick = "click";
// const badEvent: WithoutScroll = "scroll"; // ❌ Error: Type '"scroll"' is not assignable to type '"click" | "hover"'.

const cleanName: DefiniteName = "Luke";
// const nullName: DefiniteName = null; // ❌ Error: Type 'null' is not assignable to type 'string'.

console.group("2.6 Exclude, Extract und NonNullable");
console.log(eventName, onlyClick, cleanName);
console.groupEnd();
