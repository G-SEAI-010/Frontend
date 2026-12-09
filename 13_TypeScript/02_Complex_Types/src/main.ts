// Arrays
console.group("Arrays");
const courseCodes: string[] = ["SE-101", "TS-202", "DB-301"];
const grades: Array<number> = [1.0, 1.3, 2.0];

courseCodes.push("WEB-105");
// courseCodes.push(404);
console.log("Kurse & Noten:", courseCodes, grades);

// Leere Arrays
console.group("Leere Arrays");
const names: string[] = [];

names.push("Luke");
names.push("Leia");
console.log(names);
console.groupEnd();

// In Verbindung mit einer Schleife
console.group("Schleife über Noten");
for (const grade of grades) {
  console.log(grade.toFixed(1));
}
console.groupEnd();
console.groupEnd();

// Tuples
console.group("Tuples");
let coordinates: readonly [number, number] = [51.8367, 6.6164];
let studentRecord: [string, number, boolean] = ["Leia", 22, true];

const [lat, lng] = coordinates;
console.log("Koordinaten & Datensatz:", lat, lng, studentRecord);

// coordinates.push(23.2342343);
// console.log(coordinates);
console.groupEnd();

// Objekttypen
console.group("Objekttypen");
const user: { name: string; age: number } = {
  name: "Ada",
  age: 36,
  // email: "ada@example.com",
};

// user.email = "ada@example.com";

console.log("User:", user);

// Verschachtelte Objekte
console.group("Verschachtelte Objekte");
const course: {
  title: string;
  ects: number;
  tags: string[];
  lecturer: { name: string; room: string };
} = {
  title: "TypeScript Basics",
  ects: 5,
  tags: ["typescript", "vite"],
  lecturer: { name: "Obi-Wan", room: "B 2.04" },
};

console.log("Dozent:", course.lecturer.name);
console.groupEnd();

// Optionale und readonly-Eigenschaften
console.group("Optionale und readonly-Eigenschaften");
const profile: {
  readonly userId: string;
  displayName: string;
  bio?: string;
} = {
  userId: "u-42",
  displayName: "Han",
};

profile.displayName = "Han Solo";
profile.bio = "Pilot";
// profile.userId = "Fehler";
console.log("Profil:", profile);
console.groupEnd();
console.groupEnd();

// Typ Alias (type) und Interface
console.group("Type Alias & Interface");
type Course = {
  id: number;
  title: string;
};

const tsCourse: Course = {
  id: 1,
  title: "TS Grundlagen",
};

const jsCourse: Course = {
  id: 2,
  title: "JS Grundlagen",
};

const reactCourse: Course = {
  id: 3,
  title: "React Grundlagen",
};

// type erlaubt keine Duplikate
// type Course = {
//   id: number;
//   title: string;
// };

// In Kombination mit Arrays
const catalog: Course[] = [
  {
    id: 1,
    title: "TS Grundlagen",
  },
  {
    id: 2,
    title: "JS Grundlagen",
  },
  {
    id: 3,
    title: "React Grundlagen",
  },
];

// Interface (interface)
interface Person {
  name: string;
  email: string;
}

interface Instructor extends Person {
  department: string;
}

const lecturer: Instructor = {
  name: "Obi-Wan",
  email: "obi-wan@uni-example.de",
  department: "Informatik",
};

// interface kann erneut deklariert werden, dies führt zu einem Merging
// interface Person {
//   age: number;
// }

// Erweiterung von type (Intersection)
type PersonType = { name: string; email: string };
type InstructorType = PersonType & { department: string };

const lecturer2: InstructorType = {
  name: "Obi-Wan",
  email: "obi-wan@uni-example.de",
  department: "Informatik",
};

console.log("Kurse:", tsCourse, jsCourse, reactCourse);
console.log("Katalog:", catalog);
console.log("Dozent (Interface):", lecturer);
console.log("Dozent (Intersection Type):", lecturer2);
console.groupEnd();

// Funktion Return Typen, optionale und Standard-Parameter
console.group("Funktionen: Return Types, optionale & Standard-Parameter");
function formatGrade(points: number, maxPoints: number): string {
  if (maxPoints <= 0) {
    return "Invalid maximum";
  }

  const percent = (points / maxPoints) * 100;
  return `${percent.toFixed(1)} %`;
}

console.log("Note:", formatGrade(45, 50));

// Funktionen, welche Arrays, Tuples oder Objekte zurückgeben
console.group("Rückgabewerte: Objekt, Array, Tuple");
type Student = { id: number; name: string };

// return: Objekt (über einen Alias)
function createStudent(id: number, name: string): Student {
  return { id, name };
}

// return: Array
function doubleAll(values: number[]): number[] {
  return values.map((value) => value * 2);
}

// return: Tuple
function getRange(values: number[]): [number, number] {
  return [Math.min(...values), Math.max(...values)];
}

console.log("Student:", createStudent(1, "Luke"));
console.log("Verdoppelt:", doubleAll([1, 2, 3]));
console.log("Bereich [Min, Max]:", getRange([4, 8, 15]));
console.groupEnd();

// Optionale Parameter
console.group("Optionale Parameter");
function createWelcome(name: string, title?: string): string {
  if (title) {
    return `Welcome, ${title} ${name}!`;
  }
  return `Welcome, ${name}!`;
}

console.log(createWelcome("Leia"));
console.log(createWelcome("Leia", "Dr."));
console.groupEnd();

// Standard-Parameter
console.group("Standard-Parameter");
function applyDiscount(discountRate = 0.1, price: number): number {
  return price * (1 - discountRate);
}

// Wenn ein Standard-Parameter vor einem Pflichtparameter steht, muss explizit ein undefined mitgegeben werden (falls Argument nicht bekannt oder extra weggelassen wird)
console.log("Mit Default-Rabatt:", applyDiscount(undefined, 100));
console.log("Mit 25% Rabatt:", applyDiscount(0.25, 100));
console.groupEnd();
console.groupEnd();
