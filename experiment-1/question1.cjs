// CommonJS Exports

// Exporting nested objects using dot notation
const nestedObject1 = {
  firstLevel: {
    secondLevel: {
      thirdLevel: 'Hello World!'
    }
  }
};

module.exports.nestedObject1 = nestedObject1.firstLevel;

// Exporting nested objects using bracket notation
const nestedObject2 = {
  firstLevel: {
    secondLevel: {
      thirdLevel: 'Hello World!'
    }
  }
};

module.exports.nestedObject2 = nestedObject2.firstLevel;

// Exporting a function from a module
function greet1(name) {
  return `Hello, ${name}!`;
}

module.exports.greet1 = greet1;



// 1. Syntax Error: Using reserved keyword 'exports' as a variable name
// const exports = { greet1 };
// module.exports = exports;

// 2. Logical Error: Exporting a constant value instead of a function
// module.exports.nestedObject1 = { firstLevel: 'Hello World!' };