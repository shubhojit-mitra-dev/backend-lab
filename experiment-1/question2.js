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

