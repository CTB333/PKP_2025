/**
 * 
  What is TypeScript?

  TypeScript is just JavaScript with a superpower: it checks your code before it runs by using types.

  JavaScript: Write code and hope it works
  TypeScript: Write code, check for mistakes, then run it

  ---------------------------------------------------------------------------------------------

  Variables

  What is a variable?
  A variable is a container that holds something: a name, a number, a yes/no answer, etc.

  JavaScript:
  let name = "Colin";
  const age = 10;
  let isStudent = true;

  TypeScript:
  let name: string = "Colin";
  const age: number = 10;
  let isStudent: boolean = true;

  What’s new?

  : string means "this is a string"

  : number means this holds a number

  : boolean means this holds true or false

  Now TypeScript helps prevent mistakes:
  age = "ten"; // Error! Wrong type

  ---------------------------------------------------------------------------------------------

  Data Types

  These are labels that tell TypeScript what kind of data you're using.

  Some examples:

  string: "hello" → for text

  number: 42 or 3.14 → for numbers

  boolean: true or false → for yes/no

  string[]: ["a", "b", "c"] → a list of text values

  number[]: [1, 2, 3] → a list of numbers

  any: anything (not safe!)

  object: {} or { name: "C" } → grouped values

  ---------------------------------------------------------------------------------------------

  Functions

  What is a function?
  A function is like a machine: you give it something (input), and it does something (maybe gives output).

  Function Declaration:

  Regular Function:
  function greet(name: string): void {
  console.log("Hello, " + name);
  }

  Arrow Function:
  const greet = (name: string): void => {
  console.log("Hello, " + name);
  }

  They both do the same thing:

  name: string says name must be a string

  : void means it returns nothing

  ---------------------------------------------------------------------------------------------

  Return Example:

  Regular Function:
  function add(a: number, b: number): number {
  return a + b;
  }

  Arrow Function:
  const add = (a: number, b: number): number => {
  return a + b;
  }

  You can even write shorter arrow functions if it’s one line:
  const add = (a: number, b: number): number => a + b;

  Arrow functions are great for quick and short functions.

  ---------------------------------------------------------------------------------------------

  Parameters and Arguments

  Parameter is the name used inside the function, like name, a, or b.
  Argument is the actual value you send in, like "Colin", 5, or 10.

  Example:

  Regular:
  function sayAge(age: number): void {
  console.log("You are " + age + " years old");
  }

  Arrow:
  const sayAge = (age: number): void => {
  console.log("You are " + age + " years old");
  }

  ---------------------------------------------------------------------------------------------

  Return Values

  What is return?
  Return gives a value back from the function.

  Regular Function:
  function double(x: number): number {
  return x * 2;
  }

  Arrow Function:
  const double = (x: number): number => x * 2;

  TypeScript checks:

  That x is a number

  That the result is also a number

  ---------------------------------------------------------------------------------------------

  If Statements

  What is if?
  It helps your code make choices.

  let score: number = 75;

  if (score > 90) {
  console.log("Great job!");
  } else {
  console.log("Keep trying!");
  }

  TypeScript checks the logic makes sense.

  ---------------------------------------------------------------------------------------------

  Loops

  Loops let you repeat things.

  let fruits: string[] = ["apple", "banana", "cherry"];

  for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
  }

  TypeScript knows:

  i is a number

  fruits[i] is a string

  ---------------------------------------------------------------------------------------------

  Arrays

  Arrays hold a list of items.

  let scores: number[] = [95, 80, 60];
  let names: string[] = ["Colin", "Sara"];

  TypeScript prevents mistakes:
  names.push(123); // Error! 123 is not a string

  ---------------------------------------------------------------------------------------------

  Objects and Types

  Objects store multiple values under names.

  Define a Type:
  type User = {
  name: string;
  age: number;
  };

  Regular:
  function printUser(user: User): void {
  console.log(user.name + " is " + user.age + " years old");
  }

  Arrow:
  const printUser = (user: User): void => {
  console.log(user.name + " is " + user.age + " years old");
  }

  Now if you try:
  const u: User = { name: "Tim", age: "ten" }; // error

  TypeScript tells you that "ten" is not a number.

  Full Example (With Arrow Function)

  type Product = {
  name: string;
  price: number;
  };

  const getDiscountedPrice = (product: Product, discount: number): number => {
  if (discount > 0) {
  return product.price - discount;
  } else {
  return product.price;
  }
  };

  const book: Product = {
  name: "Notebook",
  price: 15
  };

  const final = getDiscountedPrice(book, 3);
  console.log("Discounted price:", final);

  ---------------------------------------------------------------------------------------------

  Arrow Function vs Regular

  Concept:

  Regular Function: function name(params) { }

  Arrow Function: const name = (params) => { }

  Short Return:

  Regular: must use return

  Arrow: one-line can return without return

  Best for:

  Regular: big, reusable functions

  Arrow: small quick functions

  this keyword:

  Regular: has its own this

  Arrow: uses parent’s this (advanced topic)

  ---------------------------------------------------------------------------------------------

  Final Review of Key Concepts

  Skill:

  Variable: let x = 5; becomes let x: number = 5;

  Function: function greet() becomes function greet(name: string)

  Return: return x; becomes : number for the return type

  Array: let list = [] becomes let list: string[] = []

  Object: { name: "C" } becomes type User = { name: string }

*/

// Address Interface

import Log from "../utils/Log";
import AddressValidation from "./addressValidation";
import { RULES, Validator, validatorThrowErrors } from "./basicValidation";

const createAddress = (data: any) => {
  const rules = {
    street: RULES.multiple(RULES.required, RULES.string),
    city: RULES.multiple(RULES.required, RULES.string),
    postal: RULES.multiple(RULES.required, RULES.string),
    state: RULES.multiple(RULES.required, RULES.string),
    country: RULES.multiple(RULES.required, RULES.string),
  };

  validatorThrowErrors(
    new Validator(data, rules, {
      required: "Missing address :attribute",
    })
  );

  return {
    street: data.street as string,
    city: data.city as string,
    postal: data.postal as string,
    state: data.state as string,
    country: data.country as string,
  };
};

const hasLatLng = (data: any) => {
  const rules = {
    lat: RULES.multiple(RULES.required, RULES.number),
    lng: RULES.multiple(RULES.required, RULES.number),
  };
  const attributeNames = {
    lat: "Latitude",
    lng: "Longitude",
  };

  validatorThrowErrors(
    new Validator(data, rules, {
      required: "Missing :attribute",
    }),
    attributeNames
  );

  return {
    lat: data.lat as number,
    lng: data.lng as number,
  };
};

// Event Interface

(() => {
  const data = {
    lat: "1",
    lng: "12",
  };

  try {
    hasLatLng(data);
    // AddressValidation.hasLatLng(data);
  } catch (err: any) {
    Log.red(`Validation test threw error`, false);
    Log.yellow(err.message);
  }
})();
