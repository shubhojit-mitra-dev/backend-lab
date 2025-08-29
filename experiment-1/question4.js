const fs = require('fs').promises;
const { createReadStream } = require('fs');

async function readFileWithStream(filePath) {
  return fs.stat(filePath)
    .then(() => {
      const readStream = createReadStream(filePath, 'utf8');

      return new Promise((resolve, reject) => {
        readStream.on('data', (chunk) => console.log('file data: ', chunk));
        readStream.on('error', reject);
        readStream.on('end', resolve);
      });
    })
    .catch((error) => {
      console.error('Error reading file:', error);
    });
}

const filePath = './constants/testFile.txt';
readFileWithStream(filePath);



// Logical Error: Missing closing parenthesis in fs.stat callback
// return fs.stat(filePath)
// ...

// Logical Error: Missing error handling for 'data' event
// readStream.on('data', (chunk) => console.log('file data: ', chunk));

// Logical Error: Missing error handling for 'error' event
// readStream.on('error', reject);

// Logical Error: Missing success message for 'end' event
// readStream.on('end', resolve);