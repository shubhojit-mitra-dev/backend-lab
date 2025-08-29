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


// 1. Reference Error: Using undeclared variable in template literal
// export function greet2(name) {
//   return `Hello, ${userName}!`;  // 'userName' is not defined
// }

// 2. Syntax Error: Missing comma between object properties
// export const nestedObject4 = {
//   firstLevel: {
//     secondLevel: {
//       thirdLevel: 'Hello World!'
//     }  // Missing comma here
//     anotherProperty: 'value'
//   }
// };

// 3. Logical Error: Incorrect destructuring pattern
// export const { firstLevel: { secondLevel: { thirdLevel: newVar } } } = nestedObject5;
// console.log(thirdLevel);  // ReferenceError: thirdLevel is not defined (should use newVar)

// 4. Syntax Error: Duplicate export name
// export const nestedObject6 = { ... };
// export const nestedObject6 = { ... };  // Duplicate export 'nestedObject6'
