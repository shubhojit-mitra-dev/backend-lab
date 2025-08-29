const fs = require('fs');

// With try-catch block and await keyword
async function readFileAsync1(filePath) {
  try {
    const data = await fs.promises.readFile(filePath, 'utf8');
    return data;
  } catch (err) {
    throw new Error(`Error encountered: ${err}`);
  }
}

// Using Promise
async function readFileAsync2(filePath) {
    return new Promise((resolve, reject) => {
      fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
          reject(err);
        } else {
          resolve(data);
        }
      });
    });
  }

// Using fs.promises.readFile
async function readFileAsync3(filePath) {
  return fs.promises.readFile(filePath, 'utf8')
    .catch(err => {
        throw new Error(`Error encountered: ${err}`);
    });
}

// Using fs.stat and promise chaining
async function readFileAsync4(filePath) {
  return fs.promises.stat(filePath)
    .then(() => fs.promises.readFile(filePath, 'utf8'))
    .catch(err => {
        throw new Error(`Error encountered: ${err}`);
    });
}




const filePath = `${__dirname}/constants/testFile.txt`;

// Simple test function
async function testFunction(filePath) {
  const dataToWrite = 'This is a test data';

  await fs.promises.writeFile(filePath, dataToWrite);

  console.log('Written data:', await readFileAsync1(filePath));
  console.log('Written data:', await readFileAsync2(filePath));
  console.log('Written data:', await readFileAsync3(filePath));
  console.log('Written data:', await readFileAsync4(filePath))
}

testFunction(filePath);



// 1. Syntax Error: Missing await keyword
// const data = fs.promises.stat(filePath)
//   .then(() => fs.promises.readFile(filePath, 'utf8'))
//   .catch(err => {
//       throw new Error(`Error encountered: ${err}`);
//   });
// console.log('Written data:', data);

// 2. Syntax Error: Missing try-catch block
// const data = await fs.promises.readFile(filePath, 'utf8');
// console.log('Written data:', data);  // What if readFile fails?

// 3. Logical Error: Mixing async/await and promises
// const data = await fs.promises.readFile(filePath, 'utf8')
//   .then(data => {
//       console.log('Written data:', data);  // This will not work
//   })
//   .catch(err => {
//       throw new Error(`Error encountered: ${err}`);
//   });
