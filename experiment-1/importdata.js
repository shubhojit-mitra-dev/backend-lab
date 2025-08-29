// Imports
import { greet2, greet3, nestedObject3, nestedObject4, nestedObject6 } from './question1.mjs';
import nestedObject5 from './question1.mjs';
import commonExports from './question1.cjs';

// Use CommonJS exports
console.log('CommonJS Exports');
console.log('greet1 (CommonJS):', commonExports.greet1('John'));
console.log('nestedObject1 (CommonJS):', commonExports.nestedObject1);
console.log('nestedObject2 (CommonJS):', commonExports.nestedObject2);

// Use ES Module exports
console.log('\nES Module Exports');
console.log('greet2 (ES Module):', greet2('John'));
console.log('greet3 (ES Module):', greet3('John'));
console.log('nestedObject3 (ES Module):', nestedObject3);
console.log('nestedObject4 (ES Module):', nestedObject4);
console.log('nestedObject5 (ES Module):', nestedObject5);
console.log('nestedObject6 (ES Module):', nestedObject6);
