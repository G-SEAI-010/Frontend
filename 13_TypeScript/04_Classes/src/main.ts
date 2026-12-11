// Klassen
class Book {
  readonly title: string;
  author?: string;

  constructor(title: string, author?: string) {
    this.title = title;
    this.author = author;
  }

  describe(): string {
    return this.author ? `${this.title} von ${this.author}` : this.title;
  }
}

const myBook = new Book("A Bear Called Paddington", "Michael Bond");
// myBook.title = "Anderer Titel";
console.log(myBook.describe());

// Access Modifiers (Zugriffsmodifikatoren) => public, protected, private

// private (TS)
class BankAccount {
  private balance: number;

  constructor(initialBalance: number) {
    this.balance = initialBalance;
  }

  getBalance(): number {
    return this.balance;
  }
}

const acc = new BankAccount(1000);
// console.log(acc.balance);
console.log(acc.getBalance());

// # (JS)
class Counter {
  #count = 0;

  increment() {
    this.#count++;
  }

  get value() {
    return this.#count;
  }
}

const c = new Counter();
c.increment();
console.log(c.value); // 1
// c.#count; // ❌ Property '#count' is not accessible outside class 'Counter' because it has a private identifier

// Inheritance and Abstract Classes (Vererbung und Abstrakte Klassen)

// Inheritance
class ContentCreator {
  constructor(public username: string) {}

  post(): void {
    console.log(`${this.username} posts something generic.`);
  }
}

class YouTuber extends ContentCreator {
  post(): void {
    console.log(`${this.username} uploads a new video.`);
  }
}

const creator = new YouTuber("devGuru");
creator.post(); // devGuru uploads a new video.

// Protected Members
class GameCharacter {
  protected energy: number = 100;

  charge(amount: number): void {
    this.energy += amount;
  }
}

class Mage extends GameCharacter {
  castSpell(): void {
    if (this.energy >= 20) {
      this.energy -= 20;
      console.log("Spell cast!");
    } else {
      console.log("Not enough energy.");
    }
  }
}

const wizard = new Mage();
wizard.charge(30);
wizard.castSpell(); // Spell cast!
// wizard.energy = 40; // Error: Property 'energy' is protected and only accessible within class 'GameCharacter' and its subclasses.

// Abstract Classes
abstract class Notification {
  constructor(public recipient: string) {}

  abstract send(): void;

  log(): void {
    console.log(`Sending a notification to ${this.recipient}`);
  }
}

class EmailNotification extends Notification {
  send(): void {
    console.log(`Email sent to ${this.recipient}`);
  }
}

class SMSNotification extends Notification {
  send(): void {
    console.log(`SMS sent to ${this.recipient}`);
  }
}

const email = new EmailNotification("ada@example.com");
email.log(); // Sending a notification to ada@example.com
email.send(); // Email sent to ada@example.com

const sms = new SMSNotification("+1234567890");
sms.log(); // Sending a notification to +1234567890
sms.send(); // SMS sent to +1234567890

// Interfaces vs Abstract Classes

// interface
interface Drawable {
  draw(): void;
}

class Circle implements Drawable {
  draw(): void {
    console.log("Drawing a circle");
  }
}

// Abstract Classes: Partial Implementation
abstract class Tool {
  constructor(public name: string) {}

  abstract use(): void;

  describe(): void {
    console.log(`${this.name} is a tool.`);
  }
}

class Hammer extends Tool {
  use(): void {
    console.log("Hammering nails!");
  }
}

// Multiple Inheritance (interface)  => Möglich
interface Printable {
  print(): void;
}

interface Exportable {
  exportToJson(): string;
}

// Eine Klasse kann MEHRERE Interfaces mit implements erfüllen
class Invoice implements Printable, Exportable {
  constructor(
    public id: number,
    public amount: number,
  ) {}

  print(): void {
    console.log(`Drucke Rechnung #${this.id}`);
  }

  exportToJson(): string {
    return JSON.stringify({ id: this.id, amount: this.amount });
  }
}

// Multiple Inheritance (abstract classes) => Nicht möglich
abstract class DocumentBase {
  constructor(public title: string) {}

  abstract render(): void;

  logInfo(): void {
    console.log(`Dokument: ${this.title}`);
  }
}

class Report extends DocumentBase {
  render(): void {
    console.log(`Rendere Bericht: ${this.title}`);
  }
}

// Eine zweite abstrakte Klasse als Beispiel für "nur ein extends möglich"
abstract class AuditableBase {
  audit(): void {
    console.log("Audit-Eintrag erstellt");
  }
}

// ❌ Error: Classes can only extend a single class.
// class AuditedReport extends DocumentBase, AuditableBase {
//   render(): void {}
// }
