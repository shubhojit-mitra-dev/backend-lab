// Exporting as CommonJS

// Exporting nested objects using dot notation
const nestedObject1 = {
  firstLevel: {
    secondLevel: {
      thirdLevel: 'Hello World!'
    }
  }
};

module.exports = nestedObject1.firstLevel;

// Exporting nested objects using bracket notation
const nestedObject2 = {
  firstLevel: {
    secondLevel: {
      thirdLevel: 'Hello World!'
    }
  }
};

module.exports['firstLevel'] = nestedObject2.firstLevel;

// Exporting nested objects using a function
const nestedObject3 = {
  firstLevel: {
    secondLevel: {
      thirdLevel: 'Hello World!'
    }
  }
};

// Using arrow function
module.exports.getNestedObject1 = () => nestedObject3;

// Using function
module.exports.getNestedObject2 = function() {
  return nestedObject3;
};

// Exporting the object directly
module.exports = {
  nestedObject: {
    firstLevel: {
      secondLevel: {
        thirdLevel: 'Hello World!'
      }
    }
  }
};

// Exporting a function from a module
function greet(name) {
  return `Hello, ${name}!`;
}

module.exports.greet = greet;

// Export with shorthand syntax
exports.greet = greet;




// Exporting as ES module

// Exporting constant objects
export const nestedObject4 = {
  firstLevel: {
    secondLevel: {
      thirdLevel: 'Hello World!'
    }
  }
};

const nestedObject5 = {
  firstLevel: {
    secondLevel: {
      thirdLevel: 'Hello World!'
    }
  }
};

// Default export
export default nestedObject5;

// Exporting object using destructuring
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
  }

// Exporting a function from a module
export function greet(name) {
  return `Hello, ${name}!`;
}

// Exporting arrow functions
export const greet2 = (name) => `Hello, ${name}!`;
