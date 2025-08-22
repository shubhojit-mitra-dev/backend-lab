// ES Module Exports

// Exporting nested objects using dot notation
export const nestedObject3 = {
  firstLevel: {
    secondLevel: {
      thirdLevel: 'Hello World!'
    }
  }
};

// Exporting nested objects using bracket notation
export const nestedObject4 = {
  firstLevel: {
    secondLevel: {
      thirdLevel: 'Hello World!'
    }
  }
};

// Exporting a function from a module
export function greet2(name) {
  return `Hello, ${name}!`;
}

// Exporting an arrow function
export const greet3 = (name) => `Hello, ${name}!`;

// Exporting constant objects
const nestedObject5 = {
  firstLevel: {
    secondLevel: {
      thirdLevel: 'Hello World!'
    }
  }
};

// Default export
export default nestedObject5;

// Nested destructuring exports
export const { firstLevel } = nestedObject5;
export const { firstLevel: { secondLevel } } = nestedObject5;
export const { firstLevel: { secondLevel: { thirdLevel } } } = nestedObject5;

// Exporting the object directly
export const nestedObject6 = {
  firstLevel: {
    secondLevel: {
      thirdLevel: 'Hello World!'
    }
  }
};
