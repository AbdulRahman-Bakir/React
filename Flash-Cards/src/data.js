const cards = [
  {
    id: 1,
    question: 'What is a closure in JavaScript?',
    answer: 'A function that remembers the variables from the scope where it was created, even after that scope has finished executing.',
  },
  {
    id: 2,
    question: 'What is the difference between == and ===?',
    answer: '== compares values after type coercion; === compares both value and type with no coercion.',
  },
  {
    id: 3,
    question: 'What is hoisting?',
    answer: 'JavaScript moving variable and function declarations to the top of their scope before code runs.',
  },
  {
    id: 4,
    question: 'What is the difference between let, const, and var?',
    answer: 'var is function-scoped and hoisted; let and const are block-scoped. const cannot be reassigned.',
  },
  {
    id: 5,
    question: 'What is the difference between null and undefined?',
    answer: 'undefined means a variable was declared but not assigned; null is an intentional empty value.',
  },
  {
    id: 6,
    question: 'What does the "this" keyword refer to?',
    answer: 'The object that is executing the current function. Its value depends on how the function is called.',
  },
  {
    id: 7,
    question: 'What is the difference between a regular function and an arrow function?',
    answer: 'Arrow functions do not have their own "this", "arguments", or prototype, and cannot be used as constructors.',
  },
  {
    id: 8,
    question: 'What is the event loop?',
    answer: 'The mechanism that lets JavaScript handle async operations by moving callbacks from the queue to the call stack when it is empty.',
  },
  {
    id: 9,
    question: 'What is a Promise?',
    answer: 'An object representing the eventual result of an async operation, with states: pending, fulfilled, or rejected.',
  },
  {
    id: 10,
    question: 'What does async/await do?',
    answer: 'Syntactic sugar over Promises that lets you write asynchronous code in a synchronous-looking style.',
  },
  {
    id: 11,
    question: 'What is the difference between map() and forEach()?',
    answer: 'map() returns a new array of transformed values; forEach() just iterates and returns undefined.',
  },
  {
    id: 12,
    question: 'What is event delegation?',
    answer: 'Attaching a single listener to a parent element to handle events from its children via event bubbling.',
  },
  {
    id: 13,
    question: 'What is the difference between call(), apply(), and bind()?',
    answer: 'call and apply invoke a function with a given "this" (apply takes an array of args); bind returns a new bound function.',
  },
  {
    id: 14,
    question: 'What is the spread operator (...)?',
    answer: 'It expands an iterable (array, object, string) into individual elements, useful for copying or merging.',
  },
  {
    id: 15,
    question: 'What is destructuring?',
    answer: 'A syntax to unpack values from arrays or properties from objects into distinct variables.',
  },
  {
    id: 16,
    question: 'What is the difference between synchronous and asynchronous code?',
    answer: 'Synchronous code runs line by line and blocks; asynchronous code can run in the background without blocking.',
  },
  {
    id: 17,
    question: 'What is the prototype chain?',
    answer: 'The mechanism by which objects inherit properties and methods from other objects through their prototype links.',
  },
  {
    id: 18,
    question: 'What does JSON.stringify() do?',
    answer: 'Converts a JavaScript object or value into a JSON string.',
  },
  {
    id: 19,
    question: 'What is a higher-order function?',
    answer: 'A function that takes another function as an argument and/or returns a function.',
  },
  {
    id: 20,
    question: 'What is the temporal dead zone?',
    answer: 'The period between entering a scope and a let/const declaration being initialized, during which accessing it throws an error.',
  },
]

export default cards
