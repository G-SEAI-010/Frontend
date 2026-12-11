// Union Types
let id: string | number;

id = "A-42";
id = 42;

// Type Narrowing

// typeof
function printValue(value: string | number): void {
  if (typeof value === "string") {
    console.log(value.toUpperCase());
  } else {
    console.log(value.toFixed(2));
  }
}

printValue(4);
printValue("test");

// Truthiness Narrowing
function printLength(str?: string): void {
  if (str) {
    console.log(str.length);
  } else {
    console.log("No string provided");
  }
}

printLength(
  `Mein bratwurst has a first name, it's F-R-I-T-Z. Mein bratwurst has a second name, it's S-C-H-N-A-C-K-E-N-P-F-E-F-F-E-R-H-A-U-S-E-N`,
);
printLength();

// Equality Narrowing
function compareStrings(x: string | number, y: string | boolean) {
  if (x === y) {
    // TypeScript knows both x and y must be strings
    console.log(x.toUpperCase());
  }
}

compareStrings(4, "4");
compareStrings(4, true);
compareStrings("3", "3");

// // in
// type Dog = { bark: () => void };
// type Cat = { meow: () => void };

// type Pet = Dog | Cat;

// function speak(pet: Pet) {
//   if ("bark" in pet) {
//     pet.bark();
//   } else {
//     pet.meow();
//   }
// }

// // --- Example Instances ---

// const dog: Dog = {
//   bark: () => console.log("Woof!"),
// };

// const cat: Cat = {
//   meow: () => console.log("Meow!"),
// };

// // --- Usage ---

// speak(dog); // Output: Woof!
// speak(cat); // Output: Meow!

// Discriminated Unions
type Dog = { kind: "dog"; bark: () => void };
type Cat = { kind: "cat"; meow: () => void };

type Pet = Dog | Cat;

function speak(pet: Pet) {
  if (pet.kind === "dog") {
    pet.bark();
  } else {
    pet.meow();
  }
}

const dog: Dog = {
  kind: "dog",
  bark: () => console.log("Woof!"),
};

const cat: Cat = {
  kind: "cat",
  meow: () => console.log("Meow!"),
};

speak(dog); // Output: Woof!
speak(cat); // Output: Meow!

// instanceof
function logDateOrString(val: Date | string) {
  if (val instanceof Date) {
    console.log(val.toLocaleDateString("de-DE"));
  } else {
    console.log(val.trim());
  }
}

logDateOrString("1989-12-24");
logDateOrString(new Date("1989-12-24"));

// Custom Type Predicates
type Car = { drive: () => void };
type Boat = { sail: () => void };

type Vehicle = Car | Boat;

function isCar(vehicle: Vehicle): vehicle is Car {
  return "drive" in vehicle;
}

function move(vehicle: Vehicle) {
  if (isCar(vehicle)) {
    vehicle.drive();
  } else {
    vehicle.sail();
  }
}

const sedan: Car = {
  drive: () => console.log("The car is driving on the road."),
};

const speedboat: Boat = {
  sail: () => console.log("The boat is sailing on the water."),
};

const suv: Car = {
  drive: () => console.log("The SUV is off-roading."),
};

const yacht: Boat = {
  sail: () => console.log("The yacht is cruising peacefully."),
};

move(sedan); // Output: The car is driving on the road.
move(speedboat); // Output: The boat is sailing on the water.
move(suv); // Output: The SUV is off-roading.
move(yacht); // Output: The yacht is cruising peacefully.

// Enums
enum Direction {
  Up,
  Down,
  Left,
  Right,
}

let moveUp: Direction = Direction.Up;
console.log(moveUp);

// Type Assertion
let someValue: unknown = "Hello there!";
let anotherValue: unknown = "General Kenobi!";

// Angle-bracket syntax
let greet1 = <string>someValue; // TypeScript will now treat it as a string!
// We now get autocomplete and type safety
console.log(greet1.toUpperCase());

// 'as' syntax
let greet2 = anotherValue as string; // TypeScript will now treat it as a string!
// We now get autocomplete and type safety
console.log(greet2.toUpperCase());

// let greet3 = anotherValue; // TypeScript won't treat it as a string!

// console.log(greet3.toUpperCase()); // 'greet3' is of type 'unknown'.

// Handling Null, undefined and unknown
let username: string | undefined;
let age: number | null = null;

// The unknown Type
type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

try {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts = (await response.json()) as Post[];
  // Log the title of each post
  posts.forEach((post) => {
    console.log(`Post #${post.id}: ${post.title}`);
    // console.log(`Post #${post.id}: ${post.title} ${post.somethingElse}`); // Property 'somethingElse' does not exist on type 'Post'
  });
} catch (error) {
  if (error instanceof Error) {
    console.error("Fetch failed:", error.message);
  } else {
    console.error("Unknown error occurred.");
  }
}
