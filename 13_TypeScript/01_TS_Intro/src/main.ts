// Primitive Typen

// string
let title: string = "TypeScript";

// number
let age: number = 25;

// boolean
let isActive: boolean = true;

// null
let empty: null = null;

// undefined
let notSet: undefined = undefined;

// TS Typen

// any
let anything: any = 5;
anything = "text";

// Funktionen (mit Return-Wert)

// Deklaration
function buildGreeting(): string {
  return "Hello!";
}

console.log(buildGreeting());

// Arrow
const buildFarewell = (): string => {
  return "Goodbye!";
};

console.log(buildFarewell());

// Funktionen (ohne Return-Wert)
function logMessage(): void {
  console.log(`[LOG]`);
}

// Parameter Typen
const calculate = (price: number, items: number): number => {
  return price * items;
};

const total = calculate(20, 4);
console.log(total);

// Return Typen
function isOldEnough(age: number): string {
  if (age >= 18) {
    return "You are old enough.";
  } else {
    return "You are too young.";
  }
}
